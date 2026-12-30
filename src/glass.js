// Rain Room | glazing system
// Coherent pane coordinates throughout. Large drops are volume-carrying particles
// in a spatial hash. The second pass evaluates finer pinned beads analytically.
// The offscreen pass rasterizes physical footprints, never a looping rain movie.
import * as T from 'three'

const random = Math.random
const clamp = (x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x))
const smooth = x=>{x=clamp(x);return x*x*(3-2*x)}
const cube = x=>x*x*x
const cell=.04, maxN=2600, maxT=4900
const hash=new Int32Array(24000)
const stampV = /* glsl */`
attribute vec4 line; // start, end
attribute vec4 bead; // radius, eccentricity or tip width, strength, type
varying vec2 q;
varying vec4 b;
varying vec2 tangent;
void main(){
  vec2 axis=line.zw-line.xy;
  bool streak=bead.w<0.;
  float len=length(axis);
  vec2 dir=streak?axis/max(.00001,len):vec2(0.,-1.);
  vec2 side=vec2(-dir.y,dir.x);
  vec2 st=position.xy*(streak?1.:1.16);
  float r=bead.x;
  vec2 offset=dir*st.y*(streak?len*.5+r:r*bead.y)+side*st.x*r;
  gl_Position=projectionMatrix*modelViewMatrix*vec4((line.xy+line.zw)*.5+offset,0.,1.);
  q=st;
  tangent=dir;
  b=bead;
}`
const stampF = /* glsl */`
varying vec2 q;
varying vec4 b;
varying vec2 tangent;
void main(){
  // Spherical cap, gradually drawn into a rivulet by gravity.
  vec2 p=q;
  bool streak=b.w<0.;
  if(streak) {
    p.x/=mix(1.,b.y,p.y*.5+.5);
    p.y=sign(p.y)*max(0.,abs(p.y)-.73)*3.7;
  } else {
    p.x*=1.-q.y*.14*(b.y-1.)+.05*sin(8.*q.y+b.w);
    p.y+=.035*sin(q.x*5.+b.w);
  }
  float rr=dot(p,p);
  float aa=clamp(fwidth(rr)*.55,.015,.75);
  float coverage=(1.-smoothstep(1.-aa,1.+aa,rr))*b.z;
  if(coverage<.005) discard;
  // Gradient of the surface cap. Stretching reduces the longitudinal slope.
  vec2 normal=p.x*vec2(-tangent.y,tangent.x)+p.y*tangent*(streak?.2:inversesqrt(b.y));
  float h=sqrt(max(0.,1.-rr));
  if(streak) normal*=.75;
  gl_FragColor=vec4(.5+normal*.435,streak?.07+h*.17:.29+.69*h,coverage);
}`

class Film {
  constructor(width,height,gpuScene,mat,mesh,roof) {
    this.mesh=mesh; this.w=width; this.h=height; this.roof=roof
    this.cols=Math.ceil(width/cell)+4
    const n=this.cols*(Math.ceil(height/cell)+4)
    this.path=new Float32Array(n)
    this.pathX=new Float32Array(n)
    this.size=0; this.clock=0; this.tail=0;this.mark=0
    this.segments=0; this.pulses=0; this.initial=true
    this.records=new Array(maxN)
    this.history=new Float32Array(maxT*6)
    const data=this.data=new Float32Array((maxN+maxT)*8)
    const buf=this.buf=new T.InstancedInterleavedBuffer(data,8,1).setUsage(T.DynamicDrawUsage)
    const g=new T.InstancedBufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
    g.setIndex([0,1,2,0,2,3])
    g.setAttribute('line',new T.InterleavedBufferAttribute(buf,4,0))
    g.setAttribute('bead',new T.InterleavedBufferAttribute(buf,4,4))
    this.stamp=new T.Mesh(g,mat)
    this.stamp.frustumCulled=false
    // The local (0,0) of each surface is at the bottom left.
    this.stamp.quaternion.copy(mesh.quaternion)
    gpuScene.add(this.stamp)
  }
  put(x,y,r,vy=0) {
    if(this.size>=this.limit)return
    const a=this.records[this.size]??(this.records[this.size]={})
    a.x=x; a.y=y; a.r=r; a.v=vy; a.u=0; a.next=-1; a.seed=random()*6.283
    a.stick=.78+random()*.58
    a.stop=0
    ++this.size
  }
  retire(i) {
    const a=this.records[i]
    this.records[i]=this.records[--this.size]
    this.records[this.size]=a
  }
  drawTrail(a,ox,oy,width) {
    const h=this.history
    let k=this.tail*6
    h[k++]=ox;h[k++]=oy;h[k++]=a.x;h[k++]=a.y
    h[k++]=width
    h[k]=this.clock
    this.tail=(this.tail+1)%maxT
    this.segments=Math.min(maxT,this.segments+1)
  }
  step(dt,s) {
    this.clock+=dt
    const n=this.normal, axis=this.right
    const wind=s.wx*axis.x+s.wz*axis.z
    const hit=this.roof?1.2:clamp(.9-.8*(n.x*s.wx+n.z*s.wz),.25,1.6)
    const rain=this.rain*hit, area=this.w*this.h
    const density=s.glassDensity*rain*(1-s.repel*.28)
    const scale=.60+.50*s.dropSize
    const cap=(5.65+s.adhesion*1.95)*scale
    const critical=(2.23+s.adhesion*2.38)*(1-s.repel*.55)*(this.roof?1.17:1)
    const exposure=(.7+.3*s.day+.25*s.wind)*(.75+.25*clamp(s.temp*.04))
    const dry=.21+exposure*(1.-clamp(this.rain*1.8))*.58+s.repel*.36
    // A whole wall at twelve metres spans fewer pixels than one near pane.
    // Limit the resolved simulation there and leave the fine grain to the shader.
    this.limit=Math.max(1,Math.min(maxN,Math.floor(area*[124,206,278,330][s.quality]*this.lod)))
    this.size=Math.min(this.size,this.limit)
    // Initial air and glass have been in contact before the viewer arrives.
    this.pulses+=area*density*this.lod*(this.initial?132:dt*(10+23*rain))
    const wasInitial=this.initial;this.initial=false
    for(let i=Math.min(this.limit-this.size,this.pulses|0);i>0;i--) {
      const r=(.7+random()**2.1*5.95)*scale
      const stream=!wasInitial&&random()<rain*rain*.18
      this.put(random()*this.w,stream?this.h:random()*this.h,stream?cap*.9:r,wasInitial&&r>critical?.28*random():0)
    }
    this.pulses%=1
    const w=this.cols, height=this.h, width=this.w
    hash.fill(-1,0,this.path.length+w)
    const drift=wind*(this.roof?.135:.049)
    const gravity=this.roof?.45:1
    const t=this.clock
    for(let i=0;i<this.size;i++){
      const a=this.records[i], x=a.x, y=a.y
      const idx=(2+(x/cell|0))+(2+(y/cell|0))*w
      let r=a.r+dt*(rain*.3-dry)
      const trapped=critical*a.stick
      if(a.stop>0) a.stop-=dt
      const moving=(r>trapped*(a.v>.018?.59:1)&&a.stop<=0)
      if(moving&&s.slide>0){
        const accel=(r/trapped-.48)*gravity
        a.v=clamp(a.v+dt*(3.35*accel-a.v*3.9),0,1.74)
        const next=idx-w
        let target=x
        for(let j=next-1;j<=next+1;j++){
          if(this.path[j]>.01&&t-this.path[j]<1.6*s.trails&&Math.abs(this.pathX[j]-x)<.023) target=this.pathX[j]
        }
        a.u+=dt*clamp((target-x)*105+14*(drift-a.u)+1.16*Math.sin(a.seed+28*y)+1.45*(random()-.5),-3.7,3.7)
        this.path[idx]=t;this.pathX[idx]=x
        a.x+=a.u*dt*s.slide
        const dy=a.v*dt*s.slide
        a.y-=dy
        if(dy>.0005&&s.trails>.01) this.drawTrail(a,x,y,.00073*r*(.65+.08*Math.sin(a.seed+29*y)))
        r-=dy*(2.8+1.25*s.repel)
        if(random()<dy*4&&r>2.6){
          const bead=r*(.13+.18*random())
          this.put(x+(random()-.5)*.009,y,bead)
          r=Math.cbrt(cube(r)-cube(bead))
        }
        if(random()<dy*1.45&&r<trapped*1.25) a.stop=.06+random()*.4
      }else{
        a.v*=Math.exp(-dt*18);a.u*=.65
      }
      if(r<.45||a.y<=0||a.x<0||a.x>width||a.y>height){
        this.retire(i--);continue
      }
      a.r=Math.min(cap,r)
      const index=(2+(a.x/cell|0))+(2+(a.y/cell|0))*w
      // Closest approach in the current step catches fast moving beads.
      const reach=s.merging*.001
      let combined=false
      if(reach>0) for(let z=index-w;z<=index+2*w&&!combined;z+=w) for(let h=z-1;h<=z+1&&!combined;h++){
        for(let j=hash[h];j>=0;j=this.records[j].next){
          const b=this.records[j]
          const dx=b.x-a.x,dy=b.y-clamp(b.y,a.y,y)
          if(dx*dx+dy*dy<(reach*(a.r+b.r))**2){
            const av=cube(a.r),bv=cube(b.r),ratio=av/(av+bv)
            b.x-=dx*ratio
            b.y=Math.min(a.y,b.y)+Math.abs(a.y-b.y)*.18
            b.r=Math.min(cap,Math.cbrt(av+bv))
            b.u+=(a.u-b.u)*ratio-dx*4
            b.v+=(a.v-b.v)*ratio+.08
            b.stop=0;b.stick=Math.max(.48,b.stick*.96)
            this.retire(i--);combined=true;break
          }
        }
      }
      if(!combined){a.next=hash[index];hash[index]=i}
    }
  }
  upload(s,dt){
    const h=this.history, d=this.data
    let i=0
    const age=1/(.001+s.trails*(.86+this.rain*1.85)*(1-s.repel*.6))
    for(let j=1;j<=this.segments;j++){
      const k=((this.tail+maxT-j)%maxT)*6
      const u=Math.max((this.clock-h[k+5])*age,j/maxT)
      if(u>=1){this.segments=j-1;break}
      if(h[k+4]<=0)continue
      d[i++]=h[k];d[i++]=h[k+1];d[i++]=h[k+2];d[i++]=h[k+3]
      d[i++]=h[k+4]*(1.13-u*.62)
      d[i++]=1.08; d[i++]=(.86+.12*this.rain)*(1-u*u); d[i++]=-1
    }
    for(let j=0;j<this.size;j++){
      const a=this.records[j]
      const r=a.r*.001
      d[i++]=a.x;d[i++]=a.y;d[i++]=a.x;d[i++]=a.y
      d[i++]=r;d[i++]=1+Math.min(1.9,a.v*1.53)+.055*Math.sin(a.seed)
      d[i++]=clamp(a.r-.4)
      d[i++]=a.seed
    }
    this.stamp.geometry.instanceCount=i/8
    this.stamp.visible=!!i
    this.buf.clearUpdateRanges()
    this.buf.addUpdateRange(0,i); this.buf.needsUpdate=true
    if(this.mask&&this.mark>0){
      this.decay+=dt
      if(this.decay>.13){
        const a=this.mask.image.data
        const wipe=Math.ceil(this.decay*(2+11*s.condensation)),rain=Math.ceil(this.decay*(2+this.rain*44))
        this.mark=0
        for(let j=0;j<a.length;j+=4) {
          a[j]=Math.max(0,a[j]-wipe); a[j+1]=Math.max(0,a[j+1]-rain)
          a[j+2]=Math.max(0,a[j+2]-1)
          this.mark|=a[j]|a[j+1]|a[j+2]
        }
        this.mask.needsUpdate=true;this.decay=0
      }
    }
  }
  brush(x,y,tool){
    this.elapsed=1/15
    if(tool==='spray'){
      for(let i=0;i<65;i++){
        const r=Math.sqrt(random())*.145, th=random()*6.283
        const dx=x+r*Math.cos(th),dy=y+r*Math.sin(th)
        if(dx>0&&dx<this.w&&dy>0&&dy<this.h) {
          if(this.size>=this.limit)this.retire(random()*this.size|0)
          this.put(dx,dy,.65+random()**3*6.85)
        }
      }
      return
    }
    const ext=tool==='squeegee',finger=tool==='finger'
    const radius=ext?.19:finger?.034:.069
    if(ext){
      for(let i=0;i<this.size;i++){
        const a=this.records[i]
        if((a.x-x)**2+(a.y-y)**2<radius**2)this.retire(i--)
      }
      for(let k=0;k<this.history.length;k+=6)
        if((this.history[k]-x)**2+(this.history[k+1]-y)**2<radius**2)this.history[k+4]=0
    }
    const w=Math.round(this.w*160),h=Math.round(this.h*160)
    if(!this.mask){
      this.mask=new T.DataTexture(new Uint8Array(w*h*4),w,h)
      this.mask.minFilter=this.mask.magFilter=T.LinearFilter
    }
    const a=this.mask.image.data
    const x0=Math.max(0,Math.floor((x-radius)*160)),x1=Math.min(w,Math.ceil((x+radius)*160))
    const y0=Math.max(0,Math.floor((y-radius)*160)),y1=Math.min(h,Math.ceil((y+radius)*160))
    for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){
      const dx=(i/160-x)/radius,dy=(j/160-y)/radius
      const r=Math.sqrt((finger?1.6:1)*dx*dx+dy*dy)
      const v=smooth((1-r)*4)
      const k=(j*w+i)*4
      if(ext)a[k+1]=Math.max(a[k+1],v*255)
      else {a[k]=Math.max(a[k],v*255);a[k+2]=finger?v*(190+61*Math.sin(10*r)):a[k+2]*(1-v)}
    }
    this.mask.needsUpdate=true
    this.mark=255;this.decay=0
  }
}

// Lazily etch the one damaged laminated window in its own local coordinates.
// Red and green hold the refractive tilt of the individual shards. Blue holds
// the strength of the reflective fracture edge. Mipmaps retain fine splinters.
function fractureTexture(){
  const c=document.createElement('canvas')
  c.width=c.height=1024
  const ctx=c.getContext('2d')
  let state=1739
  const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  ctx.fillStyle='#808000';ctx.fillRect(0,0,1024,1024)
  ctx.translate(512,512);ctx.lineJoin='round';ctx.lineCap='round'
  const points=[]
  const tau=2*Math.PI
  for(let i=0;i<16;i++){
    let a=tau*(i+.74*rand())/16
    const spoke=[[0,0]]
    for(const r of [9,23,46,84,139,212,340,465]){
      const d=r*(.78+rand()*.22)
      a+=.24*(rand()-.5)
      spoke.push([d*Math.cos(a),d*Math.sin(a)])
    }
    points.push(spoke)
  }
  function edge(a,b,w,highlight){
    const dx=b[0]-a[0],dy=b[1]-a[1]
    const r=new Path2D()
    r.moveTo(...a)
    for(let j=1;j<5;j++){
      const drift=(rand()-.5)*.135
      r.lineTo(a[0]+dx*j/5-dy*drift,a[1]+dy*j/5+dx*drift)
    }
    r.lineTo(...b)
    ctx.strokeStyle='#3a8e32';ctx.lineWidth=w*2.15;ctx.stroke(r)
    ctx.strokeStyle='rgb(211,97,'+Math.floor(255*highlight)+')';ctx.lineWidth=w;ctx.stroke(r)
  }
  for(let i=0;i<points.length;i++){
    const ray=points[i],next=points[(i+1)%points.length]
    for(let j=1;j<=5;j++){
      const slope=102/(1+.22*j*j)
      ctx.fillStyle='rgb('+Math.floor(128+slope*(2*rand()-1))+','+Math.floor(128+slope*(2*rand()-1))+',0)'
      ctx.beginPath();ctx.moveTo(...ray[j-1]);ctx.lineTo(...ray[j])
      ctx.lineTo(...next[j]);ctx.lineTo(...next[j-1]);ctx.closePath();ctx.fill()
    }
  }
  for(let i=0;i<points.length;i++){
    const ray=points[i],next=points[(i+1)%points.length]
    const n=4+Math.floor(rand()*5)
    for(let j=1;j<=n;j++){
      const w=2.38-1.54*j/n
      edge(ray[j-1],ray[j],w,.56+.44*rand())
      if(j<n&&rand()<.94-.145*j)edge(ray[j],next[j],.74*w,.44+.5*rand())
      if(j>2&&rand()<.48){
        const a=ray[j-1],b=ray[j],side=rand()>.5?1:-1
        edge(a,[b[0]+(b[1]-a[1])*.48*side,b[1]-(b[0]-a[0])*.48*side],w*.53,.47)
      }
    }
  }
  return new T.CanvasTexture(c)
}

const paneVertex=/* glsl */`
varying vec3 wp;
varying vec2 uvGlass;
varying vec4 clipCoord;
varying vec3 vRight,vUp;
void main() {
  vRight=modelMatrix[0].xyz;
  vUp=modelMatrix[1].xyz;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  uvGlass=uv;
  gl_Position=clipCoord=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`
const paneFragment=/* glsl */`
varying vec3 wp;
varying vec2 uvGlass;
varying vec4 clipCoord;
varying vec3 vRight,vUp;
uniform sampler2D outsideMap,depthMap,mirrorMap,waterMap,handMap;
uniform mat4 mirrorVP;
uniform vec3 wall,sky,sun,bolt;
uniform vec2 px,planes,dim;
uniform float seed,t,film,wet,rain,density,scale,repel,schlick,refraction,glare,roughness,fogged,
  dirt,transmission,quality,flash,day,lights,focus,focusD,level,insideLevel,frost,wind,waves;
uniform bool mips,brush,roof,depthEnabled,broken;
uniform sampler2D damageMap;

float sat(float x){return clamp(x,0.,1.);}
vec3 hash3(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yxz+33.33);
  return fract((q.xxy+q.yzz)*q.zyx);
}
float hash(vec2 p) { return hash3(p).x; }
float valueNoise(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec2 keep(vec2 p){
  return clamp(1.-abs(fract(p*.5)*2.-1.),.001,.999);
}
float distAt(vec2 p){
  return planes.x*planes.y/(planes.y-texture2D(depthMap,p).r*(planes.y-planes.x));
}
vec3 backdrop(vec2 uv,float blur) {
  if(blur<.48) return texture2D(outsideMap,uv).rgb;
  vec2 stepUV=px*blur;
  float lod=mips?max(0.,log2(blur*.92)):0.;
  vec3 col=textureLod(outsideMap,uv,lod).rgb*2.;
  col+=textureLod(outsideMap,uv+stepUV*vec2(.89,.36),lod).rgb;
  col+=textureLod(outsideMap,uv-stepUV*vec2(.89,.36),lod).rgb;
  col+=textureLod(outsideMap,uv+stepUV*vec2(.36,-.89),lod).rgb;
  col+=textureLod(outsideMap,uv-stepUV*vec2(.36,-.89),lod).rgb;
  return col*(1./6.);
}
// Microdroplets change gradually in place with exposure. Large mobile beads
// clear a channel through this detail, which grows back as the coating dries.
vec4 micro(vec2 p,float pitch,float densityFactor,float dx,float variation){
  vec2 u=p/pitch;
  vec3 h=hash3(floor(u)+variation);
  vec2 local=fract(u)-(.203+h.xy*.594);
  float age=fract(h.z*19.+t*.047*(.24+h.y)*rain);
  float size=mix(.037,.167,h.z*h.z)*(.82+.18*scale);
  size*=smoothstep(0.,.22,age)*(1.-smoothstep(.92,1.,age));
  float r=max(size,.005);
  vec2 q=local/r;
  q.y*=.78+.24*h.z;
  q.x+=.08*q.y*(h.y-.5);
  float a=dot(q,q);
  float aa=clamp(dx/(pitch*r),.02,.99);
  float coverage=(1.-smoothstep(1.-aa,1.+aa,a))*sat(size*pitch*1.55/dx);
  coverage*=smoothstep(0.,.22,densityFactor-h.x*.27-h.z*.36);
  return vec4(q,sqrt(max(0.,1.-a)),coverage);
}
vec2 ripple(vec2 p,float s){
  vec2 u=p*4.16+s;
  float cycle=t*(.87+1.46*hash(floor(u)))+hash(floor(u)+13.)*9.;
  vec3 h=hash3(floor(u)+floor(cycle)*.91);
  float age=fract(cycle);
  vec2 q=fract(u)-.5-(h.xy-.5)*.45;
  float r=length(q);
  float d=(r-age*(.23+.23*h.x));
  float amplitude=exp(-d*d*235.)*(1.-age)*smoothstep(0.,.08,rain-h.z*1.3);
  return q*amplitude*cos(d*64.)/max(.02,r);
}
// Wet aspen leaves caught against the overhead seam. Shape is evaluated
// in the skylight plane so it retains its silhouette under camera movement.
float leafAt(vec2 metric){
  vec2 u=metric*.86;
  vec3 h=hash3(floor(u));
  if(h.x>.19*wet*wind) return 0.;
  vec2 p=(fract(u)-(.16+h.yz*.64))*14.;
  p.y+=min(h.z*.6,t*.024*rain);
  float a=h.z*16.;
  p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
  float w=.43*pow(max(0.,1.-abs(p.y)*1.6),.6)*(1.-p.y*.48);
  float body=(1.-smoothstep(w-.022,w+.022,abs(p.x)+.013*sin(p.y*77.)))*step(abs(p.y),.62);
  float stem=(1.-smoothstep(.009,.018,abs(p.x)))*step(abs(p.y+.44),.54);
  return max(stem,body*(.84+.14*cos(53.*(abs(p.x)*.85-p.y))));
}
void main(){
  vec2 suv=clipCoord.xy/clipCoord.w*.5+.5;
  vec3 N=normalize(cross(vRight,vUp));
  vec3 toEye=cameraPosition-wp;
  float dist=length(toEye);
  vec3 view=toEye/dist;
  float cosV=abs(dot(N,view));
  vec2 edge=min(uvGlass,1.-uvGlass)*dim;
  float rim=min(edge.x,edge.y);
  vec2 p=uvGlass*dim+vec2(seed,seed*.66);
  float dx=max(.00002,length(fwidth(p))*.69);
  bool inside=dot(view,N)>0.;
  float facing=inside?1.:-1.;
  float skyGlint=max(0.,dot(sun,-view));
  float sunPeak=pow(skyGlint,190.);
  float flashPeak=max(0.,dot(bolt,-view));
  vec3 weather=vec3(.033,.042,.066)+sky*.69+vec3(.17,.21,.24)*day+
      flash*vec3(.63,.79,1.)*(.22+flashPeak*.65);
  vec3 warm=vec3(.38,.18,.063)*lights;
  float light=max(.03,dot(weather,vec3(.30,.44,.26)));
  vec3 finger=brush?texture2D(handMap,uvGlass).rgb:vec3(0.);
  float fine=hash(floor(p*720.));
  float frostEdge=(1.-smoothstep(.08,.62,rim))*.53*frost;
  float mistPatch=valueNoise(p*4.7);
  float fog=sat(fogged*(.66+mistPatch*.40+fine*.18)+frostEdge*(mistPatch+.4+fine*.65));
  fog=sat(fog*(1.-finger.r)+finger.b*(.13+.31*fine));
  float focusMix=focus==0.?1.-smoothstep(.34,1.32,dist):focus==1.?1.:
        focus==2.?0.:focus==3.?1.-smoothstep(.09,.85,abs(focusD-dist)/max(.15,dist)):1.;
  float softness=focus==4.?0.:(1.-focusMix)*smoothstep(.3,7.,dist)*.41;
  if(focus==2.)softness=.70;
  float blur=focus==4.?0.:focusMix*(focus==1.?6.8:8.8);
  if(focus==3.||focus==1.||focus==0.) {
    if(depthEnabled&&blur>.1){
      float target=focus==3.?focusD:dist;
      blur*=sat(1.-target/(distAt(suv)*dist/clipCoord.w));
    }
  }
  blur=max(blur,fog*12.+max(0.,roughness-1.)*.94)*(.001/px.y);
  vec4 body=texture2D(waterMap,suv);
  // The target has alpha-weighted RGB because its stamps were blended.
  vec3 cap=body.rgb/max(.001,body.a);
  vec2 g=(cap.xy-.5)/.435;
  float run=1.-smoothstep(.245,.29,cap.b);
  float h=sat((cap.b-.29)/.69);
  float w=body.a;
  float filmD=film*(1.-finger.g);
  float trail=w*run;
  float pinned=filmD*density*(1.-trail*.96);
  if(dx<.02&&pinned>.01) {
    vec4 small=micro(p,.028,pinned,dx,1.);
    if(dx<.007){
      vec4 m=micro(p.yx,.0106,pinned*.9,dx,13.);
      if(m.w>small.w)small=m.yxzw;
    }
    if(dx<.0025&&quality>0.){
      vec4 pin=micro(p,.0039,pinned*.79,dx,8.);
      if(pin.w>small.w)small=pin;
    }
    if(small.w>w){
      g=small.xy;h=small.z;w=small.w;run=0.;
    }
  }
  w*=1.-softness;
  // Submersion, meniscus and refracted underwater bands, in world coordinates.
  float surface=level-wp.y;
  float submerged=0.,meniscus=0.;
  vec2 waterBend=vec2(0.);
  if(surface>-.14 && inside && wp.y>insideLevel){
    float levelY=surface+waves*(.016*sin(p.x*5.+t*2.)+.009*sin(p.x*16.-t*3.)+.004*sin(p.x*37.+t*4.));
    submerged=smoothstep(-.004,.002,levelY);
    meniscus=exp(-abs(levelY)*295.);
    waterBend=(.002*submerged+.002*meniscus)*vec2(sin(wp.y*17.+t)+cos(p.x*13.+t*1.7),sin(p.x*8.-t*1.6));
    w*=1.-submerged;
  }
  vec2 lens=(viewMatrix*vec4(vRight*g.x+vUp*g.y,0.)).xy;
  vec2 aspect=vec2(px.x/px.y,1.);
  float sheet=smoothstep(.61,1.1,rain)*density*(1.-repel*.62)*filmD;
  vec2 drag=vec2(0.);
  if(sheet>.01){
    float linear=p.x+.004*sin(8.*p.y+3.*t);
    drag=.003*vec2(sin(287.*linear+sin(p.y*18.+t*4.))+.7*cos(403.*linear+t),sin(88.*p.x+21.*p.y+8.*t))*sheet;
  }
  vec2 rings=vec2(0.);
  if(roof&&rain>.001) {
    mat2 rot=mat2(.8,.6,-.6,.8);
    rings=ripple(p,0.)+ripple(rot*p*1.24,3.52)*rot;
    drag+=.009*rings;
  }
  vec2 shift=(viewMatrix*vec4(N,0.)).xy;
  vec2 offset=refraction*aspect*(shift*.0018*facing+drag+waterBend);
  float fracture=0.;
  vec2 shard=vec2(0.);
  if(broken){
    vec2 impact=(uvGlass-vec2(.425,.42))*dim/1.48;
    vec3 splinter=texture2D(damageMap,.5+impact).rgb;
    float intact=1.-smoothstep(.365,.499,length(impact));
    fracture=splinter.b*intact;
    shard=(splinter.rg-vec2(128./255.))*intact;
    offset+=shard*aspect*refraction*.058*facing;
  }
  vec2 uv=keep(suv+offset);
  vec3 base=backdrop(uv,blur);
  vec3 droplet=base;
  if(w>.004){
    // Curvature reverses the view through the cap, forming a small inverted
    // image of the scene. The thin ends of a streak refract less than its head.
    vec2 bend=refraction*lens*aspect*mix(.235-h*.063,.041,run);
    vec2 wetUV=keep(uv-bend);
    if(depthEnabled && distAt(wetUV)<clipCoord.w-.06) wetUV=uv;
    droplet=textureLod(outsideMap,wetUV,mips?max(0.,fog*3.+.65-h*.4):0.).rgb;
    float edgeL=1.-h;
    vec2 slope=g*mix(sqrt(max(.0,1.-h*h))/max(.02,length(g)),1.,run);
    float lower=smoothstep(.04,.90,-slope.y);
    float glint=exp(-46.*dot(slope-vec2(-.23,.65),slope-vec2(-.23,.65)));
    float gleam=exp(-145.*pow(abs(length(slope)-.809),2.))*lower;
    float dark=smoothstep(.54,1.,length(slope))*(.70+.07*slope.y);
    droplet*=1.-dark;
    droplet+=weather*(glint*1.19+gleam*.91+lower*.18+edgeL*.047+
       sunPeak*max(0.,g.x)*glare*1.34)*(.89+.6*flash);
    droplet+=warm*glint*.68;
    droplet=mix(droplet,droplet*.77+base*.15,run);
    base=mix(base,droplet,w*mix(.94,.79,run));
  }
  vec3 glareLight=weather*(.014+.046*sunPeak*glare);
  vec3 ambient=inside?warm*.051+weather*.032:weather*(.27+.31*view.y);
  float alignment=1.-step(.03,abs(1.+dot(wall,N)));
  vec3 reflection=ambient;
  if(alignment>.5){
    vec4 projected=mirrorVP*vec4(wp,1.);
    vec2 proj=projected.xy/projected.w*.5+.5;
    vec2 mUV=proj+vec2(-1.,1.)*(lens*w+shard)*aspect*.093*refraction;
    vec4 reflected=texture2D(mirrorMap,clamp(mUV,.001,.999));
    if(quality>0.){
      vec2 doublePane=shift*.004*facing+px*vec2(1.,2.)*roughness;
      vec4 indirect=texture2D(mirrorMap,mUV+doublePane);
      reflected=mix(reflected,indirect,.19+roughness*.07);
    }
    float bounds=min(min(proj.x,1.-proj.x),min(proj.y,1.-proj.y));
    reflection=mix(ambient,reflected.rgb+ambient*(1.-reflected.a),smoothstep(.0,.057,bounds)*step(.0,projected.w));
  }
  float f0=inside?mix(.22,.083,day):.13;
  float F=sat(schlick*(f0+(1.-f0)*pow(1.-cosV,4.4)+w*.078)/(1.+flash*.43));
  float luma=dot(reflection,vec3(.22,.70,.08));
  float loss=(1.-smoothstep(.02,.065,rim))*(.31+.11*roughness);
  vec3 tint=vec3(.974,.997,.99)-vec3(.69,.33,.45)*loss;
  vec3 col=base*tint*(1.-F*.83)*transmission;
  col+=reflection*F+glareLight*glare*(.22+.83*max(.0,luma));
  col+=glare*sunPeak*vec3(1.,.71,.4)*(.06+.24*w);
  if(dirt>.02||finger.b>.0){
    float scratches=pow(max(0.,sin(p.x*930.+p.y*181.+7.*mistPatch)),81.)*smoothstep(.59,.9,mistPatch);
    col+=weather*dirt*(.018+.06*fine+.088*scratches)*(.5+sunPeak*1.8);
  }
  col=mix(col,col*.72+weather*(.43+.15*fine),fog);
  if(broken){
    float glimmer=.56+.44*abs(dot(normalize(view+vec3(.003)),vRight));
    col*=1.-.61*fracture;
    col+=(weather*glimmer+warm*.24+reflection*.29)*fracture;
    col+=weather*length(shard)*.11;
  }
  if(submerged+meniscus>.001){
    float a=sat(.33+surface*.39);
    vec3 blue=vec3(.013,.14,.18)*(light+.036);
    float glisten=pow(sat(.50+.25*sin(39.*(p.x-.5*p.y)+t)+.25*cos(24.*p.y-t*2.)),4.);
    col=mix(col,blue*(1.+glisten*.39)+col*vec3(.18,.55,.64),a*submerged);
    col+=meniscus*weather*.37;
  }
  if(roof){
    col+=weather*length(rings)*.14;
    float leaf=leafAt(p);
    col=mix(col,vec3(.15,.064,.013)*light,leaf);
  }
  gl_FragColor=vec4(max(col,vec3(.0)),1.);
}
`

export function makeGlass(scene,s,camera,maps){
  const v3=(...a)=>new T.Vector3(...a)
  const v2=(...a)=>new T.Vector2(...a)
  const u=value=>({value})
  const stamps=new T.Scene()
  const coat=new T.WebGLRenderTarget(64,64,{depthBuffer:false,stencilBuffer:false})
  const mat=new T.ShaderMaterial({
    vertexShader:stampV,fragmentShader:stampF,transparent:true,
    side:T.DoubleSide,depthTest:false,depthWrite:false,forceSinglePass:true
  })
  const planes=[], surfaces=[]
  let fractureMap=null
  const U={
    waterMap:u(coat.texture),px:u(v2()),planes:u(v2(camera.near,camera.far)),
    outsideMap:u(maps.background),mirrorVP:u(maps.matrix),mirrorMap:u(maps.reflection),
    depthMap:u(maps.depth),depthEnabled:u(!!maps.depth),mips:u(!!maps.background.generateMipmaps),
    wall:u(maps.wall),sky:u(s.skyColor),sun:u(s.sunDir),bolt:u(s.boltDir)
  }
  for(const key of ['t','film','rain','density','scale','repel','schlick','refraction','glare','roughness',
      'dirt','transmission','quality','flash','day','lights','focus','focusD','level','insideLevel','frost',
      'fogged','wet','wind','waves'])U[key]=u(0)
  function pane(x,y,z,width,height,turn=0,slide='',roof=false){
    const material=new T.ShaderMaterial({
      uniforms:{...U,handMap:u(null),brush:u(false),dim:u(v2(width,height)),broken:u(false),damageMap:u(null),
        seed:u(planes.length*3.713),roof:u(roof)},
      vertexShader:paneVertex,fragmentShader:paneFragment,
      side:T.DoubleSide,depthTest:true,depthWrite:true
    })
    const mesh=new T.Mesh(new T.PlaneGeometry(width,height),material)
    mesh.position.set(x,y,z)
    mesh.rotation.set(roof?Math.PI/2:0,turn,0)
    mesh.name=slide||(roof?'Skylight':'Double glazing')
    mesh.renderOrder=40
    scene.add(mesh)
    const a=new Film(width,height,stamps,mat,mesh,roof)
    a.normal=v3(0,0,1).applyQuaternion(mesh.quaternion)
    a.up=v3(0,1,0).applyQuaternion(mesh.quaternion)
    a.right=v3(1,0,0).applyQuaternion(mesh.quaternion)
    a.slide=slide;a.center=x
    a.box=new T.Box3().setFromObject(mesh)
    a.box.expandByScalar(.01)
    a.elapsed=0;a.last=-1
    planes.push(a);surfaces.push(mesh)
  }
  for(let i=0;i<8;i++){
    const x=-8.75+2.5*i
    if(i===2){
      pane(x,.5,-7,2.5,1);pane(x,3.5,-7,2.5,1)
      pane(x,2,-6.915,2.5,2,0,'window')
    } else if(i===4)pane(x,1.95,-6.915,2.5,3.8,0,'door')
    else pane(x,2,-7,2.5,4)
    pane(x,2,7,2.5,4,Math.PI)
  }
  for(let i=0;i<6;i++)for(const sign of [-1,1])
    pane(sign*10,2,-7+7/3*(i+.5),7/3,4,-sign*Math.PI*.5)
  for(let i=0;i<4;i++)for(let j=-1;j<=1;j++)
    pane(-3.75+i*2.5,4,7/3*j,2.5,7/3,0,'',true)

  let count=0,film=-1,cleanTime=0,lastAuto=false
  const vp=new T.Matrix4(),frustum=new T.Frustum(),oldColor=new T.Color(),ray=new T.Raycaster()
  const tmp=v3()
  let lastBrush=null
  function clean(){
    for(const a of planes){
      a.size=a.segments=a.mark=a.tail=0;a.initial=false;a.elapsed=1/15
      a.path.fill(0)
      if(a.mask){a.mask.image.data.fill(0);a.mask.needsUpdate=true}
    }
    film=0;cleanTime=1.5
  }
  function interact(ndc,tool){
    if(tool==='clean'){clean();return true}
    if(!ndc){lastBrush=null;return false}
    ray.setFromCamera(ndc,camera)
    const hit=ray.intersectObjects(surfaces,false)[0]
    if(!hit)return false
    const a=planes[surfaces.indexOf(hit.object)]
    if(tool==='squeegee'&&tmp.subVectors(camera.position,hit.point).dot(a.normal)>0)return false
    const x=a.w*hit.uv.x,y=a.h*hit.uv.y
    const now=performance.now()
    if(lastBrush&&lastBrush.a===a&&tool===lastBrush.tool&&now-lastBrush.now<270){
      const dx=lastBrush.x-x,dy=lastBrush.y-y
      const span=Math.hypot(dx,dy)
      const n=Math.min(24,Math.ceil(span/(tool==='finger'?.02:tool==='spray'?.112:.04)))
      for(let i=1;i<n;i++)a.brush(x+dx*i/n,y+dy*i/n,tool)
    }
    a.brush(x,y,tool)
    lastBrush={x,y,a,tool,now}
    return true
  }
  function update(dt,t,renderer){
    const quality=s.quality|0
    const width=maps.background.image.width,height=maps.background.image.height
    const samples=[.82,1,1.18,1.46][quality]
    coat.setSize(Math.min(3072,Math.ceil(width*samples)),Math.min(2400,Math.ceil(height*samples)))
    U.px.value.set(1/width,1/height)
    U.outsideMap.value=maps.background;U.mirrorMap.value=maps.reflection
    U.mirrorVP.value=maps.matrix;U.wall.value=maps.wall
    U.depthMap.value=maps.depth;U.depthEnabled.value=!!maps.depth
    U.mips.value=!!maps.background.generateMipmaps
    U.sky.value=s.skyColor;U.sun.value=s.sunDir;U.bolt.value=s.boltDir
    if(s.autoClean&&!lastAuto)clean()
    lastAuto=s.autoClean
    cleanTime=Math.max(0,cleanTime-dt)
    const rain=(s.autoClean||cleanTime>0)?0:s.rain*(s.precip==='Snow'?.02:s.precip==='Hail'?.32:s.precip==='Sleet'?.55:1)
    const saturation=Math.sqrt(rain)*(1-s.repel*.45)
    if(film<0)film=saturation
    film+=(saturation-film)*(1-Math.exp(-dt*(film>saturation?.094+.08*s.repel:.39+rain*.35)))
    const autoFog=smooth((1-s.glassTemp)/20)*s.wet*.24
    U.fogged.value=(s.autoClean?0:1-cleanTime/1.5)*clamp(s.condensation+autoFog)
    U.rain.value=rain;U.film.value=film;U.density.value=s.glassDensity;U.scale.value=s.dropSize
    U.t.value=t; U.quality.value=quality; U.schlick.value=s.reflection; U.repel.value=s.repel
    U.refraction.value=s.refraction;U.glare.value=s.glare;U.roughness.value=s.roughness
    U.dirt.value=s.autoClean?0:1-s.cleanliness; U.transmission.value=s.transmission
    U.day.value=s.day;U.flash.value=s.flash;U.lights.value=s.lights+.68*s.fire
    U.focus.value=['Auto','Glass','Landscape','Manual','Off'].indexOf(s.focus);U.focusD.value=s.distance
    U.frost.value=smooth((-s.glassTemp+2)/12)*(s.snow+.26*s.wet)
    U.level.value=s.level;U.insideLevel.value=s.insideLevel
    U.wet.value=s.wet; U.wind.value=s.wind; U.waves.value=s.waves
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(vp)
    const pos=camera.position
    const exterior=Math.abs(pos.x)>10||Math.abs(pos.z)>7||pos.y>4.01
    count=0
    for(const a of planes){
      const mesh=a.mesh
      a.stamp.visible=false
      if(a.slide){
        if(a.slide==='window'){
          if(s.broken&&!fractureMap)fractureMap=fractureTexture()
          mesh.material.uniforms.broken.value=!!s.broken
          mesh.material.uniforms.damageMap.value=fractureMap
        }
        mesh.position.x=a.center+s[a.slide]*2.5
        mesh.updateMatrixWorld()
        a.box.setFromObject(mesh).expandByScalar(.01)
      }
      if(!frustum.intersectsBox(a.box))continue
      if(exterior&&tmp.subVectors(pos,mesh.position).dot(a.normal)>0)continue
      const dist=a.box.distanceToPoint(pos)
      if(dist>30)continue
      a.rain=rain
      a.lod=1/(1+Math.max(0,dist-1.4)**2*[.26,.126,.082,.056][quality])
      if(a.last!==-1&&t-a.last>13){
        a.size=a.segments=a.tail=0
        a.path.fill(0)
        a.initial=cleanTime<=0
      }
      a.last=t
      a.elapsed+=dt
      if(a.initial||a.elapsed>=1/(dist<3?60:dist<7?28:16)){
        a.step(Math.min(.065,a.elapsed),s)
        a.upload(s,a.elapsed)
        a.elapsed=0
      }else a.stamp.visible=a.stamp.geometry.instanceCount>0
      a.stamp.position.copy(mesh.position).addScaledVector(a.right,-a.w*.5).addScaledVector(a.up,-a.h*.5)
      mesh.material.uniforms.brush.value=a.mark>0
      mesh.material.uniforms.handMap.value=a.mask||null
      count+=a.size
    }
    const target=renderer.getRenderTarget(),alpha=renderer.getClearAlpha()
    renderer.getClearColor(oldColor)
    const auto=renderer.autoClear
    renderer.autoClear=false
    renderer.setRenderTarget(coat)
    renderer.setClearColor(0x000000,0)
    renderer.clear(true,false,false)
    if(count||film>.001) renderer.render(stamps,camera)
    renderer.setRenderTarget(target)
    renderer.autoClear=auto;renderer.setClearColor(oldColor,alpha)
  }
  return {update,count:()=>count,interact}
}
