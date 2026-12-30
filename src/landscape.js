import * as T from 'three';
import foliage from '../assets/surfaces/foliage.webp';
import barkPhoto from '../assets/surfaces/fir_bark.jpg';
import rockPhoto from '../assets/surfaces/rock_face_03.jpg';
import {ground} from './textures.js';

// Everything from the divide to the grass immediately under the windows shares
// the same terrain sampler. These assets are built locally from deterministic seeds.
const TAU=2*Math.PI, sat=x=>Math.max(0,Math.min(1,x)), lerp=(a,b,t)=>a+(b-a)*t,
      smooth=t=>t*t*(3-2*t), fade=(a,b,x)=>smooth(sat((x-a)/(b-a)));
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
const perm=Float32Array.from({length:65536},rng(392822));
function noise(x,z) {
  let i=Math.floor(x),j=Math.floor(z),a=(i&255)+((j&255)<<8),b=((i+1)&255)+((j&255)<<8);
  x=smooth(x-i); z=smooth(z-j);
  return lerp(lerp(perm[a],perm[b],x),lerp(perm[(a+256)&65535],perm[(b+256)&65535],x),z)
}
function fbm(x,z,n=4){
  let a=.55,s=0;
  for(let k=0;k<n;k++){
    s+=a*noise(x,z); a*=.51;
    const t=x*1.6+z*1.27;
    z=1.6*z-1.27*x+8; x=t+9;
  }
  return s;
}
const v3=(x,y,z)=>new T.Vector3(x,y,z);
function texture(n=512){
  const data=new Uint8Array(n*n*4),rnd=rng(2221);
  for(let j=0,k=0;j<n;j++){
    for(let i=0;i<n;i++){
      let x=i/n,z=j/n;
      let g=0,p=4,w=.42;
      for(let a=0;a<7;a++){
        let u=x*p,v=z*p;
        let nx=smooth(u-Math.floor(u)),nz=smooth(v-Math.floor(v));
        let a0=Math.floor(u),b0=Math.floor(v),a1=(a0+1)%p,b1=(b0+1)%p;
        g+=w*lerp(lerp(perm[(a0+b0*256)%65536],perm[(a1+b0*256)%65536],nx),
          lerp(perm[(a0+b1*256)%65536],perm[(a1+b1*256)%65536],nx),nz);
        w*=.62;p*=2;
      }
      data[k++]=sat(g*.88+.17*rnd())*255;
      data[k++]=rnd()*255;
      data[k++]=rnd()*255;
      data[k++]=255;
    }
  }
  const map=new T.DataTexture(data,n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
  return map;
}

// The alpha-tested nursery atlas combines CC0 fir twig and fern cutouts
// with baked conifer crowns, original aspens and wildflowers. Near trees
// assemble individual sprays in 3D. Far trees use the complete crowns.
function paintNursery(){
  const atlas=new T.TextureLoader().load(foliage);
  atlas.colorSpace=T.SRGBColorSpace;
  atlas.anisotropy=1;
  return atlas;
}

const climate=`
  uniform vec3 uSun, uBolt, uSky, uMist;
  uniform vec2 uWind;
  uniform float uDay,uFlash,uTime,uCloud,uWet,uSnow,uFog,uTrees,uGrass,uLevel,uRain,uSunGain,uMoonGain;
  uniform sampler2D uNoise;
  vec3 lighting(vec3 n,float scatter){
    float sun=max(0.,dot(uSun,n));
    float bolt=max(.0,dot(uBolt,n));
    vec3 sky=mix(vec3(.031,.057,.123)*(.27+.73*uMoonGain),vec3(.36,.425,.47),uDay)*(.48+.52*max(0.,n.y))*(1.-.36*uCloud);
    vec3 sunlight=mix(vec3(1.,.38,.10),vec3(1.,.93,.76),smoothstep(-.045,.49,uSun.y));
    vec3 dir=sunlight*uSunGain*uDay*(1.-uCloud*.91)*(sun+.23*scatter);
    vec3 rim=vec3(.58,.79,1.0)*uFlash*(.24+.7*bolt+scatter*.18);
    return sky+dir+rim;
  }
  vec3 haze(vec3 c,vec3 p){
    float d=distance(cameraPosition,p);
    float h=exp(-max(0.,p.y-6.)*.018);
    float g=d*uFog*(.61+.39*h);
    float mist=smoothstep(27.,200.,d)*(.23+.17*uCloud)*h;
    return mix(c,uMist,1.-exp(-g*g-mist));
  }
`;
const output=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
function makeSampler(env){
  const country=env===6, ocean=env===3, lake=env===2, city=env===5, forest=env===1;
  function river(x,z){
    if(lake||ocean)return z+15.5+2.5*Math.sin(x*.25)+x*x*.005;
    if(city||country)return 5000;
    return Math.abs(z+21.5-2.5*Math.sin(.165*x)-1.4*Math.sin(.286*x+.7))-(2.2+.75*Math.sin(x*.398+.63));
  }
  function height(x,z){
    if(city)return Math.max(Math.abs(x),Math.abs(z))<=19?-.38:-78;
    let d=Math.hypot(x,z);
    const rim=fade(11,19,d);
    let r=river(x,z);
    let grass=fbm(x*.31,z*.31,3)-.48;
    let h=-.38+.31*grass+.13*(noise(x*1.5,z*1.5)-.5);
    h=lerp(-.38,h,fade(0,1.6,Math.max(Math.abs(x)-10,Math.abs(z)-7,-.2)));
    let a=fbm(x*.037,z*.037,4);
    let low=3*(a-.41)+.25;
    if(country) low*=.64;
    h+=rim*Math.max(-.06,low)*fade(0.,7,r);
    if(r<1.1)h=lerp(-1.85-.3*grass,h,fade(-1.65,1.1,r));
    if(d<29)return h;
    if(country)return h+fade(30,135,d)*(21*(fbm(.013*x,.013*z)-.13));
    if(ocean&&z<-15)return Math.min(h,-2.1);
    let foothill=Math.max(0,fbm(x*.028,z*.028)-.33)*16;
    let k=fade(30,60,d);
    h+=foothill*k*fade(159,78,d)*fade(0,7,r);
    if(lake&&z<-12&&d<59)return h;
    // Broken terraces below a ridged granite divide. Several independent
    // scales of erosion are better here than one smooth radial mountain.
    let q=d+25*(a-.48);
    let angle=(x/d);
    let valley=.47+.53*fade(.04,.77,Math.abs(angle+.06));
    let b=fbm(x*.018+71,z*.018+19,5);
    let ridge=(1-Math.abs(b-.50)*1.9);
    let peaks=fade(55,136,q)*(21+67*(a-.47)+14*ridge)*valley;
    peaks*=.8+.2*Math.cos((q-109)*.14);
    let slope=fade(119,209,q)*(21+28*ridge*ridge+59*(fbm(x*.023+812,z*.025+83,5)-.49));
    let back=fade(207,358,d)*(108+49*ridge*ridge+112*(a-.49));
    // Snowline settles below the top mullion when seated indoors.
    return h+.44*peaks+.18*slope+.094*back;
  }
  return {river,height};
}
// Narrow tracks span the ridgelines, while a coarser valley grid handles
// areas walked on. At distance most samples are spent on the silhouette.
function divide(){
  const p=[],i=[];
  const N=752;
  for(let layer=0;layer<2;layer++){
    const base=p.length/3;
    for(let j=-9;j<=1;j++)for(let k=0;k<=N;k++){
      const a=k*TAU/N;
      const x=Math.sin(a),z=-Math.cos(a);
      const u=x+layer*10,zv=z+layer*17;
      let lower=1-Math.abs(j)/9;
      let peak=1-Math.abs(fbm(u*5.6+31,zv*5.6,6)-.49)*2.09;
      let mass=fbm(u*2.7,zv*2.7)-.48;
      let scour=fbm(u*22+lower*.9,zv*22+lower,5)-.5;
      let ridge=22+22*peak+38*mass+11*scour;
      const spire=1.-Math.abs(noise(u*49,zv*44)-.52)*2.3;
      ridge+=4.94*spire+2.4*(noise(zv*152,u*143)-.5);
      let r=194+layer*85+59*mass+10*scour+j*5.7;
      let y=ridge*(1+layer*.55)*Math.pow(lower,1.04)-7.4+scour*8.9;
      if(j>0)y-=21;
      p.push(r*x,y,r*z);
      const b=p.length/3-1;
      if(k&&j>-9)i.push(b-N-2,b-N-1,b,b-N-2,b,b-1);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();
  return g;
}
function gridLand(height,city){
  const v=[],uv=[],idx=[],extent=[];
  for(let i=-96;i<=96;i++){
    let a=Math.abs(i),base=Math.min(22,a*.4),b=Math.max(0,a-55);
    extent.push(Math.sign(i)*(base+Math.expm1(b*.0988)*10));
  }
  if(city)extent.splice(0,extent.length,-19,19);
  const n=extent.length;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=extent[i],z=extent[j],k=j*n+i;
    let y=height(x,z);
    v.push(x,y,z);uv.push(x*.2,z*.2);
    if(i&&j)idx.push(k-n-1,k-1,k,k-n-1,k,k-n);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();
  return g;
}
function landMaterial(uniforms){
  return new T.ShaderMaterial({uniforms,vertexShader:`
    varying vec3 pos, norm;
    void main(){
      pos=position;norm=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
  fragmentShader:climate+`
    varying vec3 pos,norm;
    uniform float uCity, uSnowline, uTropical;
    uniform sampler2D uGround,uRock,uContact;
    void main(){
      vec2 uv=pos.xz+vec2(.6,1.)*pos.y;
      vec3 grain=texture2D(uNoise,uv*.16).rgb;
      float fine=texture2D(uNoise,uv*.86).r;
      float med=texture2D(uNoise,uv*.041).r;
      float rock=texture2D(uNoise,(pos.xz+pos.y*.25)*.013).r;
      float d=length(pos.xz);
      float a=smoothstep(10.,180.,d);
      float gravel=(grain.r-.5)*.52+(med-.5)*.44+(grain.g-.5)*.2;
      vec3 n=normalize(norm+vec3(grain.b-.5,0.,grain.g-.5)*mix(.72,.19,smoothstep(5.,40.,d)));
      float snow=smoothstep(uSnowline-2.,uSnowline+4.,pos.y+(med-.5)*14.+(rock-.5)*19.+(norm.y-.85)*19.);
      snow=mix(snow,1.,smoothstep(.12,.71,uSnow+.42*(med-.5)+.23*(norm.y-.77)));
      float cliff=smoothstep(.06,.43,1.-norm.y+gravel*.40);
      float soil=smoothstep(.55,.68,med+gravel*.42);
      vec3 dirt=vec3(.137,.094,.054);
      vec3 turf=mix(vec3(.041,.080,.022),vec3(.218,.248,.068),smoothstep(.26,.71,med+.16*gravel));
      turf=mix(turf,vec3(.044,.118,.049),uTropical*.57);
      vec3 col=mix(turf,dirt,max(soil,1.-smoothstep(-.59,-.38,pos.y))*.89);
      vec3 photo=texture2D(uGround,pos.xz*.15).rgb;
      col=mix(col,col*(.36+photo.g*3.86)+photo*vec3(.105,.34,.098),.94);
      col=mix(col,vec3(.026,.063,.048)*(.6+rock),smoothstep(41.,112.,d));
      float stoneShade=rock+.25*grain.r+.14*med;
      vec2 wall=vec2(pos.x-pos.z*.38,-pos.y*.92+pos.z*.19);
      vec3 rockface=texture2D(uRock,wall*.039).rgb;
      vec3 mountains=mix(vec3(.047,.064,.09),vec3(.31,.32,.355),smoothstep(.46,.94,stoneShade))*(.41+5.01*rockface.g);
      float deposition=smoothstep(.096,.256,rockface.g+.172*(n.y-.65)+.019*(med-.5));
      snow*=mix(1.,deposition,smoothstep(12.,24.,pos.y));
      n=normalize(n+vec3(rockface.r-.18,rockface.g-.19,rockface.b-.18)*1.28*smoothstep(8.,26.,pos.y));
      col=mix(col,mountains,max(cliff,smoothstep(10.,19.,pos.y+(rock-.5)*11.)));
      if(uCity>.5){
        vec2 tile=fract(pos.xz*.64);
        col=vec3(.18,.158,.143)*(.57+.40*smoothstep(.004,.015,min(tile.x,tile.y)));snow*=.7;
      }
      col*=max(.065,.93+gravel*1.8+(fine-.5)*.98);
      col*=1.-uWet*(.36+.19*grain.r);
      col=mix(col,vec3(.78,.846,.902)*(.77+.26*rock+.12*grain.r),snow);
      // A little contact occlusion along the foundation.
      float ao=smoothstep(.0,1.1,max(abs(pos.x)-10.,abs(pos.z+.94)-8.));
      col*=.46+.54*ao;
      vec2 contactUV=pos.xz/96.+.5;
      float contact=texture2D(uContact,clamp(contactUV,.0,1.)).r;
      col*=mix(contact,1.,smoothstep(43.,48.,max(abs(pos.x),abs(pos.z))));
      col*=1.-smoothstep(7.,25.,pos.y)*(.67-.59*abs(dot(n,normalize(vec3(.51,.82,.61)))));
      col*=1.+smoothstep(14.,35.,pos.y)*(rockface.g-.18)*1.18;
      vec3 view=normalize(cameraPosition-pos);
      vec3 highlight=(uSky*.033+vec3(.083,.088,.1)*uFlash)*uWet*pow(1.-max(.0,dot(view,n)),2.);
      vec3 lit=col*lighting(n,0.)+highlight;
      gl_FragColor=vec4(haze(lit,pos),1.);
    `+output+`}`});
}

function plantMaterial(uniforms,mode){
  // Draws billows of motion with multiple wind frequencies in world space.
  // Each vertex stores the leverage of the branch or blade it belongs to.
  const blade=mode==='blade', card=mode==='card';
  return new T.ShaderMaterial({uniforms,side:T.DoubleSide,
    defines:{BLADE:+blade,CARD:+card},
    vertexShader:climate+`
    attribute vec3 tint;
    varying vec3 lit;
    varying vec2 vTex;
    varying float frost;
    #if BLADE
      attribute vec4 tuft;
      attribute vec2 side;
    #else
      attribute vec3 flex;
    #endif
    void main(){
      vec3 p=position;
      float accent=1.;
      #if BLADE
        float h=position.y;
        mat2 spin=mat2(side.x,side.y,-side.y,side.x);
        vec2 across=spin*normal.xz;
        p.xz=tuft.xz+spin*uv+position.x*across;
        p.y=tuft.y+tuft.w*h*normal.y;
        p.xz+=h*h*vec2(-across.y,across.x)*tuft.w*26.;
        vec2 player=tuft.xz-cameraPosition.xz;
        float press=(1.-smoothstep(.03,.36,length(player)))*(1.-smoothstep(1.9,2.5,cameraPosition.y-tuft.y));
        p.xz+=player*h*press*.86;p.y-=tuft.w*press*h*.7;
        vec3 hinge=vec3(tuft.xz,-tuft.w*h*h*.81);
        accent=.52+.81*h;
      #else
        vec3 hinge=flex;
      #endif
      vec2 root=hinge.xy;
      float k=dot(root,vec2(.84,.51))*.48;
      float w=sin(k-uTime*2.69)*.33+sin(.5*k+root.y*.6-uTime*3.47)*.17;
      float wave=sin(dot(root,uWind)*.53-uTime*2.65+sin(k*.35))* .31;
      float sh=hinge.z<0.?uGrass:uTrees;
      float wig=sin(p.x*5.6+p.z*4.1+uTime*6.7)*.08;
      float leverage=abs(hinge.z)*sh*(.6+w*.37+wave+wig);
      p.xz+=leverage*(uWind+vec2(.07,.09)*w);
      p.y-=abs(leverage)*length(uWind)*.29;
      if(hinge.z<0.) p.y-=abs(hinge.z)*(.09*uWet+.26*uSnow);
      vTex=uv;
      #if BLADE
        vec3 n=normalize(vec3(across.x*45.,.85,across.y*45.));
      #elif CARD
        vec3 n=normalize(vec3((p.x-root.x)*.27,.76,(p.z-root.y)*.27));
      #else
        vec3 n=normal;
      #endif
      vec3 c=tint*accent;
      frost=smoothstep(.1,.88,uSnow*.89+(n.y-.7)*.65);
      #if CARD
        frost*=hinge.z<0.?.89:.47;
      #elif !BLADE
        frost*=.11;
      #endif
      float flash=uFlash*.25;
      c*=mix(vec3(1.),vec3(.71,.78,.82),uWet);
      c=mix(c,vec3(.68,.77,.86)*accent,frost);
      #if BLADE
        float spec=pow(max(0.,dot(normalize(cameraPosition-p),reflect(-uSun,n))),24.)*uWet;
        c+=vec3(.29,.36,.29)*spec*(.3+uDay);
      #endif
      vec3 color=c*lighting(n,.52);
      lit=haze(color,p);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:`
      uniform sampler2D uAtlas,uNoise,uBark;
      varying vec3 lit;
      varying vec2 vTex;
      varying float frost;
      void main(){
        vec3 c=lit;
        #if CARD
          vec4 a=texture2D(uAtlas,vTex,-.38);
          if(a.a<.32)discard;
          c*=mix(vec3(.31)+1.04*a.rgb/(.62+.38*a.a),vec3(.47)+.85*a.rgb,frost);
        #elif !BLADE
          vec3 bark=texture2D(uNoise,vTex).rgb;
          vec3 detail=texture2D(uBark,vTex*vec2(.52,4.1)).rgb;
          c*=vec3(.69,.73,.72)+detail*5.13+.22*(bark.g-.5);
        #endif
        gl_FragColor=vec4(c,1.);
      `+output+`}`
  });
}

function nursery(add,uniforms,sampler,env,rnd){
  const {height,river}=sampler;
  const country=env===6,city=env===5,ocean=env===3,tropical=env===4,dense=env===1||tropical;
  const cardsMat=plantMaterial(uniforms,'card'),woodMat=plantMaterial(uniforms,'wood'),bladeMat=plantMaterial(uniforms,'blade');
  class Batch{
    constructor(){
      this.verts=[];this.uv=[];this.color=[];this.flex=[];this.indices=[];
    }
    add(p,col,u,v,x,z,w){
      this.verts.push(p.x,p.y,p.z);
      this.color.push(col[0],col[1],col[2]);
      this.uv.push(u,v); this.flex.push(x,z,w);
    }
    quad(a,b,c,d,slot,col,x,z,low,high,taper=1){
      const u=(slot%4)*.25,v=slot<4?.5:0,k=this.verts.length/3;
      const dark=col.map(ch=>ch*taper);
      this.add(a,dark,u,v,x,z,low); this.add(b,dark,u+.25,v,x,z,low);
      this.add(c,col,u+.25,v+.5,x,z,high); this.add(d,col,u,v+.5,x,z,high);
      this.indices.push(k,k+1,k+2,k,k+2,k+3);
    }
    vertical(x,y,z,w,h,slot,angle,col,low,high,skin=1){
      let dx=w*.5*Math.cos(angle),dz=w*.5*Math.sin(angle);
      this.quad(v3(x-dx,y,z-dz),v3(x+dx,y,z+dz),v3(x+dx,y+h,z+dz),v3(x-dx,y+h,z-dz),slot,col,x,z,low,high,skin)
    }
    log(a,b,r1,r2,tone,sides,anchor,wA,wB){
      let axis=b.clone().sub(a).normalize(),u=v3(.415,0,.888).cross(axis).normalize(),v=u.clone().cross(axis);
      const n=this.verts.length/3;
      for(let i=0;i<=sides;i++){
        let ang=TAU*i/sides;
        let o=u.clone().multiplyScalar(Math.sin(ang)).addScaledVector(v,Math.cos(ang));
        let c=tone.map(q=>q*(.7+.58*rnd()));
        this.add(a.clone().addScaledVector(o,r1),c,1.5*i/sides,a.y*.077,anchor.x,anchor.z,wA);
        this.add(b.clone().addScaledVector(o,r2),c,1.5*i/sides,b.y*.077,anchor.x,anchor.z,wB);
        let k=n+i*2;
        if(i)this.indices.push(k-2,k,k-1,k,k+1,k-1);
      }
    }
    bake(mat){
      if(!this.indices.length)return;
      const geo=new T.BufferGeometry();
      for(let [key,src,n] of [['position',this.verts,3],['uv',this.uv,2],['tint',this.color,3],['flex',this.flex,3]])geo.setAttribute(key,new T.Float32BufferAttribute(src,n));
      geo.setIndex(this.indices);
      if(mat===woodMat)geo.computeVertexNormals();
      return add(new T.Mesh(geo,mat));
    }
  }
  const wood=new Batch(),close=new Batch(),woods=new Batch(),hills=new Batch(),brush=new Batch();
  const locations=[];
  function tree(x,z,h,type){
    const y=height(x,z)-.12,d=Math.hypot(x,z);
    if(y<-.69||river(x,z)<.64||(Math.abs(x)<11.1&&z>-11.2&&z<8.6))return;
    if(d<51){sampler.shade(x,z,h*.49,.48);sampler.shade(x,z,h*.143,.67)}
    if(d<61)sampler.solids.push([x,z,Math.max(.23,h*.016+.17)]);
    const aspen=type===2;
    const greens=aspen?(tropical?[.091,.195,.067]:[.181,.242,.092]):type===1?[.042,.092,.057]:[.064,.114,.069];
    let light=.66+.65*rnd();
    if(d>85)light*=.73;
    let col=greens.map(ch=>ch*light);
    const angle=Math.atan2(x,-z)+(rnd()-.5)*.92;
    const w=h*(aspen?.72:type===0?.533:.68)*(.78+.38*rnd());
    const flex=h*(.077+rnd()*.069);
    if(d>26||locations.length>40){
      const dest=d>93?hills:woods;
      dest.vertical(x,y,z,w,h,type,angle,col,0,flex,.5);
      if(d<55)dest.vertical(x,y,z,w,h,type,angle+Math.PI*.5,col,0,flex,.5);
      return;
    }
    for(let l of locations)if(Math.hypot(l[0]-x,l[1]-z)<1.55)return;
    locations.push([x,z]);
    const bark=aspen&&!tropical?[.45,.426,.348]:[.126,.093,.069];
    const base=v3(x,y,z),dirX=(rnd()-.5)*.055*h,dirZ=(rnd()-.5)*.055*h;
    const trunk=q=>v3(x+q*dirX,y+h*q,z+q*dirZ);
    const r=h*(aspen?.013:.016);
    for(let i=0;i<5;i++){
      let a=i*.2,b=(i+1)*.2;
      wood.log(trunk(a),trunk(b),r*(1-.96*a),r*(1-.96*b),bark,8,base,flex*a*a,flex*b*b);
    }
    for(let j=0;j<6;j++){
      let a=TAU*rnd(),m=trunk(.027+rnd()*.031),len=2.4*rnd()*r+1.3*r;
      let q=v3(x+Math.cos(a)*len,y+.119,z+Math.sin(a)*len);
      wood.log(m,q,r*.57,r*.12,bark,5,base,.0,.0);
    }
    const count=aspen?28:94;
    const f0=aspen?.29:.095+.18*rnd();
    for(let i=0;i<count;i++){
      let a=2.399963*i+rnd()*.75;
      let q=f0+(1-f0)*i/count;
      let stem=trunk(q),dx=Math.cos(a),dz=Math.sin(a);
      let L=(.53+rnd()*.48)*w*(aspen?.38:.505)*Math.pow(1-q,.71);
      if(aspen)L*=1.52;
      const rise=aspen?.29+rnd()*.99:(rnd()-.46)*.48+(q-.51)*.53;
      let tip=v3(stem.x+dx*L,stem.y+rise*L,stem.z+dz*L);
      const lever=flex*q*q;
      if(!aspen&&i<6&&rnd()<.54){
        tip.lerp(stem,.46);
        wood.log(stem,tip,r*.16,.005,bark,4,base,lever,lever);continue;
      }
      if(aspen||i%3===0)wood.log(stem,tip,r*(aspen?.2:.145),.004,bark,4,base,lever,lever+.018);
      const gain=(.65+rnd()*.49)*(.66+.49*q);
      const tint=col.map(g=>g*gain);
      if(aspen){
        let diameter=(.18+.15*rnd())*h;
        for(let j=0;j<3;j++){
          const orient=j*1.047+a;
          const u=Math.cos(orient)*diameter*.55,v=Math.sin(orient)*diameter*.55,ht=diameter*(.36+.15*rnd());
          let p=tip;
          close.quad(v3(p.x-u,p.y-ht,p.z-v),v3(p.x+u,p.y-ht,p.z+v),v3(p.x+u,p.y+ht,p.z+v),v3(p.x-u,p.y+ht,p.z-v),4,tint,x,z,lever,lever+.10,.71);
        }
      }else{
        // Two crossed, drooping sprays per shoot, varying in roll and pitch.
        let m=.94*L+.022*h;
        for(let j=0;j<2;j++){
          const rot=rnd()*.54+j*1.37, sx=-dz*m*Math.cos(rot)*.7,sy=m*Math.sin(rot)*.52,sz=dx*m*Math.cos(rot)*.7;
          const u=v3(sx,sy,sz);
          close.quad(stem.clone().sub(u),tip.clone().sub(u),tip.clone().add(u),stem.clone().add(u),3,tint,x,z,lever,lever+.063,.83);
        }
      }
    }
  }
  if(!city){
    const landmarks=country?[[14,-19,12,2],[-22,-17,11,2],[-15,13,12,2]]:[
      [-9.6,-13.6,13.5,0],[8.8,-15.8,11.8,1],[12.7,-9.9,10,2],[-13.9,-6.2,9,2],
      [-10.8,-19.4,7,0],[15.8,4.2,12.9,0],[11.7,10.2,8,1],[-2.7,16.8,9.5,2],
      [-16.7,.2,14,0],[-12.7,8,10,1],[5.3,13.7,12,0],[-17,-12,11,1]];
    for(let [x,z,h,t] of landmarks)tree(x,z,h,tropical?2:t);
    const count=country?295:dense?7650:7100;
    for(let i=0;i<count;i++){
      let ang=rnd()*TAU,d=13+Math.pow(rnd(),.72)*(dense?208:248);
      let x=Math.sin(ang)*d,z=Math.cos(ang)*d;
      if(z<0&&Math.abs(x)<.5*d&&d<(dense?24:47))continue;
      if(ocean&&z<-12)continue;
      if(!dense&&Math.abs(x)<d*.33&&z<0&&d<65&&rnd()<.8)continue;
      let size=3.75+7.92*rnd()+1.4*Math.cos(x*.23);
      size*=dense?1.29:1;
      if(d>84)size*=.57;
      if(height(x,z)>18||noise(x*.053,z*.053)<(dense?.17:.26))continue;
      tree(x,z,size,tropical||country||rnd()<(dense?.10:.18)?2:Math.round(rnd()));
    }
    if(!country&&!ocean){
      const forestSeed=rng(53119);
      for(let i=0;i<2300;i++){
        let a=forestSeed()*TAU,d=43+forestSeed()*69;
        let x=d*Math.cos(a),z=d*Math.sin(a);
        if(noise(x*.075,z*.075)>.23)tree(x,z,3+6*forestSeed(),tropical?2:+(forestSeed()<.5));
      }
    }
    for(let i=0;i<(dense?5400:4600);i++){
      const a=rnd()*TAU,d=9+Math.pow(rnd(),1.36)*35;
      let x=d*Math.cos(a),z=d*Math.sin(a),y=height(x,z);
      if(y<-.63||(Math.abs(x)<10.24&&z<7.3&&z>-10.5)||(ocean&&z<-14))continue;
      let h=(.13+.38*rnd())*(.61+noise(x*.3,z*.3)*.94);
      const tone=.56+noise(x*.347+12,z*.323)*.67;let slot=5,tint=[.111*tone,.151*tone,.048*tone];
      if(dense&&rnd()<.34||tropical&&rnd()<.7){
        h*=1.85;slot=7;tint=[.089,.182,.063];
      } else if(rnd()<.057&&env!==7&&(d<22||country)){
        h*=.82;slot=6;tint=rnd()<.5?[.68,.37,.065]:[.48,.41,.766];
      }
      if(slot===5||slot===7)sampler.shade(x,z,h*.9,.43);
      let t0=Math.atan2(x,-z)+(rnd()-.5)*1.2;
      brush.vertical(x,y-.045,z,h*1.44,h,slot,t0,tint,0,-h*.83,.27);
      if(d<22)brush.vertical(x,y-.039,z,h*1.23,h*.91,slot,t0+1.571,tint,0,-h*.83,.28);
    }
    for(let i=0;i<10;i++){
      let a=TAU*rnd(),d=14+14*rnd(),x=d*Math.cos(a),z=d*Math.sin(a);
      let qx=x+2+rnd()*2,qz=z+(rnd()-.5)*5,b=v3(x,height(x,z)+.14,z),e=v3(qx,height(qx,qz)+.12,qz);
      if(Math.min(b.y,e.y)<-.55||Math.abs(x)<7&&z<0)continue;
      wood.log(b,e,.21,.14,[.105,.069,.035],7,b,0,0);
    }
  }
  const bark=wood.bake(woodMat),near=close.bake(cardsMat),mid=woods.bake(cardsMat),far=hills.bake(cardsMat),weeds=brush.bake(cardsMat);
  let grass;
  const max=city?0:4200;
  if(!city){
    let tuft=[],side=[],tint=[];
    for(let i=0;i<max;){
      let x=(rnd()-.5)*49,z=(rnd()-.5)*44;
      if(Math.abs(x)<10.08&&z<7.08&&z>-10.68||river(x,z)<0||(ocean&&z<-13.9))continue;
      let y=height(x,z);
      if(y<-.57)continue;
      const band=noise(x*.62,z*.62),shade=.89+.42*rnd(),olive=noise(x*.29,z*.29);
      let h=(.12+.24*rnd())*(.53+.86*band),a=rnd()*TAU;
      tuft.push(x,y-.031,z,h);
      side.push(Math.cos(a),Math.sin(a));
      tint.push((.081+.14*olive)*shade,(.174+.147*olive)*shade,(.038+.047*rnd())*shade);
      i++;
    }
    // Keep one instance per tuft rather than issuing thousands of tiny
    // independent pieces of work for drivers with high instance overhead.
    const g=new T.InstancedBufferGeometry();
    const coords=[],profile=[],uv=[],idx=[];
    for(let k=0;k<9;k++){
      const v=k*5,a=k*2.39996,w=.005+rnd()*.008,y=.56+rnd()*.58;
      const x=(rnd()-.5)*.3,z=(rnd()-.5)*.3;
      coords.push(-1,0,0,1,0,0,-.68,.54,0,.68,.54,0,.01,1,0);
      idx.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4);
      for(let j=0;j<5;j++){
        profile.push(Math.cos(a)*w,y,Math.sin(a)*w);
        uv.push(x,z);
      }
    }
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(profile,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    g.setAttribute('tuft',new T.InstancedBufferAttribute(new Float32Array(tuft),4));
    g.setAttribute('side',new T.InstancedBufferAttribute(new Float32Array(side),2));
    g.setAttribute('tint',new T.InstancedBufferAttribute(new Float32Array(tint),3));
    g.instanceCount=max;
    grass=add(new T.Mesh(g,bladeMat));
    grass.frustumCulled=false;
  }
  for(let m of [cardsMat,woodMat,bladeMat])if(![grass,bark,near,mid,far,weeds].some(o=>o?.material===m))m.dispose();
  return {grass,bark,near,mid,far,weeds,max};
}

// A small conservative runoff solver moves water along the actual height field.
// Neighbours exchange depth in 12 Hz steps. Open edges are storm drains.
function buildRunoff(height){
  const n=105,len=n*n,step=.40;
  const bed=new Float32Array(len),depth=new Float32Array(len),delta=new Float32Array(len);
  const geom=new T.PlaneGeometry(step*(n-1),step*(n-1),n-1,n-1);
  geom.rotateX(-Math.PI*.5);
  // Match the terrain grid diagonal so thin films do not emerge as slivers.
  const faces=[];
  for(let j=1;j<n;j++)for(let i=1;i<n;i++){
    const k=j*n+i;
    faces.push(k-n-1,k-1,k,k-n-1,k,k-n);
  }
  geom.setIndex(faces);
  const xyz=geom.getAttribute('position');
  xyz.setUsage(T.DynamicDrawUsage);
  const wet=new T.BufferAttribute(depth,1).setUsage(T.DynamicDrawUsage);
  geom.setAttribute('water',wet);
  let carry=0;
  for(let i=0;i<len;i++){
    let x=xyz.getX(i),z=xyz.getZ(i);
    bed[i]=Math.abs(x)<10&&z>-10&&z<7?3:height(x,z);
  }
  function flux(i,k){
    const h=(bed[i]+depth[i])-(bed[k]+depth[k]);
    const amount=h>0?Math.min(depth[i]*.224,h*.166):Math.max(-depth[k]*.224,h*.166);
    delta[i]-=amount;delta[k]+=amount;
  }
  function advance(s,dt){
    carry+=dt;
    if(carry<.083)return;
    carry=0;
    const rain=s.rain*(s.precip==='Snow'?.07:1);
    const gain=rain*.00058*s.puddles;
    const loss=(.00003+s.absorption*.0001)*(.61+1.4*(1-s.wet));
    delta.fill(0);
    for(let i=0;i<len;i++){
      if(i>=n)flux(i,i-n);
      if(i%n)flux(i,i-1);
    }
    for(let i=0;i<len;i++){
      let d=Math.max(0,depth[i]+delta[i]+gain-loss);
      if(i<n||i>=len-n||i%n===0||i%n===n-1||bed[i]<s.level||bed[i]>2.99||!s.puddles)d=0;
      depth[i]=Math.min(.13,d*(1-.014*s.drainage));
      xyz.setY(i,bed[i]+depth[i]+.002);
    }
    xyz.needsUpdate=true;wet.needsUpdate=true;
  }
  return {geom,advance};
}
function surface(uniforms,kind){
  const inside=kind==='inside',puddle=kind==='puddle';
  return new T.ShaderMaterial({uniforms,side:T.DoubleSide,transparent:true,depthWrite:true,forceSinglePass:true,
    defines:{PUDDLE:+puddle,INDOOR:+inside},
    vertexShader:climate+`
      uniform float uWaves,uOcean,uInside;
      varying vec3 point;
      varying float film;
      #if PUDDLE
        attribute float water;
      #endif
      void main(){
        vec3 p=position;
        #if PUDDLE
          film=water;
        #else
          float speed=uTime*2.6;
          float chop=(.44*sin(p.x*.7+p.z*1.4+speed)+.31*sin(p.z*2.4-speed)+.22*cos(p.x*1.8-p.z*.32+.69*speed));
          float swell=uOcean*smoothstep(15.,41.,-p.z)*(.49*sin(p.z*.23+uTime*1.4)+.24*sin(p.z*.41+p.x*.074+uTime));
          #if INDOOR
            p.y=uInside+chop*.012*uWaves;
          #else
            p.y=uLevel+uWaves*(swell+.036*chop*(length(uWind)+.21));
          #endif
          film=1.;
        #endif
        point=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:climate+`
      uniform sampler2D uMirror;
      uniform mat4 uMirrorMatrix;
      uniform float uMirrorGain,uWaterAlpha,uWaves,uOcean,uCity;
      uniform vec3 uStep;
      varying vec3 point;
      varying float film;
      vec2 rings(vec2 p,float t){
        vec2 cell=floor(p),uv=fract(p);
        vec3 rnd=texture2D(uNoise,(mod(cell,512.)+.5)/512.).rgb;
        vec2 off=uv-(rnd.gb*.6+.2);
        float phase=fract(t+rnd.g*9.+rnd.b*4.);
        float r=length(off),d=r-phase*.47;
        float crest=sin(d*92.)*exp(-abs(d)*24.)*(1.-smoothstep(.21,.58,r))*(1.-phase);
        return step(rnd.b,uRain*.95)*crest*off/(r+.001);
      }
      void main(){
        #if PUDDLE
          float edge=.0045+.012*texture2D(uNoise,point.xz*.84).r;
          if(film<edge||point.y<uLevel+.009)discard;
        #endif
        #if !INDOOR
          if(abs(point.x)<9.99&&abs(point.z)<6.99)discard;
          if(uCity>.5&&max(abs(point.x),abs(point.z))>19.)discard;
        #endif
        vec2 uv=point.xz;
        float distanceTo=distance(cameraPosition,point);
        vec2 flow=uWind*uTime*.049+vec2(uTime*.12,0.);
        float rough=(.017+.041*length(uWind)+.045*uOcean)*uWaves;
        vec2 wave=vec2(texture2D(uNoise,uv*.39+flow).r,texture2D(uNoise,uv.yx*.47-flow*.74).r)-.50;
        wave+=.23*(texture2D(uNoise,uv*.013+flow*.12).gb-.50);
        vec2 ring=vec2(0.);
        #if !INDOOR
          if(uRain>.01&&distanceTo<57.)ring=(rings(uv*2.15,uTime*1.9)+rings(uv*3.79+vec2(35.,62.),uTime*2.18))*(1.-smoothstep(20.,57.,distanceTo));
        #endif
        float age=uTime-uStep.z;
        if(age<1.85){
          vec2 p=uv-uStep.xy;
          float d=length(p),e=d-age*.91;
          ring+=.59*p/(d+.001)*exp(-abs(e)*11.)*sin(37.*e)*(1.-age/1.85);
        }
        vec2 distortion=wave*rough*2.8+ring*.22;
        vec3 n=normalize(vec3(distortion.x,1.,distortion.y));
        vec3 v=normalize(cameraPosition-point);
        float fresnel=pow(1.-clamp(abs(dot(n,v)),0.,1.),3.0);
        vec3 refl=reflect(-v,n);
        vec3 env=uSky*(.43+.46*max(0.,refl.y));
        vec4 projected=uMirrorMatrix*vec4(point,1.);
        vec2 coord=projected.xy/max(.0001,projected.w)*.5+.5;
        coord+=distortion*vec2(.17,.41);
        float blend=smoothstep(.003,.053,min(min(coord.y,1.-coord.y),min(coord.x,1.-coord.x)));
        env=mix(env,texture2D(uMirror,clamp(coord,.002,.998)).rgb,blend*uMirrorGain);
        vec3 body=vec3(.025,.089,.092)*(.21+.63*uDay+.49*uFlash);
        vec3 c=mix(body,env,.17+.80*fresnel);
        c+=vec3(1.,.78,.41)*pow(max(0.,dot(refl,uSun)),222.)*.78*uDay*(1.-uCloud);
        c+=vec3(.57,.84,1.)*pow(max(0.,dot(refl,uBolt)),66.)*uFlash;
        c+=length(ring)*vec3(.08,.12,.13)*(.31+uDay);
        float alpha=clamp(.74*uWaterAlpha+.26*fresnel,.08,1.);
        #if PUDDLE
          alpha*=smoothstep(edge,edge+.017,film);
        #endif
        if(cameraPosition.y<point.y){
          c=mix(uSky,vec3(.046,.295,.304)*(.22+uDay),.61+.25*wave.x);
          alpha*=.67;
        }
        gl_FragColor=vec4(haze(c,point),alpha);
      `+output+`}`});
}
function waterMesh(){
  // Dense close waves with a single continuous skirt to the horizon.
  const size=76,points=[],idx=[];
  function dist(i){return i*1.08+Math.sign(i)*Math.pow(Math.max(0,Math.abs(i)-28),2.46)*1.77}
  for(let j=-size/2;j<=size/2;j++){
    for(let i=-size/2;i<=size/2;i++){
      let n=points.length/3;
      points.push(dist(i),0,dist(j));
      if(i>-size/2&&j>-size/2)idx.push(n-size-2,n-1,n,n-size-2,n,n-size-1);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);return g;
}

function mirrorPass(s,main,uniforms){
  const cam=new T.PerspectiveCamera(),target=new T.WebGLRenderTarget(360,202,{depthBuffer:true});
  const d=v3(),p=v3(),normal=v3(0,1,0),clipPlane=new T.Plane(),clip=new T.Vector4(),q=new T.Vector4();
  uniforms.uMirror.value=target.texture;
  let last=-1,lastQ=-1;
  const saved=[];
  function draw(renderer,camera,exclude){
    const y=s.level;
    camera.getWorldDirection(d);
    if(!main||s.quality===0||camera.position.y<y+.03||d.y>.625||s.reflection<=.001){
      uniforms.uMirrorGain.value=0;return;
    }
    if(lastQ!==s.quality){
      target.setSize([224,288,448,608][s.quality],[126,162,252,342][s.quality]);
      lastQ=s.quality;last=-1;
    }
    if(uniforms.uTime.value-last<[.5,.151,.078,.027][s.quality]&&s.flash<.035&&uniforms.uMirrorGain.value>0)return;
    last=uniforms.uTime.value;
    cam.position.copy(camera.position);cam.position.y=2*y-camera.position.y;
    d.y=-d.y;p.copy(cam.position).add(d);
    cam.up.set(0,1,0).applyQuaternion(camera.quaternion);cam.up.y=-cam.up.y;
    cam.lookAt(p);cam.updateMatrixWorld();
    cam.projectionMatrix.copy(camera.projectionMatrix);
    // Oblique clip plane retains only scenery above the water surface.
    clipPlane.set(normal,-y).applyMatrix4(cam.matrixWorldInverse);
    clip.set(clipPlane.normal.x,clipPlane.normal.y,clipPlane.normal.z,clipPlane.constant);
    const mat=cam.projectionMatrix.elements;
    q.set(Math.sign(clip.x)/mat[0],Math.sign(clip.y)/mat[5],-1,(1+mat[10])/mat[14]);
    clip.multiplyScalar(2/clip.dot(q));
    mat[2]=clip.x;mat[6]=clip.y;mat[10]=clip.z+1;mat[14]=clip.w;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    uniforms.uMirrorMatrix.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    uniforms.uMirrorGain.value=Math.min(1,s.reflection);
    for(const o of exclude)if(o?.visible){o.visible=false;saved.push(o)}
    const prev=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate=false;
    try{
      renderer.setRenderTarget(target); renderer.clear();renderer.render(main,cam);
    }finally{
      renderer.setRenderTarget(prev);renderer.shadowMap.autoUpdate=shadow;
      while(saved.length)saved.pop().visible=true;
    }
  }
  return {draw,dispose:()=>target.dispose()};
}

// Position, scale and orientation are baked into the instance matrix once.
function scatter(add,geo,material,items,dynamic=false){
  if(!items.length){geo.dispose();material.dispose();return}
  const mesh=new T.InstancedMesh(geo,material,items.length);
  const obj=new T.Object3D(),c=new T.Color();
  for(let i=0;i<items.length;i++){
    const [x,y,z,w,h,d,angle,color,rx=0,rz=0]=items[i];
    obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(rx,angle,rz);
    obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);
    if(color)mesh.setColorAt(i,c.set(color));
  }
  if(dynamic){mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false}
  return add(mesh);
}
function boulders(add,u,{river,height,shade,solids},env,rnd){
  if(env===5)return;
  const geo=new T.IcosahedronGeometry(1,1);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=1+.32*(fbm(x*2+y,z*2-y)-.5);
    p.setXYZ(i,x*w+.18*y,Math.min(.77,y)*w,z*w);
  }
  geo.computeVertexNormals();
  const stone=new T.ShaderMaterial({uniforms:u,vertexShader:`
    varying vec3 point,norm,tint;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);
      point=p.xyz; norm=normalize(mat3(instanceMatrix)*normal);
      tint=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader:climate+`
      varying vec3 point,norm,tint;
      uniform sampler2D uRock;
      void main(){
        vec2 uv=abs(norm.y)>.72?point.xz:(abs(norm.x)>abs(norm.z)?point.zy:point.xy);
        vec3 a=texture2D(uNoise,uv*.31).rgb;
        float b=texture2D(uNoise,uv*1.4).r;
        float detail=b+a.r*.68+a.g*.25;
        vec3 n=normalize(norm+vec3(a.g-.5,a.r-.5,a.b-.5)*.63);
        vec3 c=mix(tint,vec3(.121,.172,.063),smoothstep(.52,.68,a.r)*smoothstep(.13,.64,n.y));
        vec3 rock=texture2D(uRock,uv*.41).rgb;
        c*=max(.49,detail*1.08+.06)*(.48+rock.g*4.1);
        c*=1.-uWet*(.31+.26*a.r);
        c=mix(c,vec3(.78,.87,.94),smoothstep(.0,.56,n.y+uSnow+b*.28-1.2));
        vec3 eye=normalize(cameraPosition-point);
        float shine=.073*pow(1.-max(0.,dot(eye,n)),3.)*uWet;
        gl_FragColor=vec4(haze(c*lighting(n,.0)+shine*uSky,point),1.);
      `+output+`}`});
  const items=[];
  function rock(x,z,r,h=.78){
    let y=height(x,z);shade(x,z,r*1.81,.91);if(r*h>.43)solids.push([x,z,r*.88]);
    const colors=[0x918774,0x8f846d,0x717676,0x666159,0x7d776e];
    items.push([x,y+r*.08,z,r,r*h,r*(.65+rnd()*.61),rnd()*TAU,colors[Math.floor(rnd()*colors.length)],rnd()*.35,rnd()*.37]);
  }
  for(let i=0;i<335;i++){
    let a=rnd()*TAU,d=8+rnd()*36,x=d*Math.cos(a),z=d*Math.sin(a);
    if(Math.abs(x)<10.53&&z>-11&&z<7.5)continue;
    let r=.08+.27*rnd()**4;
    if(Math.abs(river(x,z))<2||(env===3&&z<-12))r*=3.42;
    else if(rnd()<.07&&Math.abs(x)>6&&env!==6)r*=6;
    rock(x,z,r);
    if(i%4===0)rock(x+r*.81,z+r*.46,r*.53);
  }
  for(let i=0;i<95;i++){
    let x=(rnd()-.5)*61, z=-23+rnd()*6;
    if(Math.abs(river(x,z))<.84)rock(x,z,.21+rnd()*.49);
  }
  if(env===4){
    for(let i=0;i<21;i++)rock(-10+rnd()*12,-30+rnd()*2.5,1.65+rnd()*1.8,1.87+rnd()*1.3);
    for(let i=0;i<14;i++)rock(-4+(i%2===0?-1:1)*(2.9+rnd()*1.8),-24.7-rnd()*2,1.33+rnd()*1.47,1+rnd()*1.4);
  }
  return scatter(add,geo,stone,items);
}

function cityscape(add,u,rnd){
  const blocks=[],equipment=[],traffic=[];
  const face=new T.ShaderMaterial({uniforms:u,vertexShader:`
    varying vec3 pos,norm,base;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);pos=p.xyz;
      norm=normal;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader:climate+`
      varying vec3 pos,norm,base;
      void main(){
        vec2 uv=vec2(dot(pos.xz,vec2(1.)),pos.y)*vec2(.60,.31);
        vec3 rnd=texture2D(uNoise,(floor(uv)+.5)/512.).gbb;
        vec2 f=fract(uv);
        float glass=smoothstep(.06,.12,f.x)*(1.-smoothstep(.88,.96,f.x))*smoothstep(.12,.20,f.y)*(1.-smoothstep(.78,.94,f.y));
        glass*=1.-abs(norm.y);
        vec3 windows=mix(uSky*.42,vec3(.008,.021,.033),.39+rnd.g*.3);
        windows+=mix(vec3(1.,.605,.28),vec3(.52,.78,1.),rnd.r)*step(.73,rnd.g)*(.74-.56*uDay);
        vec3 color=mix(base*lighting(norm,.13),windows,glass);
        gl_FragColor=vec4(haze(color,pos),1.);
      `+output+`}`});
  for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){
    if(!i&&j>=-2&&j<=1)continue;
    const x=i*39,z=j*39;
    const h=21+rnd()**2*(i===0&&j<0?46:145),w=17+10*rnd(),d=17+10*rnd();
    blocks.push([x,-78+h*.5,z,w,h,d,0,[0x515965,0x807165,0x736864,0x4c5863][Math.floor(rnd()*4)]]);
    equipment.push([x,-78+h+2,z,w*.51,4,d*.47,0,0x53555a]);
    if(rnd()<.22)equipment.push([x,-78+h+8,z,.45,10,.45,0,0x4f5256]);
  }
  equipment.push([0,-39.45,0,38,78,38,0,0x525058],[0,-78.5,0,1300,.8,1300,0,0x32363a]);
  for(let i=0;i<490;i++)traffic.push([390*rnd()-195,-77,(Math.floor(rnd()*10)-4.5)*39+(i%2?2:-2),2,.6,1,0,i%2?0xffb779:0xef280a]);
  scatter(add,new T.BoxGeometry(),face,blocks);
  scatter(add,new T.BoxGeometry(),new T.MeshLambertMaterial(),equipment);
  const cars=scatter(add,new T.BoxGeometry(),new T.MeshBasicMaterial(),traffic,true);
  const buf=cars.instanceMatrix.array;
  return t=>{
    for(let i=0;i<traffic.length;i++){
      buf[16*i+12]=((traffic[i][0]+195+t*(i%2?1:-1)*(6+i%8))%390+390)%390-195;
    }
    cars.instanceMatrix.needsUpdate=true;
  }
}
function landmarks(add,uniforms,{height},env,rnd){
  if(env===5)return cityscape(add,uniforms,rnd);
  const boxes=[];
  if(env===6){
    for(let i=-15;i<=15;i++){
      let x=i*2.6,z=-21.3+i*.3,y=height(x,z);
      boxes.push([x,y+.58,z,.12,1.18,.12,.114,0x72573b]);
      for(let k=0;k<2;k++)boxes.push([x+1.29,y+.48+.43*k,z+.15,2.63,.11,.073,-.114,0x846345]);
    }
    function barn(x,z){
      let y=height(x,z);
      boxes.push([x,y+2,z,13,4.5,8,0,0x9d412c],[x,y+1.65,z+4.05,3,3.3,.12,0,0x433427]);
      for(let side of [-1,1])boxes.push([x,y+5.39,z+side*2.32,14,.46,5.2,0,0x46494c,side*.41]);
    }
    barn(20,-59);barn(36,-71);
  }
  if(env===3){
    boxes.push([-21,1.3,-145,23,3.8,7,.2,0x484b50],[-28,4.6,-143,5,4.6,4,.2,0xbecad0],[-29,8.2,-143,.29,5,.29,.2,0x3a3b38]);
    for(let i=0;i<5;i++)boxes.push([-24+i*2.7,3.94,-144.7-i*.54,2.55,1.8,5,.2,i%2?0x8c3925:0x364864]);
    boxes.push([-26.5,6.53,-144,6.4,1.1,3.4,.2,0x47535f],[-27,7.29,-144,6.5,.45,3.6,.2,0xbcc4cb],
      [-22,.12,-145,24,1.38,7.12,.2,0x873c33],[-12.1,4.5,-146,.24,4.8,.24,.2,0x878990]);
    for(let b of boxes){b[2]-=70;b[0]-=22;}
  }
  if(env===4){
    const cascade=new T.Mesh(new T.PlaneGeometry(3.27,6.22),new T.ShaderMaterial({
      uniforms,transparent:true,side:T.DoubleSide,depthWrite:false,
      vertexShader:`
        varying vec2 p;
        void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `,fragmentShader:climate+`
        varying vec2 p;
        void main(){
          float a=texture2D(uNoise,p*vec2(2.,.34)+vec2(0.,uTime*.76)).r;
          float stream=texture2D(uNoise,vec2(p.x*1.7,.68)).r;
          float alpha=smoothstep(.34,.68,a)*smoothstep(.24,.64,stream)*1.5;
          alpha*=smoothstep(.01,.14,min(p.x,1.-p.x))*smoothstep(0.,.08,min(p.y,1.-p.y));
          gl_FragColor=vec4(vec3(.59,.80,.81)*(.18+uDay+.46*uFlash),alpha);
        }`}));
    cascade.position.set(-4,2.27,-24.5);cascade.rotation.x=-.39;add(cascade);
  }
  if(boxes.length){
    let obj=scatter(add,new T.BoxGeometry(),new T.MeshLambertMaterial(),boxes);
    if(env===3)return t=>{obj.position.y=.24*Math.sin(t);obj.position.x=Math.sin(t*.009)*38};
  }
}

function litter(add,uniforms,rnd,env){
  const count=132,geo=new T.CircleGeometry(1,6);
  const pieces=Array.from({length:count},(_,i)=>[
    (rnd()-.5)*38,0,(rnd()-.5)*38,i<13?.26:.058,i<13?.018:.025,1,rnd()*TAU,
    i<13?0x402d18:env===7?0x796841:rnd()<.5?0xada237:0x6c7e22
  ]);
  const mesh=scatter(add,geo,new T.MeshLambertMaterial({side:T.DoubleSide}),pieces,true);
  const obj=new T.Object3D();
  let dx=0,dz=0;
  return (t,dt,s)=>{
    dx+=s.wx*dt;dz+=s.wz*dt;
    mesh.count=Math.min(count,Math.floor(34+s.leaves*(22+Math.hypot(s.wx,s.wz)*83)));
    for(let i=0;i<mesh.count;i++){
      let [x,,z,w,h,,a]=pieces[i];
      const floating=i<34;
      x=((x+19+dx*(floating?.49:8)+Math.sin(t*1.7+a))%38+38)%38-19;
      z=((z+19+dz*(floating?.49:8)+Math.cos(t+a))%38+38)%38-19;
      const inside=Math.abs(x)<10.1&&Math.abs(z)<7.2;
      let y=floating?s.level+.027+.018*Math.sin(2*t+x):((a*19-.88*t)%12+12)%12;
      if(inside&&y<4.15)y=floating?-3:4.16;
      if(!floating&&Math.abs(x)<10.6&&z>-11&&z<-7&&y<3.2)y=4.27;
      obj.position.set(x,y,z);obj.rotation.set(-1.57+(floating?.21:1.35)*Math.cos(t+a),a+t*(floating?.24:1.85),Math.sin(a+t*2)*.3);
      obj.scale.set(w,h,1);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}

// Small, reusable decal pool for snow compaction and muddy prints. The newest
// impact also excites ripples on any film or standing water beneath the foot.
function tracks(add,u,height,camera){
  const n=44,m=new T.Object3D(),last=new T.Vector3(),ahead=new T.Vector3();
  const stamps=new T.PlaneGeometry(.127,.305).rotateX(-Math.PI*.5);
  const birth=new T.InstancedBufferAttribute(new Float32Array(n).fill(-1e4),1);
  birth.setUsage(T.DynamicDrawUsage);
  stamps.setAttribute('birth',birth);
  const material=new T.ShaderMaterial({uniforms:u,depthWrite:false,transparent:true,
    vertexShader:`
      attribute float birth;
      uniform float uTime;
      varying float age;
      varying vec2 p;
      void main(){
        vec4 v=instanceMatrix*vec4(position,1.);
        age=uTime-birth;
        p=(uv-.5)*2.;
        gl_Position=projectionMatrix*viewMatrix*v;
      }`,
    fragmentShader:`
      uniform float uWet,uSnow,uRain;
      varying float age;
      varying vec2 p;
      void main(){
        float t=age/(38.-20.*uRain);
        float shape=1.-smoothstep(.72,1.,length(p*vec2(.94,.87)));
        shape*=.58+.42*step(.17,fract(p.y*6.));
        float opacity=shape*max(uWet*.64,uSnow*.37)*(1.-smoothstep(.1,1.,t));
        gl_FragColor=vec4(mix(vec3(.022,.013,.009),vec3(.027,.045,.073),uSnow),opacity);
      `+output+`}`});
  const mesh=add(new T.InstancedMesh(stamps,material,n));
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled=false;mesh.renderOrder=-5;mesh.count=0;
  let foot=0;
  return (t,s)=>{
    const p=camera.position;
    let d=Math.hypot(p.x-last.x,p.z-last.z);
    if(d<.61)return;
    last.copy(p);
    if(d>1.7||s.free||Math.abs(p.x)<10.17&&p.z>-10.72&&p.z<7.05)return;
    const y=height(p.x,p.z);
    if(Math.abs((p.y-y)-(s.eye??1.66))>.36)return;
    camera.getWorldDirection(ahead);ahead.y=0;ahead.normalize();
    const bias=foot%2?.105:-.105;
    const x=p.x+bias*ahead.z,z=p.z-bias*ahead.x;
    u.uStep.value.set(x,z,t);
    if(y<s.level-.12||Math.max(s.wet,u.uSnow.value)<.07)return;
    const a=height(x+.11,z)-height(x-.11,z);
    const b=height(x,z+.11)-height(x,z-.11);
    m.position.set(x,height(x,z)+.014,z);
    m.rotation.set(-Math.atan(b/.22),Math.atan2(ahead.x,ahead.z),Math.atan(a/.22),'XZY');
    m.updateMatrix();mesh.setMatrixAt(foot,m.matrix);
    birth.setX(foot,t);
    mesh.count=Math.min(n,mesh.count+1);foot=(foot+1)%n;
    mesh.instanceMatrix.needsUpdate=birth.needsUpdate=true;
  };
}

export function makeLandscape(group,s,camera,mainScene){
  const barkMap=new T.TextureLoader().load(barkPhoto);
  barkMap.wrapS=barkMap.wrapT=T.RepeatWrapping;
  barkMap.colorSpace=T.SRGBColorSpace;
  const rockMap=new T.TextureLoader().load(rockPhoto);
  rockMap.wrapS=rockMap.wrapT=T.RepeatWrapping;
  rockMap.colorSpace=T.SRGBColorSpace;
  const occlusion=new T.DataTexture(new Uint8Array(512*512),512,512,T.RedFormat);
  occlusion.magFilter=occlusion.minFilter=T.LinearFilter;
  const groundPhoto=new T.TextureLoader().load(ground);
  groundPhoto.wrapS=groundPhoto.wrapT=T.RepeatWrapping;
  groundPhoto.colorSpace=T.SRGBColorSpace;
  groundPhoto.anisotropy=2;
  const u={};
  for(const [name,value] of Object.entries({
    uGround:groundPhoto,uBark:barkMap,uRock:rockMap,uContact:occlusion,uNoise:texture(),uAtlas:paintNursery(),
    uSun:s.sunDir,uBolt:s.boltDir,uSky:s.skyColor,uMist:s.skyColor,uWind:new T.Vector2(),
    uSunGain:1,uMoonGain:1,uDay:1,uFlash:0,uTime:0,uCloud:0,uWet:0,uSnow:0,uFog:.003,uTrees:1,uGrass:1,uLevel:-.65,uRain:0,
    uCity:0,uOcean:0,uTropical:0,uSnowline:38,uInside:-.1,uWaves:1,uWaterAlpha:1,
    uStep:v3(0,0,-1e4),uMirror:null,uMirrorMatrix:new T.Matrix4(),uMirrorGain:0
  }))u[name]={value};
  const mirror=mirrorPass(s,mainScene,u);
  let env=-1,sampler,flood,interior,pools,runoff,trees,scatterLeaves,animateFeature,placeStep,exclude;
  let models=[];
  function add(mesh){
    group.add(mesh);models.push(mesh);return mesh;
  }
  function clear(){
    const mats=new Set();
    for(let obj of models){
      group.remove(obj);obj.geometry.dispose();mats.add(obj.material);
      if(obj.isInstancedMesh)obj.dispose();
    }
    for(let mat of mats)mat.dispose();
    models=[];
  }
  function rebuild(){
    clear();
    env=s.env;const rnd=rng(948612+env*413);
    sampler=makeSampler(env);sampler.solids=[];
    const ao=occlusion.image.data;ao.fill(255);
    sampler.shade=(x,z,r,opacity)=>{
      x=(x/96+.5)*512;z=(z/96+.5)*512;r*=512/96;
      const rr=r*r;
      for(let j=Math.max(0,Math.floor(z-r));j<Math.min(512,z+r);j++){
        for(let i=Math.max(0,Math.floor(x-r));i<Math.min(512,x+r);i++){
          let d=((i-x)**2+(j-z)**2)/rr;
          if(d<1)ao[j*512+i]*=1-opacity*(1-d)*(1-d);
        }
      }
    };
    occlusion.needsUpdate=true;
    u.uCity.value=+(env===5);u.uOcean.value=+(env===3);u.uTropical.value=+(env===4);
    u.uSnowline.value=[37,44,40,620,600,100,150,18][env];
    const groundMesh=add(new T.Mesh(gridLand(sampler.height,env===5),landMaterial(u)));
    if(![3,5,6].includes(env))add(new T.Mesh(divide(),groundMesh.material));
    groundMesh.name='Rocky Mountain basin';
    trees=nursery(add,u,sampler,env,rnd);
    boulders(add,u,sampler,env,rnd);
    animateFeature=landmarks(add,u,sampler,env,rnd);
    scatterLeaves=litter(add,u,rnd,env);
    placeStep=tracks(add,u,sampler.height,camera);
    u.uStep.value.z=-1e4;
    runoff=buildRunoff(sampler.height);
    flood=add(new T.Mesh(waterMesh(),surface(u,'flood')));
    interior=add(new T.Mesh(new T.PlaneGeometry(20,14,30,22).rotateX(-Math.PI*.5),surface(u,'inside')));
    pools=add(new T.Mesh(runoff.geom,surface(u,'puddle')));
    for(let obj of [flood,interior,pools]){obj.frustumCulled=false;obj.renderOrder=-3}
    exclude=[flood,interior,pools,trees.grass,trees.weeds];
    if(mainScene){
      const home=mainScene.getObjectByName('home');
      if(home&&s.quality<2)exclude.push(home);
    }
  }
  function update(dt,t){
    if(env!==s.env)rebuild();
    const q=s.quality;
    u.uDay.value=s.day;u.uFlash.value=s.flash;u.uCloud.value=Math.min(1,s.cloud*(s.darkness??1));
    u.uSunGain.value=s.sun??1;u.uMoonGain.value=(s.moon??1)*(s.phase??1);
    u.uWet.value=s.wet;u.uSnow.value=env===7?Math.max(.84,s.snow):s.snow;
    u.uWind.value.set(s.wx,s.wz);
    u.uSun.value=s.sunDir;u.uBolt.value=s.boltDir;
    u.uSky.value=s.skyColor;
    u.uMist.value=mainScene?.fog?.color||s.skyColor;
    u.uFog.value=mainScene?.fog?.density??.003;
    u.uTrees.value=s.tree;u.uGrass.value=s.grass;
    u.uTime.value=t;u.uLevel.value=s.level;u.uInside.value=s.insideLevel;
    u.uRain.value=s.precip==='Snow'?.0:s.rain;
    u.uWaves.value=s.waves;u.uWaterAlpha.value=s.waterAlpha;
    if(trees.grass)trees.grass.geometry.instanceCount=[540,1640,2600,trees.max][q];
    if(trees.far)trees.far.visible=q>0||s.fog<.35;
    if(trees.bark)trees.bark.castShadow=q>=2;
    runoff.advance(s,dt);
    interior.visible=s.insideLevel>.004;
    flood.visible=env!==5||s.level>-.38;
    pools.visible=s.wet>.005&&s.puddles>0&&s.level<.3;
    animateFeature?.(t);scatterLeaves(t,dt,s);placeStep(t,s);
  }
  function reflect(renderer,camera){
    if(flood.visible||pools.visible){
      const home=mainScene?.getObjectByName('home');
      if(home)exclude[5]=s.quality<2?home:null;
      mirror.draw(renderer,camera,exclude);
    }
  }
  function dispose(){
    clear();mirror.dispose();
    for(let name of ['uNoise','uAtlas','uGround','uRock','uContact','uBark'])u[name].value.dispose();
  }
  rebuild();
  function canWalk(x,z){
    if(s.env!==env)rebuild();
    if(env===5&&(Math.abs(x)>18.68||Math.abs(z)>18.68))return false;
    if(Math.abs(x)<=10.05&&Math.abs(z)<=10.01)return true;
    const list=sampler.solids;
    for(let i=0;i<list.length;i++){
      const [a,b,r]=list[i];
      if((x-a)**2+(z-b)**2<r*r &&
         (x-a)**2+(z-b)**2<(camera.position.x-a)**2+(camera.position.z-b)**2)return false;
    }
    return true;
  }
  return {update,reflect,dispose,canWalk,height:(x,z)=>sampler.height(x,z)};
}
