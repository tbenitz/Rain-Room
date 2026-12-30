// RAIN ROOM / Mesa House. Dimensions in metres, native Y-up.
import * as T from 'three';
import {houseTextures} from './textures.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI, half = PI/2, V = T.Vector3;
const color = c => new T.Color(c);
const mat = (x,y,z,ry=0,rx=0,rz=0) => new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
const metal = 0x302e2e, brass = 0xc59560, bronze = 0x70492d, charcoal = 0x171617,
      white = 0xfff9ee, ecru = 0xe0cbb4, hazel = 0xb78355, walnut = 0x764325;
function canvas(w,h,paint,repeat=true){
 const c=document.createElement('canvas'); c.width=w;c.height=h;
 paint(c.getContext('2d'),w,h);
 let t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace;
 if(repeat) t.wrapS=t.wrapT=T.RepeatWrapping;
 t.anisotropy=4;
 return t;
}

// The generated surfaces are tiling fields, applied in object space so that board grain,
// fabric weave and stone chips keep the same physical scale between different pieces.
function surfaces(rand){
 const noise=canvas(256,256,(ctx,w,h)=>{
  const im=ctx.createImageData(w,h);
  for(let p=0;p<im.data.length;p+=4){
   im.data[p]=im.data[p+1]=im.data[p+2]=rand()*255;im.data[p+3]=255
  }
  ctx.putImageData(im,0,0)
 });
 const layers=(ctx,sizes)=>{
  for(let [w,h,opacity] of sizes){
   ctx.globalAlpha=opacity;ctx.drawImage(noise.image,0,0,w,h,0,0,ctx.canvas.width,ctx.canvas.height)
  }
  ctx.globalAlpha=1
 };
 const stone=canvas(512,512,(c,w,h)=>{
  c.fillStyle='#fff'; c.fillRect(0,0,w,h);
  layers(c,[[14,25,.27],[70,110,.18],[230,250,.15],[256,256,.13]]);
  c.fillStyle='#33291f37';for(let i=0;i<4500;i++) c.fillRect(w*rand(),h*rand(),.25+rand()*4,rand()*1.1)
 });
 const grain=canvas(1024,512,(c,w,h)=>{
  c.fillStyle='#fafafa';c.fillRect(0,0,w,h);layers(c,[[5,66,.29],[12,128,.16],[26,256,.2],[220,256,.11]]);
  for(let j=0;j<760;j++){
   let b=j*h/760;
   c.beginPath();c.moveTo(0,b);
   for(let i=0;i<=w;i+=8){
    let p=i*2*PI/w;
    c.lineTo(i,b+1.6*Math.sin(2*p+Math.cos(.074*b))+.35*Math.sin(5*p+b*.13)+rand()*.25+Math.exp(-((b-210)**2)/1000)*13*Math.sin(p*2))
   }
   c.lineWidth=rand()*.9+.2;c.strokeStyle=rand()<.5?'#2b1f1527':'#ffffff55';c.stroke()
  }
  for(let i=0;i<94;i++){
   let x=w*rand(),y=rand()*h, r=1+rand()**5*7;
   for(let j=1;j<=6;j++){
    c.beginPath(); c.ellipse(x,y,r*j,r*.25*j,.03,0,PI*2);c.strokeStyle='#3e2d2033';c.stroke();
    if(j===1){c.fillStyle='#291c1244';c.fill()}
   }
  }
 });
 const deck=canvas(1024,1024,(c,w,h)=>{
  for(let j=0;j<20;j++){
   let y=j*h/20;
   let x=-rand()*620;
   while(x<w){
    let sx=470+rand()*440;
    c.drawImage(grain.image,0,rand()*442,1024,62,x,y,sx,52);
    c.fillStyle='rgba(61,35,20,'+rand()*.22+')'; c.fillRect(x,y,sx,52);
    c.fillStyle='#190f09ac';c.fillRect(x,y,1.2,52);c.fillRect(x,y,sx,1.3);
    c.fillStyle='#ffeddc80';c.fillRect(x,y+1.3,sx,1);x+=sx
   }
  }
 });
 const cloth=canvas(256,256,(c,w,h)=>{
  c.fillStyle='#fff';c.fillRect(0,0,w,h);layers(c,[[15,19,.12],[38,64,.12],[256,256,.31]]);
  c.fillStyle='#4531232c';for(let i=1;i<w;i+=3) {c.fillRect(i,0,1,h);c.fillRect(0,i,w,1)}
 });
 const rug=canvas(1024,768,(c,w,h)=>{
  c.fillStyle='#d4bca2'; c.fillRect(0,0,w,h);
  for(let j=0;j<6;j++){
   c.strokeStyle=j===1?'#775e4a':'#e9d1b6';c.lineWidth=j===1?5:2;c.strokeRect(18+j*6,18+j*6,w-36-j*12,h-36-j*12)
  }
  c.save(); c.rect(60,60,w-120,h-120);c.clip();
  for(let j=0;j<11;j++){
   let y=-50+j*88;
   c.strokeStyle=j%3===0?'#8e7863':'#b2987e'; c.lineWidth=2.5;
   c.beginPath();
   for(let k=0;k<11;k++)c.lineTo(50+k*92,y+((k%2)*45)+rand()*7);
   c.stroke()
  }
  c.restore();
  c.globalAlpha=.22;c.globalCompositeOperation='multiply'; c.fillStyle=c.createPattern(noise.image,'repeat');c.fillRect(0,0,w,h);
  c.globalAlpha=.52;c.fillStyle=c.createPattern(cloth.image,'repeat');c.fillRect(0,0,w,h);
 });
 const shadow=canvas(128,128,c=>{
  let g=c.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#000e');g.addColorStop(.45,'#000a');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,128,128)
 },false);
 const glow=canvas(128,128,c=>{
  let g=c.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#ffffffe8');g.addColorStop(.15,'#ffca8970');g.addColorStop(.4,'#ffa75227');g.addColorStop(1,'#ffaf5b00');c.fillStyle=g;c.fillRect(0,0,128,128)
 },false);
 const art=canvas(512,640,(c,w,h)=>{
  c.fillStyle='#f6ecdb'; c.fillRect(0,0,w,h);c.fillStyle='#b04b25';c.beginPath();c.arc(314,206,101,0,PI*2);c.fill();
  for(let i=0;i<4;i++){
   c.fillStyle=['#e1b084','#b2825c','#68483f','#2c4143'][i];c.beginPath();c.moveTo(0,h);
   for(let x=0;x<=w;x+=4)c.lineTo(x,270+i*60+Math.sin(x*.012+i*4)*55+Math.cos(x*.033)*14+rand()*6);
   c.lineTo(w,h); c.fill()
  }
  c.globalCompositeOperation='multiply';c.globalAlpha=.3;c.drawImage(cloth.image,0,0,w,h);
 });
 return {stone,grain,deck,cloth,rug,shadow,glow,art}
}

export function makeHouse(scene,s,camera){
 let seed=5081;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const tex=surfaces(rand), colliders=[], actions=[], actors=[], moving=[];
 const collider=(x,z,w,d)=>colliders.push([x-w*.5,x+w*.5,z-d*.5,z+d*.5]);
 const action=(x,y,z,label,id,run)=>{const entry={x,y,z,label,id,run};actions.push(entry);return entry};
 const pbr=(props={})=>new T.MeshStandardMaterial({vertexColors:true,roughness:.8,...props});
 const unlit=(props={})=>new T.MeshBasicMaterial({vertexColors:true,...props});
 const m={
  paint:pbr(), frame:pbr({metalness:.49,roughness:.32}), trim:pbr({metalness:.45,roughness:.28}),
  stone:pbr({map:tex.stone,bumpMap:tex.stone,bumpScale:.0025}),
  oak:pbr({map:tex.grain,bumpMap:tex.grain,bumpScale:.0015,roughness:.42}),
  floor:pbr({map:tex.deck,bumpMap:tex.deck,bumpScale:.002,roughness:.39}),
  deck:pbr({map:tex.deck,bumpMap:tex.deck,bumpScale:.002}),
  fabric:pbr({map:tex.cloth,bumpMap:tex.cloth,bumpScale:.0018,roughness:1}),
  porcelain:pbr({roughness:.19}),
  rug:pbr({map:tex.rug,roughness:1}),
  green:pbr({roughness:.47,side:T.DoubleSide}),
  shadow:unlit({map:tex.shadow,transparent:true,depthWrite:false,opacity:.9,polygonOffset:true,polygonOffsetFactor:-1}),
  art:pbr({map:tex.art}),
  light:unlit(),
  ember:unlit(),
  halo:unlit({map:tex.glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),
 };
 // Photographic materials sampled from the bundled assets. The generated
 // maps above also give a complete first frame while each photo is decoded.
 function photograph(data,map,contrast,brightness,opacity){
  const img=new Image();
  img.onload=()=>{
   const dest=map.image,ctx=dest.getContext('2d');ctx.save();
   ctx.filter='grayscale(1) contrast('+contrast+') brightness('+brightness+')';
   ctx.globalAlpha=opacity;ctx.drawImage(img,0,0,dest.width,dest.height);
   ctx.restore();map.needsUpdate=true
  };
  img.src=data
 }
 photograph(houseTextures.planks,tex.deck,1.03,1.32,.89);
 photograph(houseTextures.cloth,tex.cloth,1.43,1.18,.72);
 photograph(houseTextures.stone,tex.stone,.66,2.03,.47);
 // One draw call per material per moving assembly.
 let parent=scene, stack=new T.Matrix4(); const batches=new Map();
 function add(geom,mkey,col,transform,scale){
  let code=parent.id+':'+mkey;
  if(!batches.has(code))batches.set(code,{parent,material:m[mkey],key:mkey,geoms:[]});
  if(!geom.index){const indices=new Uint16Array(geom.attributes.position.count);for(let i=0;i<indices.length;i++)indices[i]=i;geom.setIndex(new T.BufferAttribute(indices,1))}
  const p=geom.attributes.position, uv=geom.attributes.uv, n=geom.attributes.normal;
  let cols=new Float32Array(p.count*3),c=color(col);
  let repeat=scale||({stone:.76,oak:.53,floor:.26,deck:.35,fabric:2.75}[mkey]);
  const offsetX=rand(),offsetY=rand();
  for(let i=0;i<p.count;i++){
   c.toArray(cols,i*3);
   if(repeat){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    let u=Math.abs(n.getX(i))>.6?z:x,v=Math.abs(n.getY(i))>.6?z:y;
    uv.setXY(i,offsetX+u*repeat,offsetY+v*repeat*(mkey==='oak'?2:1))
   }
  }
  geom.setAttribute('color',new T.BufferAttribute(cols,3)); geom.applyMatrix4(transform);geom.applyMatrix4(stack);
  batches.get(code).geoms.push(geom)
 }
 function group(x,y,z,ry,fn,rx=0,rz=0){
  let save=stack;stack=save.clone().multiply(mat(x,y,z,ry,rx,rz)); fn();stack=save
 }
 function movable(fn){
  let save=stack, old=parent; stack=new T.Matrix4();parent=new T.Group();old.add(parent);
  fn();const out=parent;parent=old;stack=save;return out
 }
 const box=(x,y,z,w,h,d,col=white,k='paint',r=0,ry=0,rx=0,rz=0)=>
  add(r?new RoundedBoxGeometry(w,h,d,(r>.035?2:1),r):new T.BoxGeometry(w,h,d),k,col,mat(x,y,z,ry,rx,rz));
 const cyl=(x,y,z,r,h,col,k='paint',top=r,rx=0,rz=0,n=18)=>
  add(new T.CylinderGeometry(top,r,h,n),k,col,mat(x,y,z,0,rx,rz));
 function rod(x,y,z,a,b,c,r,col,k='paint',r2=r,n=8){
  let v=new V(a-x,b-y,c-z);
  let tr=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),v.clone().normalize())).setPosition((x+a)/2,(y+b)/2,(z+c)/2);
  add(new T.CylinderGeometry(r2,r,v.length(),n),k,col,tr)
 }
 const ball=(x,y,z,w,h,d,col,k='paint',ry=0,rx=0,rz=0)=>add(new T.SphereGeometry(1,16,10).scale(w,h,d),k,col,mat(x,y,z,ry,rx,rz));
 const plane=(x,y,z,w,h,col,k,rx=-half,ry=0)=>add(new T.PlaneGeometry(w,h),k,col,mat(x,y,z,ry,rx));
 const shadow=(x,z,w,d,y=.007)=>plane(x,y,z,w,d,white,'shadow');
 const halo=(x,y,z,w,h,rx=0,ry=0)=>plane(x,y,z,w,h,white,'halo',rx,ry);
 // Secondary light sources are fixed in number. Brightness is ramped without changing shader variants.
 function bulb(x,y,z,tint,dist){
  const l=new T.PointLight(tint,0,dist,2); l.position.set(x,y,z).applyMatrix4(stack); scene.add(l);return l
 }
 // Floor, floor-to-ceiling mullions and insulated roof around the glazed lantern.
 box(0,-.235,0,20,.38,14,0xb9b6ad,'stone');
 box(0,-.028,0,20,.056,14,0xd1a275,'floor');
 for(let i=0;i<4;i++){
  group(0,0,0,-i*half,()=>{
   let along=i%2?7:10, dist=i%2?10:7, step=i%2?7/3:2.5;
   box(0,.046,-dist,along*2+.115,.092,.142,charcoal,'frame');
   box(0,3.91,-dist,along*2+.125,.18,.153,charcoal,'frame');
   box(0,.087,-dist+.079,along*2,.012,.041,0x968678,'frame');
   for(let p=-along;p<along-.05;p+=step){
    let wd=p===-along?.126:.063;
    box(p,1.99,-dist,wd,4,.104,charcoal,'frame');
    if(i===0 && (Math.abs(p)<.1 || Math.abs(p+2.5)<.1))continue;
    box(p,1.98,-dist,wd+.035,3.82,.039,0x1b1a19,'frame');
    for(let y of [.24,3.69]){
     box(p,y,-dist+.05,wd+.009,.114,.02,metal,'frame');
     cyl(p,y,-dist+.064,.012,.012,0x928a7d,'frame',.012,half)
    }
   }
   // Folded zinc cap, inset rain trough and rectangular downpipes
   box(0,4.13,-dist-.12,along*2+.48,.278,.163,metal,'frame');
   box(0,4.22,-dist-.26,along*2+.53,.045,.176,0x3e3d3a,'frame');
   box(0,4.017,-dist-.295,along*2+.51,.071,.222,0x1d1d1e,'frame');
   box(0,4.064,-dist-.385,along*2+.72,.161,.043,0x2e302e,'frame');
   box(-along+.11,1.79,-dist-.284,.13,4.42,.13,metal,'frame');
   for(let y of [.2,2,3.75])box(-along+.11,y,-dist-.212,.158,.042,.31,0x575451,'frame');
   if(i!==0)box(0,-.342,-dist-.22,along*2,.05,.22,0x363433,'stone');
  })
 }
 for(let q of [-1,1]){
  box(0,4.088,q*5.265,20.32,.22,3.53,0xb58153,'floor');
  box(q*7.54,4.088,0,5.08,.22,7.01,0xb58153,'floor');
  box(q*5,4,0,.099,.15,7,charcoal,'frame');
  box(0,4,q*3.5,10,.144,.12,charcoal,'frame');
  box(q*2.5,3.97,0,.081,.107,7,metal,'frame');
  box(0,3.97,q*7/6,10,.101,.069,metal,'frame');
  // Solid mineral upper deck
  box(0,4.195,q*5.265,20.32,.035,3.53,0x605e59,'stone');
  box(q*7.54,4.195,0,5.08,.035,7.01,0x605e59,'stone');
 }
 box(0,3.97,0,.091,.125,7,metal,'frame');
 for(let j of [-1,1]){
  for(let x=-8.8;x<=9;x+=2.2){
   cyl(x,3.966,j*5.56,.108,.026,charcoal,'frame');
   cyl(x,3.95,j*5.56,.079,.012,white,'light');
   halo(x,3.945,j*5.56,.63,.63,half)
  }
  for(let z of [-2.6,0,2.6]){
   cyl(j*8.24,3.966,z,.108,.026,charcoal,'frame');
   cyl(j*8.24,3.95,z,.079,.012,white,'light')
  }
 }
 for(let y of [1,3])box(-3.75,y,-7,2.55,.052,.118,metal,'frame');
 for(let y of [.019,3.82])box(2.5,y,-6.904,5.1,.034,.131,0x625b55,'frame');
 // Raised weather seams on the insulated portion and a louvered flue cap.
 for(let i=-21;i<=21;i++){
  let x=i*.468;
  if(Math.abs(x)>5.05)box(x,4.223,0,.02,.052,14.412,0x4a4844,'frame');
  else for(let sign of [-1,1])box(x,4.223,5.377*sign,.02,.052,3.63,0x4a4844,'frame')
 }
 box(-6.327,4.274,-3.946,1.008,.149,.91,0x433f3e,'frame');
 cyl(-6.327,4.51,-3.946,.221,.58,metal,'frame');
 for(let i=0;i<4;i++)cyl(-6.327,4.743+i*.057,-3.946,.292,.03,0x57524c,'frame',.27);
 cyl(-6.327,4.951,-3.946,.349,.073,metal,'frame',.32);
 const sliding=(base,mid,height,handleY)=>{
  const panel=movable(()=>{
   for(const side of [-1,1]){
    box(side*1.211,mid,-6.915,.072,height,.061,metal,'frame');
    box(0,mid+.5*side*(height-.074),-6.915,2.48,.074,.058,metal,'frame');
    let hz=-6.915+side*.095, h=height>3?.59:.26;
    cyl(-1.21,handleY,hz,.017,h,brass,'trim');
    for(let q of [-1,1])cyl(-1.21,handleY+q*(h*.5-.025),-6.915+side*.06,.013,.074,brass,'trim',.013,half)
   }
  });
  moving.push(()=>panel.position.x=base+(height>3?s.door:s.window)*2.5)
 };
 sliding(1.25,1.95,3.8,1.16);sliding(-3.75,2,2,1.54);
 action(1.25,1.18,-6.88,'Slide door','door');action(-3.75,1.51,-6.88,'Slide window','window');
 // Drained cedar deck. Porch only covers the lounge at the east end.
 box(0,-.116,-8.52,20,.186,3.04,0xbb9067,'deck');
 box(0,-.26,-8.52,19.89,.171,2.82,0x57534d,'stone');
 for(let j=0;j<2;j++)box(0,-.176-j*.115,-10.2-j*.27,20,.096,.303,0xa27a54,'deck');
 box(0,-.013,-7.19,20,.014,.104,0x343330,'frame');
 for(let j=-10;j<10;j+=.132)box(j,-.004,-7.19,.015,.007,.102,0x88827d,'frame');
 box(7.5,3.937,-8.55,5.28,.194,3.33,0xbb895c,'floor');
 box(7.5,4.021,-8.55,5.36,.122,3.41,metal,'frame');
 for(let x of [5.04,9.96])box(x,1.95,-10,.119,3.94,.119,charcoal,'frame');

 // Hand-sewn linen curtains with wave-fold pleating and a weighted bottom hem.
 const drapeMat=pbr({map:tex.cloth,roughness:1,side:T.DoubleSide,color:0xd3bda1,vertexColors:false});
 box(0,3.893,-6.635,19.861,.084,.114,0x443933,'frame');
 for(let x of [-9.69,9.69,-2.42,2.42]){
  let curtain=new T.PlaneGeometry(1,3.78,72,12);
  let p=curtain.attributes.position,uv=curtain.attributes.uv;
  const base=p.array.slice();for(let i=0;i<p.count;i++)uv.setXY(i,uv.getX(i)*4,uv.getY(i)*6);
  let mesh=new T.Mesh(curtain,drapeMat);
  scene.add(mesh);mesh.position.set(x,1.97,-6.61);mesh.frustumCulled=false;
  moving.push(t=>{
   let width=(Math.abs(x)>5?.74:.393)+s.curtain*(Math.abs(x)>5?5.041:2.061);
   let breeze=(s.door*.6+s.window*.4)*Math.min(1,Math.abs(s.wz)+.25)*s.curtainWind;
   for(let i=0;i<p.count;i++){
    let u=base[i*3]+.5,y=base[i*3+1],v=.5-y/3.78;
    let wave=9*u*2*PI+.25*Math.sin(3*v+u*16+t);
    let drift=v**2*(Math.sin(t*2.61+u+x)*.28+.48)*breeze;
    p.setXYZ(i,-Math.sign(x)*(u*width*(1+.029*v)+.024*v*Math.sin(wave)),y+drift*drift*.22,
     .105*Math.sin(wave)+.03*Math.cos(7*u+v*4+t)+drift)
   }
   p.needsUpdate=true;curtain.computeVertexNormals()
  })
 }
 action(2.31,1.36,-6.54,'Adjust curtains','curtain');

 // Masonry hearth and kiln-dried timber. Firelight comes from the open face of the firebox.
 const fireShade=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{stamp:{value:0},strength:{value:0}},
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
    varying vec2 v;
    uniform float stamp, strength;
    float hash(vec2 p){
     vec3 a=fract(p.xyx*vec3(.103,.109,.097));a+=dot(a,a.yzx+31.32);return fract((a.x+a.y)*a.z);
    }
    float val(vec2 p){
     vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
              mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float flame(vec2 p){
     return val(p)*.61+val(p*2.25+2.1)*.28+val(p*4.43)*.11;
    }
    void main(){
     float t=stamp;
     float y=v.y, x=v.x;
     vec2 u=vec2(x*14.5,2.16*y-1.85*t);
     float domain=flame(vec2(5.*x+t*.5,2.96*y-t*1.25));
     u.x+=y*(domain-.5)*4.1+.19*sin(13.*x-3.*y+t*4.3);
     float f=flame(u+vec2(domain*1.38,.6*domain));
     float g=flame(u*vec2(1.88,2.)+vec2(5.,-.8*t));
     float heat=f*.64+g*.19+.19*domain+.11-y*.51-.254*pow(abs(2.*x-1.),3.);
     float a=smoothstep(.344,.573,heat)*smoothstep(.0,.11,y)*(1.-smoothstep(.76,1.,y));
     a*=1.-smoothstep(.76,1.,abs(x*2.-1.));
     vec3 c=mix(vec3(1.,.043,.001),vec3(1.,.266,.014),smoothstep(.32,.573,heat));
     c=mix(c,vec3(1.,.71,.31),smoothstep(.574,.777,heat));
     gl_FragColor=vec4(c*strength*2.031,a);
    }`
 });
 const flamePos=new V(-6.3,0,-3.9),fireAngle=.54;
 let warmth;
 group(flamePos.x,0,flamePos.z,fireAngle,()=>{
  shadow(-.32,.1,4.79,2.58);
  box(-.315,1.99,-.144,3.21,3.99,.82,0x282320,'stone');
  box(-.285,.171,.27,3.76,.289,1.19,0x4a4641,'stone',.027);
  box(-.28,.355,.207,3.79,.113,1.403,0x928374,'stone',.011);
  // Split-face limestone blocks, interrupted bed joints around the opening
  let tones=[0xb3a494,0xc4b8a6,0xa69988,0xb6a48b,0x8b837c,0x9f8f80,0xcabfb0];
  for(let j=0;j<17;j++){
   let h=.212,y=.412+j*h;
   for(let a=j<5?[-1.188,1.06]:[-1.917],end=j<5?[-1.05,1.313]:[1.313],k=0;k<a.length;k++){
    let x=a[k];
    while(x<end[k]-.01){
     let w=Math.min(.29+rand()*.61,end[k]-x);if(end[k]-x-w<.16)w=end[k]-x;
     let d=.145+rand()*.044;
     box(x+w*.5,y+h*.5,.271+d*.5,w-.008,h-.011,d,tones[Math.floor(rand()*tones.length)],'stone',.008);
     x+=w
    }
   }
   // return walls
   for(let q of [-1,1]){
    let x=q===-1?-1.94:1.33;
    box(x,y+h*.5,-.037,.129+rand()*.019,h-.007,1.01,tones[Math.floor(rand()*tones.length)],'stone',.006)
   }
  }
  box(-.27,1.519,.454,3.6,.123,.592,0x8d613e,'oak',.014);
  box(-.26,1.444,.49,3.53,.027,.4,0x3b2c21,'frame');
  box(0,.92,.31,2.08,1.004,.11,0x100e0d);
  box(0,.46,.58,2.08,.102,.604,0x191615,'frame');
  box(0,1.404,.484,2.08,.1,.339,charcoal,'frame');
  for(let x of [-1.007,1.007])box(x,.932,.521,.066,.915,.391,charcoal,'frame');
  for(let i=0;i<22;i++)box(-.955+i*.091,.915,.368,.076,.96,.017,0x281b16,'frame');
  for(let i=0;i<8;i++)box(-.86+i*.246,.546,.649,.028,.065,.393,charcoal,'frame');
  for(let i=0;i<126;i++){
   let tone=rand()<.64?0x471003:0xac3109;
   add(new T.DodecahedronGeometry(.023+rand()*.031,0).scale(1,.73,.8),'ember',tone,mat(rand()*1.731-.864,.567+rand()*.056,.46+rand()*.301,rand()*5,rand()*5))
  }
  for(let q=-.8;q<.89;q+=.17){
   box(q,.665,.824,.019,.201,.014,0x281e17,'frame',0,0,.163);
  }
  box(0,.715,.839,1.88,.027,.033,0x291f1a,'frame');
  box(0,.574,.81,1.916,.073,.04,0x1a1513,'frame');
  for(let j=0;j<5;j++){
   rod(-.8+j*.152,.6+rand()*.044,.56+rand()*.14,.9-j*.11,.68+j*.027,.55+rand()*.192,.075,0x332219,'stone',.055)
  }
  box(-1.573,.93,.37,.642,1.03,.16,0x1a1917,'frame');
  for(let y=0;y<6;y++)for(let x=0;x<4;x++){
   if(y===5&&rand()<.5)continue;
   const px=-1.8+x*.149+(y%2)*.039,py=.499+y*.139+rand()*.021,pz=.548+rand()*.07,r=.064+rand()*.014;
   cyl(px,py,pz,r,.364,0x4b3d2f,'stone',r,half,0,9);
   cyl(px,py,pz+.182,r*.86,.006,rand()>.5?0xf4c58b:0xbe9062,'oak',r*.85,half,0,9);
   cyl(px,py,pz+.186,r*.43,.005,0xad7753,'oak',r*.47,half,0,9)
  }
  for(let j=0;j<2;j++){
   let mesh=new T.Mesh(new T.PlaneGeometry(1.91-j*.12,.841-j*.177),fireShade);
   mesh.applyMatrix4(stack.clone().multiply(mat(0,.961-.062*j,.519+j*.22,j?PI:0)));scene.add(mesh)
  }
  warmth=bulb(0,.94,.999,0xff893b,6.9);
  // Slate mantle, brass candlesticks and circular sculptural vase.
  for(let x of [-1.53,-1.33,-1.116]){
   let h=.1+rand()*.23;
   cyl(x,1.59+h*.5,.531,.04,h,brass,'trim',.027);
   cyl(x,1.59+h+.076,.53,.048,.152,ecru,'porcelain')
  }
  add(new T.TorusGeometry(.177,.039,12,32),'porcelain',0x665b52,mat(1,1.8,.56));
  box(1,1.609,.56,.32,.062,.148,0x50463c,'porcelain',.023)
 });
 collider(-6.4,-3.68,3.39,2.198);
 action(warmth.position.x,1,warmth.position.z,'Fireplace','fire');
 moving.push(t=>{
  let f=s.fire*(s.insideLevel>.5?0:1), wave=.94+.08*Math.sin(12*t)+.059*Math.sin(22*t+.4)+.075*Math.sin(4.31*t);
  fireShade.uniforms.stamp.value=t;fireShade.uniforms.strength.value=f;
  m.ember.color.setScalar(.066+2.76*f*wave);warmth.intensity=f*wave*10.1
 });
 function pottery(x,y,z,col,size=1){
  let profile=[[.03,0],[.095,0],[.12,.045],[.134,.12],[.129,.177],[.08,.211],[.048,.27],[.042,.334],[.037,.349],[.031,.349],[.029,.293]];
  add(new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a*size,b*size)),20),'porcelain',col,mat(x,y,z))
 }
 function pillow(x,y,z,col,ry=0,rz=0,wide=.62){
  group(x,y,z,ry,()=>{
   box(0,0,0,wide,.57,.243,col,'fabric',.117);
   box(0,0,0,wide+.02,.582,.038,col,'fabric',.018)
  },-.24,rz)
 }
 function armchair(x,z,angle,soft=0xe2d5be){
  group(x,0,z,angle,()=>{
   shadow(0,0,1.67,1.69,.037);
   for(let q of [-1,1]){
    rod(q*.454,.056,-.46,q*.454,.63,.377,.033,walnut,'oak');
    rod(q*.454,.028,.458,q*.454,.91,-.48,.038,walnut,'oak');
    box(q*.454,.624,0,.113,.066,.854,hazel,'oak',.024,0,-.053)
   }
   box(0,.281,0,.897,.104,.92,walnut,'oak',.033);
   box(0,.404,.062,.838,.193,.813,soft,'fabric',.073,0,-.05);
   box(0,.637,-.367,.883,.693,.213,soft,'fabric',.093,0,-.188);
   box(0,.577,-.157,.616,.231,.203,0xb77746,'fabric',.091)
  })
 }
 // Living room arrangement
 box(-1.82,.011,.039,6.48,.022,4.88,white,'rug');
 for(let j=0;j<218;j++){
  let x=-4.99+j*.0291;
  for(let q of [-1,1])box(x,.023,.039+q*2.46,.009,.005,.14+rand()*.06,0xaf9d86,'fabric',0,rand()*.111)
 }
 group(-1.8,0,.972,PI,()=>{
  shadow(.03,.13,5.45,2.46,.028);
  shadow(-1.24,.044,2.683,1.706,.028);shadow(1.28,.044,2.657,1.721,.028);
  shadow(-1.617,.492,1.74,3.16,.028);
  box(0,.144,-.015,4.1,.2,1.006,walnut,'oak',.026);
  box(0,.272,-.027,4.39,.211,1.116,0xb69877,'fabric',.063);
  box(-1.607,.207,.78,1.159,.306,1.066,0xb5997b,'fabric',.051);
  box(0,.529,-.531,4.35,.623,.228,0xccad8a,'fabric',.087);
  for(let i=0;i<4;i++){
   let x=-1.467+i*.98;
   box(x,.399,i===0?.515:.082,.979,.194,i===0?1.75:.916,0xe4ccb0,'fabric',.081);
   box(x,.742,-.287,.975,.641,.27,0xead1b2,'fabric',.124,0,-.152)
  }
  for(let i of [-1,1])box(i*2.061,.505,-.014,.297,.492,1.128,0xd7bfa2,'fabric',.092);
  pillow(1.629,.739,-.04,0x996243,-.274,-.18);
  pillow(1.157,.679,.131,0x4b5d54,-.09,.224,.55);
  pillow(-1.573,.77,.007,0xa86237,.26,.14);
  pillow(-1.113,.708,.139,0xffede1,.13,-.203,.51);
  // Folded throw draped from the chaise.
  box(-1.474,.513,.976,.937,.052,.863,0x6a7168,'fabric',.021);
  box(-1.474,.334,1.404,.947,.387,.039,0x6a7168,'fabric',.014);
  for(let j=0;j<57;j++)box(-1.924+j*.016,.136,1.41,.007,.089+rand()*.058,.009,0x898974,'fabric')
 });
 collider(-1.8,1,4.27,1.088);collider(-.236,.35,1.056,1.511);
 action(-1.794,.67,.787,'Sit on sofa','couch');
 armchair(-4.551,-.803,1.912);collider(-4.55,-.803,.944,.98);
 armchair(2.637,.558,-1.98,0xbe895d);collider(2.637,.558,.959,.98);
 // Low double-plinth coffee table in walnut and cream travertine
 shadow(-1.872,-1.266,2.931,1.64,.033);
 shadow(-2.409,-1.277,1.308,1.281,.034);shadow(-1.391,-1.241,1.309,1.251,.034);
 box(-1.897,.183,-1.251,1.75,.318,.733,walnut,'oak',.021);
 box(-1.89,.346,-1.25,2.34,.103,1.073,0xbb774c,'oak',.039);
 box(-2.525,.407,-1.25,.733,.043,1.02,0xe9dece,'stone',.017);
 collider(-1.89,-1.25,2.267,1.002);
 function book(x,y,z,width,depth,tint,ry=0){
  group(x,y,z,ry,()=>{
   box(0,.029,0,width,.059,depth,tint);
   box(.012,.029,.003,width-.019,.046,depth,0xe0c8a4)
  })
 }
 book(-2.469,.429,-1.119,.292,.378,0x203635,-.126);book(-2.487,.488,-1.115,.271,.349,0xa6432c,.114);
 shadow(-2.46,-1.121,.631,.719,.431);shadow(-2.69,-1.489,.396,.398,.431);
 shadow(-1.288,-1.071,.437,.447,.399);
 const jacket=canvas(256,320,(c,w,h)=>{
  c.fillStyle='#8b3925';c.fillRect(0,0,w,h);
  c.strokeStyle='#ce9967';c.lineWidth=2;c.strokeRect(14,14,w-28,h-28);
  c.textAlign='center';c.font='26px Georgia,serif';c.fillStyle='#e6bf83';c.fillText('HIGH COUNTRY',w*.5,67);
  c.font='13px Georgia,serif';c.fillText('COLORADO  /  VOL. 03',w*.5,89);
  c.beginPath();c.arc(170,151,29,0,2*PI);c.fill();
  c.beginPath();c.moveTo(25,207);c.lineTo(81,136);c.lineTo(133,195);c.lineTo(156,169);c.lineTo(227,207);c.stroke();
  c.font='11px Georgia,serif';c.fillText('FIELD NOTES',w*.5,254);
  c.globalAlpha=.24;c.globalCompositeOperation='multiply';c.drawImage(tex.cloth.image,0,0,w,h)
 },false);
 m.jacket=pbr({map:jacket,roughness:.52});plane(-2.487,.5476,-1.115,.267,.347,white,'jacket',-half,.114);
 pottery(-2.69,.43,-1.489,0x4f615a,.826);
 cyl(-1.289,.403,-1.069,.13,.012,0x72452b,'oak');
 cyl(-1.289,.413,-1.069,.105,.006,brass,'trim');
 // A small cluster of objects can move between available surfaces.
 const seats=[[-1.29,.417,-1.07],[-1.78,.398,-1.426],[5.78,.616,-4.27],[-6.087,.98,2.698],[7.61,.582,4.85]];
 let held=null;
 function carry(obj,name,start){
  let spot=start;
  const a=action(...seats[start],'Pick up '+name,'pickup',()=>{
   if(held&&held!==a)return;
   if(!held){
    held=a;a.label='Place '+name;
   }else{
    let pt=new V(0,-.34,-.896).applyQuaternion(camera.quaternion).add(camera.position);
    let score=Infinity;
    for(let j=0;j<seats.length;j++){
     if(actors.some(k=>k.a!==a&&k.spot()===j))continue;
     let dist=pt.distanceTo(new V(...seats[j]));if(dist<score){spot=j;score=dist}
    }
    a.label='Pick up '+name;held=null
   }
  });
  actors.push({a,spot:()=>spot});
  moving.push(()=>{
   if(held===a){
    obj.position.set(.262,-.258,-.601).applyQuaternion(camera.quaternion).add(camera.position);
    obj.rotation.y=camera.rotation.y
   }else obj.position.set(...seats[spot]);
   a.x=obj.position.x;a.y=obj.position.y+.09;a.z=obj.position.z
  })
 }
 const cup=movable(()=>{
  cyl(0,.077,0,.074,.151,0xe9d4b6,'porcelain',.094);
  cyl(0,.154,0,.085,.003,0x37221a,'porcelain');
  add(new T.TorusGeometry(.057,.012,8,19),'porcelain',0xefd4b6,mat(.092,.086,0));
  add(new T.TorusGeometry(.09,.005,8,24),'porcelain',0xffedcb,mat(0,.156,0,0,half))
 });
 const vaporMat=new T.PointsMaterial({size:.096,transparent:true,map:tex.glow,color:0xe1e9f5,opacity:.243,depthWrite:false,blending:T.AdditiveBlending});
 const vaporGeo=new T.BufferGeometry(),vapPos=new T.BufferAttribute(new Float32Array(24*3),3);
 vaporGeo.setAttribute('position',vapPos);cup.add(new T.Points(vaporGeo,vaporMat));
 moving.push(t=>{
  for(let i=0;i<vapPos.count;i++){
   let f=(t*.38+i/vapPos.count)%1;
   vapPos.setXYZ(i,.027*Math.cos(i)+.075*f*Math.cos(t*2-f*8),.172+.391*f,Math.sin(i*1.83)*.03+Math.sin(t*2+f*5)*.05*f)
  }
  vapPos.needsUpdate=true
 });
 carry(cup,'coffee',0);
 carry(movable(()=>pottery(0,0,0,0x9d5c3b,.76)),'vase',1);
 // Broad, double-curved leaves with fluted ribs and individual petioles.
 function plant(x,z,size=1,y=0,c=0x998170,type=0){
  const pot=.484*size;
  shadow(x,z,1.06*size,.91*size,y+.007);
  cyl(x,y+pot*.5,z,.212*size,pot,c,'stone',.269*size,0,0,28);
  cyl(x,y+pot*.962,z,.271*size,pot*.086,c,'stone',.272*size,0,0,32);
  cyl(x,y+pot,z,.242*size,.013,0x2c251f,'stone');
  let foliage=movable(()=>{
   for(let j=0;j<23;j++){
    let a=j*2.39996+rand()*.32, r=(.069+.319*rand())*size,
     h=size*(.171+1.17*(1-j/27))*(1.086-rand()*.326), len=size*(.463+rand()*.265),
     width=len*(type?.181:.262),slant=(.218+j*.054+rand()*.366);
    let bx=(rand()-.5)*size*.149, bz=(rand()-.5)*size*.128;
    let tone=[0x38512b,0x516e34,0x527844,0x65844a,0x2c542f,0x3a6131][j%6];
    group(bx,0,bz,a,()=>{
     rod(0,-.025,0,r*.45,h*.67,0,.012*size,0x4b552c,'green',.008*size,5);
     rod(r*.45,h*.67,0,r,h,0,.008*size,0x607c3d,'green',.005*size,5);
     let g=new T.PlaneGeometry(1,1,7,4),p=g.attributes.position;
     for(let i=0;i<p.count;i++){
      let u=p.getX(i)+.5,v=p.getY(i)*2;
      let off=width*(Math.sin(PI*u)**.68)*v;
      p.setXYZ(i,r+len*(Math.sin(slant)*u+u*u*.255),h+len*(Math.cos(slant)*u-u*u*.54)-Math.abs(off)*.25+.014*size*Math.cos(u*17+j)*v,off+len*u*u*.173)
     }
     g.computeVertexNormals();add(g,'green',tone,mat(0,0,0));
     rod(r,h,0,r+len*Math.sin(slant)*.31,h+len*(Math.cos(slant)*.31-.05),.015*len,.006*size,0x8b9f52,'green',.001*size,4)
    })
   }
  });
  foliage.position.set(x,y+pot,z);
  moving.push(t=>{
   const amp=(s.door+s.window)*(.015+Math.abs(s.wx)*.038);
   foliage.rotation.z=amp*(.65+Math.sin(x+t*2.3));
   foliage.rotation.x=amp*(.5+Math.sin(z+t*1.8))
  })
 }
 plant(-8.553,-5.893,1.422);plant(-4.614,-5.191,1.079,0,0x9a644d);
 plant(6.423,-5.734,1.26,0,0xc8b5a1,1);
 plant(3.611,1.904,.842);plant(8.522,5.342,1.271,0,0x656461,1);
 plant(-8.541,.088,.833,0,0xd6cbba);plant(-3.62,5.33,.733);
 function lantern(x,z,y=1.641){
  shadow(x,z,.851,.811);
  cyl(x,.027,z,.206,.052,bronze,'trim');
  cyl(x,y*.5,z,.022,y,brass,'trim');
  cyl(x,y-.192,z,.036,.232,bronze,'trim');
  cyl(x,y,z,.31,.373,0xfdddb4,'light',.255,0,0,40);
  for(let i of [-1,1])cyl(x,y+.184*i,z,.281-.026*i,.013,brass,'trim',.281-.026*i,0,0,40);
  halo(x,y,z,1.471,1.351);halo(x,y,z,1.437,1.351,0,half);
  action(x,1.36,z,'Interior lights','lights')
 }
 lantern(-4.875,.368);
 lantern(5.39,-5.593,1.718);
 lantern(3.697,5.174,1.646);
 lantern(-8.729,-1.79,1.69);
 const reading=bulb(-4.71,1.551,.346,0xffb16c,8.39),centerLight=bulb(3.79,2.73,-3.072,0xffc98e,12.18);
 // Upholstered lookout bench, paperbacks, side table and barometer
 shadow(4.047,-6.116,2.531,1.108);
 box(4.085,.202,-6.196,1.971,.354,.622,walnut,'oak',.025);
 box(4.085,.414,-6.196,2.071,.188,.697,0xc6aa88,'fabric',.068);
 pillow(4.781,.689,-6.341,0x777f68,-.111,-.641,.456);
 collider(4.077,-6.174,2.01,.626);action(4.021,.737,-6.146,'Sit by window','bench');
 cyl(5.76,.291,-4.489,.14,.535,0x815643,'oak',.26);
 cyl(5.76,.579,-4.489,.343,.065,0xd1b89c,'stone',.343,0,0,32);
 shadow(5.76,-4.489,.689,.67);
 book(5.674,.615,-4.521,.262,.311,0x506b68,.293);
 // Weather station lives on the low console near the deck.
 box(4.313,.434,-3.847,1.771,.771,.472,0x774524,'oak',.026);
 for(let i=0;i<28;i++)box(3.477+.0612*i,.439,-3.598,.038,.67,.037,0xb17548,'oak');
 shadow(4.289,-3.861,2.469,1.053);
 box(4.313,.847,-3.847,1.892,.061,.551,0xccbfae,'stone',.008);
 const station=canvas(512,256,()=>{},false);
 m.screen=unlit({map:station});
 group(4.067,1.077,-3.851,-.23,()=>{
  box(0,0,0,.696,.369,.086,charcoal,'porcelain',.032);
  plane(0,0,.045,.649,.322,white,'screen',0)
 },-.151);
 let stamp=-1;
 moving.push(t=>{
  if(t-stamp<.78)return;
  stamp=t;
  let c=station.image.getContext('2d');
  c.fillStyle='#112325'; c.fillRect(0,0,512,256);
  c.fillStyle='#9db6b1';c.font='600 19px monospace';
  c.fillText('MESA  /  WEATHER',22,36);c.fillText(s.clock||'19:30',421,36);
  c.fillStyle='#f0e8cb'; c.font='86px monospace';c.fillText(Math.round(s.temp)+'°C',19,139);
  c.font='24px monospace';c.fillStyle='#abc9bd';
  c.fillText('WIND '+Math.round(s.wind*110)+' km/h',292,91);
  c.fillText('RAIN '+Math.round(s.rain*90)+' mm/h',292,132);
  for(let i=0;i<57;i++){
   let v=9+(Math.sin(i*.35+t*.091)+1.13)*15*s.rain+Math.abs(Math.sin(i*2.34))*20*s.wind;
   c.fillStyle=i===56?'#f8b262':'#77b2b9';c.fillRect(22+i*8.29,226-v,5,v)
  }
  station.needsUpdate=true
 });
 pottery(4.824,.879,-3.849,0xa36444,.846);
 collider(4.316,-3.849,1.806,.489);action(4.02,1.079,-3.777,'Weather station','station');
 // Stereo, bookshelf and clock on the sleeping area partition.
 group(.04,0,4.544,PI,()=>{
  shadow(0,0,5.021,1.002);box(0,1.183,-.208,4.284,2.324,.093,0x563924,'oak');
  for(let x of [-2.112,-1.082,1.082,2.112]){
   box(x,1.21,.003,.05,2.392,.502,0x9a5e38,'oak')
  }
  for(let y of [.114,.523,.894,2.384])box(0,y,0,4.273,.056,.531,0x9e6136,'oak');
  for(let q of [-1,1]){
   for(let y of [1.281,1.737,2.081]){
    box(q*1.592,y,0,1.041,.041,.528,0x9b6743,'oak')
   }
   for(let y of [.145,.556,.932,1.309,1.765,2.112]){
    if(rand()<.291){
     pottery(q*1.589,y,.034,0xdaba97,.642);
     continue
    }
    let x=-.441;
    while(x<.32){
     let wd=.037+rand()*.049,h=.161+rand()*.082;
     let tint=[0x635242,0x725449,0x436265,0x715646,0xaa684c,0xbea787,0x7e8274,0x36322e,0xdfc6ab][Math.floor(rand()*9)];
     box(q*1.589+x+wd*.5,y+h*.5,.057,wd-.003,h,.253,tint);
     if(rand()<.74)box(q*1.589+x+wd*.5,y+h*.79,.185,wd*.72,.016,.004,0xd8b68a);
     x+=wd
    }
   }
   box(q*.734,.457,.043,.428,.706,.446,0x925b35,'oak',.015);
   box(q*.734,.457,.27,.397,.673,.015,0x2a2929);
   for(let [y,r] of [[.343,.156],[.651,.071]]){
    cyl(q*.734,y,.287,r,.018,0x5e5549,'trim',r,half,0,24);
    cyl(q*.734,y,.307,r*.89,.034,0x121516,'frame',r*.93,half,0,24);
    cyl(q*.734,y,.327,r*.372,.024,0x86755f,'trim',r*.372,half)
   }
  }
  box(0,.327,.061,.876,.229,.506,0x595650,'frame',.018);
  box(0,.327,.319,.842,.181,.013,0xb5ae9f,'trim');
  for(let x of [-.343,-.242,.302])cyl(x,.326,.342,x>.2?.064:.037,.042,metal,'trim',x>.2?.064:.037,half);
  box(.027,.339,.328,.291,.069,.013,0x283132);plane(.013,.349,.336,.238,.009,0x9fe8f7,'light',0);
  box(0,.984,0,.837,.113,.435,0xb07f5b,'oak',.011);
  cyl(-.107,1.052,0,.194,.026,0x17181a,'frame',.194,0,0,40);
  cyl(-.107,1.067,0,.069,.01,brass);
  rod(.263,1.108,-.103,.029,1.078,.041,.009,brass,'trim');
  // Linen mount and an original multicolour woodblock print
  box(0,1.739,-.119,.958,1.136,.053,0x2a2522,'frame');
  box(0,1.739,-.087,.911,1.094,.017,0xf5e5cc);
  plane(0,1.739,-.076,.723,.882,white,'art',0);
  cyl(1.386,2.721,-.028,.322,.098,bronze,'trim',.322,half,0,44);
  cyl(1.386,2.721,.028,.297,.021,0xedd9bf,'porcelain',.297,half,0,48);
  for(let j=0;j<12;j++){
   let a=j*PI/6;
   box(1.386+.257*Math.sin(a),2.721+.257*Math.cos(a),.046,.013,.036,.009,metal,'frame',0,0,0,-a)
  }
  let center=new V(1.386,2.721,.053).applyMatrix4(stack);
  for(let i=0;i<3;i++){
   const hand=movable(()=>box(0,i===0?.075:.11,0,i===2?.005:.012,i===0?.151:.218,.008,i===2?0x96391a:metal,'frame'));
   hand.position.copy(center);hand.position.z-=.008*i;hand.rotation.y=PI;
   moving.push((_t)=>hand.rotation.z=-2*PI*(i===0?s.time/12:i===1?s.time:(_t/60)%1))
  }
 });
 collider(.039,4.544,4.31,.566);action(.046,.89,4.188,'Stereo','stereo');
 // Guest suite
 group(6.117,0,4.183,PI,()=>{
  shadow(0,.012,3.792,3.923,.039);box(0,.021,.036,3.679,.032,3.231,white,'rug');
  box(0,1.116,-1.323,3.972,2.23,.146,0x684529,'oak');
  for(let i=0;i<61;i++)box(-1.951+i*.065,1.114,-1.204,.036,2.231,.066,0xba8451,'oak');
  box(0,.668,-1.129,2.459,1.023,.177,0xa49688,'fabric',.074);
  box(0,.191,.049,2.326,.304,2.311,walnut,'oak',.032);
  box(0,.418,.062,2.185,.287,2.261,0xe8dbc9,'fabric',.097);
  box(0,.577,.402,2.387,.258,1.781,0xf6eee4,'fabric',.126);
  for(let q of [1,-1]){
   box(q*.527,.769,-.81,.987,.364,.51,white,'fabric',.175,0,-.237);
   pillow(q*.445,.853,-.551,0xbaa386,q*.166,.046,.671);
   box(q*1.529,.292,-.688,.599,.503,.605,0x936441,'oak',.024);
   box(q*1.529,.553,-.688,.633,.047,.638,0xdeccbb,'stone');
   box(q*1.529,.379,-.375,.14,.024,.031,brass,'trim')
  }
  box(.097,.731,.841,2.421,.096,.681,0x555f55,'fabric',.039);
  box(1.286,.549,.846,.057,.414,.681,0x555f55,'fabric',.026);
  pottery(-1.522,.578,-.73,0xe4bea2,.879);
  book(1.533,.578,-.732,.239,.289,0x968071,-.21);
  box(0,1.731,-1.137,.774,.928,.077,charcoal,'frame');
  plane(0,1.731,-1.096,.719,.874,white,'art',0)
 });
 collider(6.113,4.189,2.299,2.276);collider(6.113,5.213,3.866,.649);
 action(6.112,.713,3.307,'Lie down','bed');
 // Kitchen, hand-finished cabinetry, countertop, glazed bowls and fittings.
 group(-7.179,0,5.587,PI,()=>{
  shadow(0,-.015,4.971,1.543);box(0,1.031,-.33,4.19,2.054,.137,0x8f7a62,'stone');
  box(.369,.459,.078,3.501,.893,.649,walnut,'oak');
  for(let i=0;i<6;i++){
   let x=-1.059+.57*i;
   box(x,.484,.411,.561,.793,.042,0xbc8658,'oak',.006);
   box(x,.779,.449,.219,.017,.039,brass,'trim');
   box(x,1.911,.014,.562,.677,.623,0x756658,'oak',.006)
  }
  box(.363,.933,.065,3.534,.079,.889,0xe6d4bb,'stone',.009);
  box(.36,1.565,.197,3.398,.019,.013,0xffe8bb,'light');
  box(-1.694,1.145,.06,.817,2.285,.899,0x343537,'frame',.029);
  for(let q of [-1,1]){
   box(-1.694+.191*q,1.494,.521,.381,1.493,.033,0x9a968d,'frame',.008);
   box(-1.694+.05*q,1.431,.551,.024,.633,.049,brass,'trim',.008)
  }
  box(-1.694,.383,.521,.764,.679,.033,0x9a968d,'frame',.008);
  box(-1.694,.621,.563,.598,.026,.053,brass,'trim',.007);
  box(.681,.982,.113,.798,.017,.533,0x8d8982,'frame',.007);
  box(.681,.996,.113,.754,.017,.498,0x272623,'frame',.008);
  cyl(.694,1.113,-.166,.026,.291,brass,'trim');
  rod(.694,1.257,-.164,.694,1.257,.084,.019,brass,'trim');
  cyl(.694,1.225,.089,.023,.079,brass,'trim');
  box(-.708,.978,.117,.792,.019,.568,0x201f1d,'porcelain');
  for(let x of [-.903,-.531])for(let z of [-.016,.259])add(new T.TorusGeometry(.119,.002,5,22),'frame',0xa29887,mat(x,.989,z,0,half));
  for(let j=0;j<4;j++){
   let x=1.38+j*.17,h=rand()*.14+.156;
   cyl(x,.977+h/2,.173,.068,h,0xddd5bf,'porcelain');cyl(x,.986+h,.173,.076,.024,walnut,'oak')
  }
 });
 collider(-7.121,5.531,4.134,.973);
 shadow(-7.144,2.686,5.022,1.837);
 box(-7.149,.472,2.621,3.953,.883,.893,0x824826,'oak',.011);
 box(-7.149,.929,2.6,4.061,.101,1.18,0xf4dfc3,'stone',.013);
 for(let j=0;j<73;j++)box(-9.07+j*.053,.486,2.163,.033,.81,.042,0xb68758,'oak');
 for(let x of [-8.241,-7.187,-6.133]){
  shadow(x,1.637,.672,.682);
  cyl(x,.722,1.637,.262,.071,0xbc885c,'oak',.253);
  cyl(x,.791,1.637,.24,.084,0xb69575,'fabric',.236);
  add(new T.TorusGeometry(.188,.016,6,21),'trim',brass,mat(x,.287,1.637,0,half));
  for(let a=0;a<3;a++){
   let dx=Math.cos(a*2*PI/3),dz=Math.sin(a*2*PI/3);
   rod(x+.246*dx,.023,1.637+.246*dz,x+.125*dx,.687,1.637+.125*dz,.018,metal,'frame')
  }
  cyl(x,3.247,2.67,.006,1.454,metal,'frame');
  cyl(x,2.51,2.67,.211,.278,0x484039,'frame',.084,0,0,28);
  cyl(x,2.371,2.67,.208,.009,0xffdd99,'light');
  halo(x,2.347,2.67,1.41,.917)
 }
 collider(-7.149,2.609,4.056,1.172);collider(-7.158,1.631,2.736,.492);
 cyl(-7.378,1.052,2.562,.107,.133,ecru,'porcelain',.261);
 for(let j=0;j<8;j++){
  let a=2*j*PI/7;
  ball(-7.378+.182*Math.sin(a),1.143+rand()*.037,2.562+.14*Math.cos(a),.073,.065,.068,j%2?0xbe6827:0x899039,'porcelain')
 }
 plant(-8.671,2.584,.366,.985,0x8c8d77,1);
 // Porch furniture on a shared buoyancy plane. It can drift as the water rises.
 const patio=movable(()=>{
  armchair(6.102,-8.654,2.618,0xb8b4a0);armchair(8.462,-8.627,-2.58,0xb8b4a0);
  cyl(7.298,.267,-8.528,.234,.476,0x95623c,'oak',.147);
  cyl(7.298,.527,-8.528,.49,.061,0xd6c39c,'stone',.49,0,0,26);
  pottery(7.338,.56,-8.511,0x676554,.738)
 });
 collider(6.102,-8.654,1,1);collider(8.462,-8.627,1,1);
 moving.push(t=>{
  let h=Math.max(0,s.level-.16);
  patio.position.y=h+.054*Math.min(h,1)*Math.sin(2.43*t);
  patio.position.x=(Math.min(h,1)*.57+Math.max(s.wind-.824,0)*2)*s.wx;
  patio.position.z=Math.min(h,1)*Math.min(0,s.wz)
 });
 // Cast bronze wind chimes in the sheltered lee of the eave.
 const chimes=movable(()=>{
  cyl(0,-.141,0,.006,.282,brass,'trim');
  cyl(0,-.289,0,.174,.024,bronze,'trim');
  for(let i=0;i<6;i++){
   let a=i*PI/3,x=.135*Math.cos(a),z=.135*Math.sin(a),len=.279+.034*i;
   cyl(x,-.356,z,.003,.167,bronze,'trim');
   cyl(x,-.431-len*.5,z,.021,len,brass,'trim',.021,0,0,12)
  }
  cyl(0,-.641,0,.003,.691,bronze,'trim');cyl(0,-.618,0,.063,.039,brass,'trim');
  box(0,-1.041,0,.091,.169,.01,bronze,'trim',.004)
 });
 chimes.position.set(5.29,3.883,-9.782);
 moving.push(t=>{
  chimes.rotation.z=-.347*s.wx*(.77+.42*Math.sin(3.31*t));
  chimes.rotation.x=.33*s.wz*(.81+.38*Math.sin(3.77*t));
  const fall=s.broken?Math.min(1,s.breakAge/.91):0
  chimes.position.y=3.883-3.73*fall*fall+.17*fall
  chimes.rotation.x+=fall*1.36
  chimes.rotation.y=fall>=1?.71:t*.27
 });
 // The storm sandbox dislodges a bough onto the deck.
 const bough=movable(()=>{
  const bark=0x60432b
  rod(-1.2,0,.07,-.33,.16,-.04,.059,bark,'oak',.046)
  rod(-.33,.16,-.04,1.17,.04,.16,.045,bark,'oak',.015)
  for(let i=0;i<12;i++){
   const x=-.94+.153*i,side=i%2?1:-1,tip=.26+Math.sin(i*6.14+1)*.16
   const y=.16-.095*Math.abs(x+.25)
   rod(x,y,.08,x+.32,.14+.12*Math.abs(Math.sin(i*4.5)),side*tip,.022,bark,'oak',.007)
   for(let j=0;j<8;j++){
    let z=side*(.04+j*tip/8),k=x+j*.04
    rod(k,y+.05,z,k+.14,.20+.13*Math.cos(i+j*3),z+.08*side,.017,j%3?0x41512a:0x637139,'green',.001,4)
   }
  }
 })
 moving.push(t=>{
  bough.visible=s.broken
  if(!s.broken)return
  const f=Math.min(1,s.breakAge/.87),drift=Math.min(1,Math.max(0,s.level-.1))
  bough.position.set(-4.95+f*1.3+drift*Math.sin(t*.61),Math.max(.02,s.level+.008)+4.43*(1-f*f),-11.1+f*2.83+drift*Math.sin(t*.72))
  bough.rotation.set(.24*(1-f),.84-.46*f,.56*(1-f))
 })
 // Bake a local bounce term for the recessed lights. Shared across the static meshes,
 // adjustable at run time without requiring additional shadow or point-light passes.
 const glowStrength={value:0},bounce=new T.Color(1,.49,.226);
 const lamps=[[-4.84,1.35,.29,1.13],[5.39,1.691,-5.593,.77],[3.697,1.65,5.174,.861],[-8.729,1.69,-1.79,.614],[-7.1,2.277,2.65,2.8],[0,3.181,4.36,2.34],[-7.63,3.499,5.4,1.507],[7.489,3.59,4.269,1.621],[.08,2.974,-5.628,1.326]];
 for(let material of Object.values(m)){
  if(!material.isMeshStandardMaterial)continue;
  material.onBeforeCompile=(shader)=>{
   shader.uniforms.lumens=glowStrength;
   shader.vertexShader='attribute vec3 indirect; varying vec3 bounce;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbounce=indirect;');
   shader.fragmentShader='uniform float lumens; varying vec3 bounce;\n'+shader.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * bounce * lumens;');
  }
 }
 // Rain-wet deck. A low resolution mask stores footfalls in wet wood or snow and
 // is also used to model temporary damp patches in front of open window tracks.
 const trail=canvas(1024,256,c=>{c.fillStyle='#000';c.fillRect(0,0,1024,256)},false);
 trail.colorSpace=T.NoColorSpace;trail.anisotropy=1;trail.generateMipmaps=false;trail.minFilter=T.LinearFilter;
 const coatings={footfalls:{value:trail},covering:{value:new T.Vector4()},weatherTime:{value:0},deckLight:{value:new T.Color()}};
 let stepX=0,stepZ=0,side=1,wetDoor=0,wetWindow=0,lastMark=-99,lastDecay=-99;
 function traces(dt,t){
  let c=trail.image.getContext('2d');
  let x=camera.position.x,z=camera.position.z,d=Math.hypot(x-stepX,z-stepZ);
  if(d>.462){
   if(!s.free&&camera.position.y<2.36&&camera.position.y>.807&&d<1.288&&Math.abs(x)<9.965&&z< -5.1&&z>-10.19&&(s.wet>.084||s.snow>.047)){
    c.save();c.translate(512+x*51.2,128+(z+7.5)*51.2);c.rotate(Math.atan2(z-stepZ,x-stepX)+half);side=-side;
    c.translate(side*5.82,0);c.rotate(side*.144);c.fillStyle='#ffffffaa';
    c.beginPath();c.ellipse(0,-2.61,2.868,4.422,0,0,2*PI);c.fill();
    c.beginPath();c.ellipse(0,4.35,2.393,2.793,0,0,2*PI);c.fill();
    c.restore();trail.needsUpdate=true;lastMark=t
   }
   stepX=x;stepZ=z
  }
  if(t-lastMark<82&&t-lastDecay>.51){
   c.fillStyle='rgba(0,0,0,'+(.035+s.rain*.055)+')';c.fillRect(0,0,1024,256);lastDecay=t;trail.needsUpdate=true
  }
  let exposed=s.rain*Math.max(0,s.wz);
  wetDoor+=dt*(exposed*s.door*(1-wetDoor)-wetDoor*.052);
  wetWindow+=dt*(exposed*Math.max(s.window,s.broken?.27:0)*(1-wetWindow)-wetWindow*.068);
  coatings.covering.value.set(s.wet,s.snow,wetDoor,wetWindow);
  coatings.weatherTime.value=t;
  coatings.deckLight.value.setRGB(.19,.264,.31).multiplyScalar(.124+.67*s.day+1.75*s.flash)
 }
 function coating(shader,deck){
  Object.assign(shader.uniforms,coatings);
  shader.vertexShader='varying vec3 woodPos;\n'+shader.vertexShader.replace('#include <project_vertex>','woodPos=position;\n#include <project_vertex>');
  shader.fragmentShader=`
   varying vec3 woodPos;
   uniform sampler2D footfalls;
   uniform vec4 covering;
   uniform vec3 deckLight;
   `+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float moisture=0., snowLevel=0.;
   if (woodPos.y<=.001&&woodPos.z< -4.81) {
    vec2 foot=vec2(.5+woodPos.x*.05,.5-(woodPos.z+7.5)*.2);
    float track=texture2D(footfalls,foot).r;
    float rough=texture2D(map,woodPos.xz*.22).g;
    ${deck?`
     float openSky=1.-smoothstep(4.69,5.62,woodPos.x);
     moisture=covering.x*(.191+.809*openSky);
     snowLevel=smoothstep(.1,1.,covering.y*2.61+rough*.52-.36)*openSky;
     moisture=clamp(moisture*(.873+.31*rough),0.,1.);
     diffuseColor.rgb*=1.-.56*moisture;
     roughnessFactor=mix(.71,.128,moisture);
    `:`
     float port=length((woodPos.xz-vec2(1.25,-7.02))*vec2(.638,.651));
     float hatch=length((woodPos.xz-vec2(-3.75,-7.21))*vec2(.81,.96));
     float fog=covering.z*(1.-smoothstep(.18,.941,port-.223*rough))+covering.w*(1.-smoothstep(.12,.91,hatch-.28*rough));
     moisture=smoothstep(.19,.781,fog);
     roughnessFactor=mix(roughnessFactor,.101,moisture);
     diffuseColor.rgb*=1.-.399*moisture;
    `}
    snowLevel*=1.-smoothstep(.0,.71,track);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.632,.679)*(1.+rough*.156),snowLevel);
    diffuseColor.rgb*=1.-.46*track*covering.x;
    roughnessFactor=mix(roughnessFactor,.81,snowLevel);
   }
   `).replace('#include <opaque_fragment>',`
   float skySpec=pow(clamp(1.-dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=deckLight*skySpec*moisture*(1.-snowLevel);
   #include <opaque_fragment>
   `)
 }
 for(let item of [m.deck,m.floor]){
  const prior=item.onBeforeCompile;
  item.onBeforeCompile=shader=>{prior(shader);coating(shader,item===m.deck)};
  item.customProgramCacheKey=()=>item===m.deck?'deck':'floor'
 }
 function bake(mesh){
  let {position:p,normal:n}=mesh.geometry.attributes;let a=new Float32Array(p.count*3);
  let point=new V(),normal=new V(),to=new V();
  for(let i=0;i<p.count;i++){
   point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
   normal.fromBufferAttribute(n,i).transformDirection(mesh.matrixWorld);
   let value=.053;
   for(let j=0;j<lamps.length;j++){
    let l=lamps[j];
    to.set(l[0],l[1],l[2]).sub(point);
    let dist=.56+to.lengthSq();
    if(dist<39)value+=l[3]*(.29+.72*Math.max(0,normal.dot(to.normalize())))/dist
   }
   a[i*3]=value*bounce.r;a[i*3+1]=value*bounce.g;a[i*3+2]=value*bounce.b
  }
  mesh.geometry.setAttribute('indirect',new T.BufferAttribute(a,3))
 }
 for(const {parent:owner,material,key,geoms} of batches.values()){
  const geo=geoms.length===1?geoms[0]:mergeGeometries(geoms,false);
  const mesh=new T.Mesh(geo,material);owner.add(mesh);
  mesh.receiveShadow=material.isMeshStandardMaterial;
  mesh.castShadow=owner===scene&&['floor','oak','stone','fabric','frame'].includes(key);
  if(material.isMeshStandardMaterial){mesh.updateWorldMatrix(true,false);bake(mesh)}
 }
 batches.clear();
 // The cup, loose vase and moving windows have independent transforms.
 const updateRunoff=runoff(scene,s,rand);
 function update(dt,t){
  updateRunoff(dt,t);traces(dt,t);
  for(let i=0;i<moving.length;i++)moving[i](t);
  let l=s.outage?0:s.lights;
  glowStrength.value=l;
  m.light.color.setRGB(.095+3.1*l,.076+2.31*l,.052+1.36*l);
  m.halo.color.setScalar(l*.63);
  reading.intensity=3.35*l;centerLight.intensity=8.75*l;
  m.screen.color.setScalar(.497+l*.647);
 }
 return {update,colliders,actions}
}

// Instanced rain splashes and rivulets are anchored in physical space. The same
// positions are used in the principal and reflected views.
function runoff(scene,s,rand){
 const uniforms={
  stamp:{value:0},wind:{value:new T.Vector2()},wet:{value:0},fall:{value:0},
  spill:{value:0},splash:{value:0},flood:{value:0},hail:{value:0},
  glow:{value:new T.Color()},density:{value:1}
 };
 const common=`
  uniform vec2 wind;
  uniform float stamp, wet, fall, spill, splash, flood, hail, density;
  uniform vec3 glow;
  varying vec2 st;
  varying float alpha;
  float chaos(float x){return fract(sin(x)*13837.531);}
 `;
 function stream(count,values,vs,fs){
  let g=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(1,1);
  g.setIndex(quad.index);g.setAttribute('position',quad.attributes.position);g.setAttribute('uv',quad.attributes.uv);
  let attr=new Float32Array(count*4);for(let i=0;i<count;i++)attr.set(values(i),i*4);
  g.setAttribute('data',new T.InstancedBufferAttribute(attr,4));g.instanceCount=count;
  const mat=new T.ShaderMaterial({vertexShader:'attribute vec4 data;'+common+vs,fragmentShader:common+fs,uniforms,
   transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
  mat.forceSinglePass=true;
  let mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;scene.add(mesh);return mesh
 }
 // Debris trapped in the gutters creates persistent spill points. Fine drips
 // remain for several seconds as flow diminishes, with faster broad sheets in bursts.
 const edges=stream(666,i=>{
  let x,z;const a=i%4;
  if(a===0){x=-9.94+rand()*14.83;z=-7.425}
  if(a===1){x=-9.97+rand()*19.94;z=7.425}
  if(a===2){x=rand()<.5?10.427:-10.427;z=rand()*13.5-6.75}
  if(a===3){x=rand()<.68?-9.94+rand()*14.86:4.81+rand()*5.28;z=x>=4.81?-10.191:-7.425}
  if(i%9===0){x=[-7.65,-1.87,1.514,2.79,4.53][i%5]+(rand()-.5)*.263;z=-7.428}
  return [x,z,rand(),i%9===0?rand()*.26:rand()]
 },`
  void main(){
   float x=data.x,z=data.y,q=data.z, e=data.w;
   float drain=clamp(spill*1.12-.35,0.,1.);
   float burst=smoothstep(e,e+.19,drain)*smoothstep(.04,.64,.47+.49*sin(.67*stamp+13.*x+3.*z));
   float sparse=.3+.7*wet;
   float live=smoothstep(e-.05,e+.1,wet)*sparse;
   if(live<.001){gl_Position=vec4(-3.,0.,0.,1.);return;}
   float t=fract(stamp*(.69+q*.46)+q*761.);
   float deck=step(z,-6.)*step(-10.11,z)*step(abs(x),10.);
   float bottom=max(flood,mix(-.38,-.021,deck));
   float y0=mix(3.99,3.867,step(z,-10.));
   float len=mix(.032+t*.19,2.61,burst);
   float y=mix(y0,bottom,t*t+position.y*len*.206);
   float dx=clamp((y0-y)*.235,0.,1.);
   vec3 p=vec3(x,clamp(y,min(bottom,y0),y0),z);
   p.xz+=wind*(dx*dx*.25)+vec2(.009,.012)*sin(stamp*12.+30.*q-dx*21.)*dx;
   p.xz=mix(p.xz,data.xy,smoothstep(.45,.9,dot(wind,wind))*dx*.68);
   vec4 camera=viewMatrix*vec4(p,1.);
   camera.x+=position.x*(.004+.008*q+burst*(.015+e*.043));
   alpha=live*(.084+q*.223)*step(y,y0)*step(bottom,y);
   st=uv;gl_Position=projectionMatrix*camera;
  }`,`
  void main(){
   float c=1.-smoothstep(.06,.51,abs(st.x-.5));
   c*=smoothstep(.0,.12,st.y)*(1.-smoothstep(.73,1.,st.y));
   gl_FragColor=vec4(glow,c*alpha);
  }`);
 const bounce=stream(1900,i=>{
  const q=i%5;
  let x=rand()*20-10,z=rand()*14-7,y=4.226;
  if(q===0||q===1){x=rand()*14.89-9.95;z=-7.455-rand()*2.52;y=-.018}
  else if(q===2){x=rand()*9.91-4.95;z=rand()*6.89-3.445;y=4.006}
  else if(q===3&&rand()<.34){x=rand()*4.89+5;z=-7.4-rand()*2.67;y=4.088}
  else if(Math.abs(x)<5&&Math.abs(z)<3.5)y=4.006;
  return [x,y,z,rand()]
 },`
  void main(){
   float seed=data.w;
   float life=stamp*(1.7+seed*1.73)+seed*710.;
   float cycle=floor(life),u=fract(life);
   float hash=chaos(cycle*3.624+seed*711.);
   alpha=smoothstep(hash-.21,hash+.08,splash*fall*.963)*(1.-u)*step(flood,data.y);
   if(alpha<.001){gl_Position=vec4(3.,0.,0.,1.);return;}
   float t=chaos(hash*2.46+71.*seed);
   vec3 p=data.xyz;
   vec2 dir=vec2(cos(seed*139.),sin(seed*139.));
   p.xz+=dir*(.123*t+.078*u)+wind*u*.107;
   p.y+=(.025+.097*t+hail*.137)*u*(4.-4.*u);
   vec4 camera=viewMatrix*vec4(p,1.);
   float radius=mix(.024,.035,hail)*(.67+t);
   camera.xy+=position.xy*radius*vec2(.77,1.32);
   alpha*=.25+hail*.23+t*.33;
   st=uv;gl_Position=projectionMatrix*camera;
  }`,`
  void main(){
   float c=1.-smoothstep(.15,.5,length(st-.5));
   gl_FragColor=vec4(glow,alpha*c);
  }`);
 let water=.2*s.rain;
 return (dt,t)=>{
  const rain=s.precip==='Snow'?0:s.rain;
  water+=(rain-water)*(1-Math.exp(-dt*(rain>water?1.72:.171)));
  uniforms.wind.value.set(s.wx,s.wz);
  uniforms.stamp.value=t;uniforms.wet.value=Math.min(1,(water*.85+.034*s.wet)*s.runoff);
  uniforms.fall.value=rain*s.density;uniforms.spill.value=water*s.overflow*s.runoff;
  uniforms.splash.value=s.splash;uniforms.flood.value=s.level;uniforms.hail.value=s.precip==='Hail'?1:0;
  uniforms.glow.value.setRGB(.61,.793,1).multiplyScalar(.184+s.day*.771+s.flash*1.79);
  edges.visible=uniforms.wet.value>.005&&s.level<4;
  bounce.visible=rain*s.splash>.006&&s.level<4.23;
  let ratio=[.43,.71,.88,1][s.quality];
  edges.geometry.instanceCount=Math.floor(666*ratio);
  bounce.geometry.instanceCount=Math.floor(1900*ratio)
 }
}
