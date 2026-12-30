import * as T from 'three'
const {sin,cos,PI,pow,random:r,exp,max,min}=Math, V=T.Vector3
const clamp=x=>max(0,min(1,x)),color=x=>new T.Color(x)
const vertexShader=`
varying vec3 ray;
void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}
`
const fragmentShader=`
varying vec3 ray;
uniform sampler2D tex;
uniform vec3 sun,fogColor,zenith,bolt,tint;
uniform vec2 offset;
uniform float light,day,cloud,thickness,darkness,front,haze,height,speed,phase,moon,glare,flash,detail,turb,after;
float noise(vec2 p){vec2 i=floor(p);vec2 u=fract(p); u=u*u*(3.-2.*u);return texture2D(tex,(i+u+.5)/256.).r;}
float fb(vec2 p){
 mat2 a=mat2(1.72,-1.21,1.21,1.72);
 float n=0.,f=.54;
 for(int i=0;i<7;i++){n+=f*noise(p);p=a*p+6.4;f*=.506;if(float(i)>detail+1.5)break;}
 return n;
}
void main(){
 vec3 d=normalize(ray);
 float alt=max(.001,d.y), mu=dot(d,sun),su=max(0.,mu);
 float dusk=exp(-15.*abs(sun.y-.027)), glow=pow(su,6.);
 vec3 sol=mix(vec3(1.,.88,.68),vec3(1.,.38,.128),dusk);
 vec3 horizon=mix(fogColor,mix(vec3(.29,.48,.76),vec3(1.42,.41,.116),dusk*glow)*day,day*.23);
 vec3 sky=mix(horizon,zenith,smoothstep(.02,.74,alt));
 sky+=sol*(.3*glow+glare*.95*pow(su,88.)+36.*smoothstep(.99993,.99998,su))*light*day;
 vec3 md=normalize(vec3(-sun.x+.32,abs(sun.y)*.35+.29,-.93));float ml=max(0.,dot(d,md));
 vec2 mp=vec2(dot(d-md,normalize(cross(md,vec3(0,1,0)))),d.y-md.y)*82.;
 float mf=smoothstep(.05,-.05,length(mp)-1.)*smoothstep(.98,1.,length(mp+vec2(phase*2.,0.)));
 sky+=moon*(1.-day)*vec3(.6,.79,1.)*(mf*4.+.13*pow(ml,390.)+.038*pow(ml,38.));
 vec2 stars=d.xz/(alt+.28)*600.;float bright=texture2D(tex,(floor(stars)+.5)/256.).g;
 sky+=smoothstep(.997,1.,bright)*(1.-day)*min(1.,alt*5.)*.7*max(0.,1.-length(fract(stars)-.5)*2.25);
 // Project the view through multiple independently advected cloud layers.
 vec2 p=d.xz*(height*1.35+.3)/(alt+.086)+offset;
 float warp=noise(p*.63+speed*.06)-.5;
 p+=warp*turb*.93;
 float den=fb(p),sunDen=fb(p+sun.xz*.19+vec2(.08));
 float low=fb(p*1.38+offset*1.7+vec2(4.1,speed*.07));
 float cover=cloud+(front-.5)*(.5+d.z*.4);
 float body=smoothstep(.67-cover*.49,.87-cover*.48,den+.1*warp);
 float scud=smoothstep(.62-cover*.24,.87-cover*.25,low);
 float aa=1.-exp(-max(.01,thickness)*(body*2.85+scud*1.73));
 vec3 dark=mix(vec3(.008,.013,.026),vec3(.062,.093,.141),day);
 vec3 cloudlight=mix(vec3(.042,.058,.095),vec3(1.15,1.23,1.31),day);
 float diffuse=clamp(.64+(den-sunDen)*1.57-.38*body-.19*scud+.3*(1.-den),.03,1.);
 diffuse*=1.-.7*min(1.,darkness*cloud);
 vec3 vapor=mix(dark,cloudlight,diffuse*diffuse);
 vapor+=sol*day*(.08+glow)*(.21+1.56*dusk)*max(.0,.8-body*.49-scud*.57);
 vapor=mix(vapor,dark,scud*.48);
 sky=mix(sky,vapor,aa); sky*=mix(vec3(1.),vec3(1.37,.67,.39),dusk*glow);
 float arc=length(d-bolt);
 sky+=tint*flash*(.021+(.11+.23*low)/(1.+13.*arc*arc)+.42*exp(-arc*6.));
 float shaft=fb(vec2(atan(d.x,d.z)*18.+offset.x,alt*2.9+speed*.1));
 float mist=clamp((.22+haze)*exp(-alt*5.7)+(shaft-.35)*smoothstep(.38,0.,alt)*cloud*1.45,.0,1.);
 sky=mix(sky,fogColor,max(mist,1.-smoothstep(.0,.09,alt)));
 sky+=after*(vec3(.61,.19,.05)*exp(-abs(mu+.743)*177.)+vec3(.16,.37,.66)*exp(-abs(mu+.765)*172.));
 gl_FragColor=vec4(max(sky,0.),1.);
}`
// Strip extrusion takes place in clip coordinates to preserve a fine hot core at any range.
function discharge(scene,s){
 const cap=3200,geo=new T.BufferGeometry(),pos=new Float32Array(cap*18),end=new Float32Array(cap*18),edge=new Float32Array(cap*18)
 for(const [name,ar] of [['position',pos],['other',end],['params',edge]])geo.setAttribute(name,new T.BufferAttribute(ar,3).setUsage(T.DynamicDrawUsage))
 const uni={energy:{value:0},color:{value:new T.Color()}}
 const mesh=new T.Mesh(geo,new T.ShaderMaterial({depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,transparent:true,uniforms:uni,vertexShader:`
 attribute vec3 other,params;varying vec2 v;
 void main(){vec4 a=projectionMatrix*viewMatrix*vec4(position,1.);vec4 b=projectionMatrix*viewMatrix*vec4(other,1.);
 vec2 n=normalize(vec2(b.y*a.w-a.y*b.w,a.x*b.w-b.x*a.w)+vec2(0.00001));v=params.xy;
 a.xy+=n*(params.z*a.w);gl_Position=a;}`,fragmentShader:`
 uniform float energy;uniform vec3 color;varying vec2 v;
 void main(){float r=abs(v.x);vec3 c=color*(.68*exp(-5.*r)+.16*exp(-1.7*r))+vec3(9.)*exp(-r*r*172.);
 gl_FragColor=vec4(c*energy*v.y*(1.-r),1.);}`}))
 mesh.forceSinglePass=true;mesh.renderOrder=1;mesh.frustumCulled=false;geo.setDrawRange(0,0);scene.add(mesh)
 let idx=0
 function segment(a,b,q){
  if(idx>=cap*18)return
  for(let i=0;i<6;i++){const forward=[1,1,0,1,0,0][i],k=[1,-1,1,-1,-1,1][i]
   ;(forward?a:b).toArray(pos,idx);(forward?b:a).toArray(end,idx)
   edge[idx++]=k;edge[idx++]=q;edge[idx++]=k*(forward?1:-1)*(.0048+.021*q)
  }
 }
 function fork(a,b,n,q,level){
  if(idx>=cap*18)return
  if(n<1)return segment(a,b,q)
  const l=a.distanceTo(b),m=a.clone().lerp(b,.42+r()*.16).addScaledVector(new V(r()-.5,r()-.5,r()-.5),l*.37)
  fork(a,m,n-1,q,level); fork(m,b,n-1,q,level)
  if(level<3&&n>2&&r()<s.branches*.43){
   let c=m.clone().addScaledVector(new V(r()-.5,-.18-r()*.39,r()-.5),l*1.24)
   fork(m,c,min(6,n),q*(.45+r()*.33),level+1)
  }
 }
 return {build(dir,d,type){
  const scale=min(530,d),b=dir.clone().multiplyScalar(scale);b.y=0
  const a=b.clone().add(new V((r()-.5)*.23,.45+r()*.22,(r()-.5)*.24).multiplyScalar(scale))
  idx=0
  if(type==='Horizontal'){b.y=scale*.39;b.add(new V(dir.z,0,-dir.x).multiplyScalar(scale*.69));a.y=scale*.28}
  if(type==='Fork')fork(a,b.clone().add(new V(-dir.z,0,dir.x).multiplyScalar(scale*.31)),7,.65,0)
  if(type==='Horizon')a.y*=.48
  if(!['Sheet','Cloud'].includes(type))fork(a,b,8,1,0)
  for(const key in geo.attributes)geo.attributes[key].needsUpdate=true
  geo.setDrawRange(0,idx/3)
 },set(value){uni.color.value.set(s.boltColor);uni.energy.value=value;mesh.visible=true;geo.setDrawRange(0,value>.01?idx/3:0)}}
}
export function makeSky(scene,s,camera,sound){
 const data=new Uint8Array(256*256*2);for(let i=0;i<data.length;i++)data[i]=r()*256
 const tex=new T.DataTexture(data,256,256,T.RGFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 const u={};for(let key of 'tex sun fogColor zenith bolt tint offset light day cloud thickness darkness front haze height speed phase moon glare flash detail turb after'.split(' '))u[key]={value:0}
 u.tex.value=tex;u.bolt.value=s.boltDir;u.sun.value=s.sunDir;u.offset.value=new T.Vector2();u.zenith.value=color(0);u.tint.value=color(0);u.fogColor.value=s.skyColor
 const mesh=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:u,depthWrite:false,side:T.BackSide}))
 mesh.renderOrder=999;mesh.frustumCulled=false;scene.add(mesh)
 const hemi=new T.HemisphereLight(0xdeedff,0x8a8175),sun=new T.DirectionalLight(),bolt=new T.DirectionalLight()
 scene.add(hemi,sun,bolt)
 for(let l of [sun,bolt]){l.castShadow=true;Object.assign(l.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:95});l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.00027;l.shadow.normalBias=.024;l.shadow.autoUpdate=false;l.shadow.needsUpdate=true}
 const channel=discharge(scene,s),dir=new V(),zen=color(0x388cd0),deep=color(0x071327),grey=color(0x5b708b),warm=color(0xffaf77),base=color(0xb4d2eb),storm=color(0x778fa8),night=color(0x11213a),blue=color(0xbedaff)
 let age=2,next=9,pulses=0,amps=0,lastShadow=-100,lastTime=-1
 function strike(manual=false,forcedDistance,forcedType){
  camera.getWorldDirection(dir);const angle=Math.atan2(dir.x,-dir.z)+(manual?(r()-.5)*.45:(r()-.5)*(r()<.55?1.8:6.28))
  dir.set(sin(angle),0,-cos(angle))
  const d=forcedDistance??(min(s.minDist,s.maxDist)+r()*Math.abs(s.maxDist-s.minDist))
  const type=forcedType||(s.kind!=='Mixed'?s.kind:manual?'Fork':r()<s.cloudChance?(r()<.5?'Sheet':'Cloud'):['Fork','Ground','Horizontal','Horizon','Ground'][Math.floor(r()*5)])
  s.boltDir.copy(dir);s.boltDir.y=.26;s.boltDir.normalize();bolt.position.copy(dir);bolt.position.y=.68;bolt.position.multiplyScalar(36);bolt.shadow.needsUpdate=true
  channel.build(dir,d,type);amps=s.intensity*min(2,1.5/(.65+d/2450))*(type==='Horizon'?.34:type==='Sheet'?.6:1)
  pulses=r()<s.repeat?1+(r()<.3?1:0):0;age=0
  sound.thunder(d,angle,type)
  next=60*(.55+r()*.9)/max(.01,s.frequency)
 }
 function update(dt,t){
  if(s.enabled&&s.frequency>0){next=min(next,81/s.frequency);if((next-=dt)<=0)strike()}
  const a=age/s.duration
  let energy=exp(-a*16)+.19*exp(-a*4)
  for(let i=1;i<=pulses;i++)if(a>.19*i)energy+=.81*exp(-23*(a-.19*i))
  s.flash= s.flashes==='Off'?0:amps*(s.flashes==='Reduced'?.11*exp(-a*4):energy);age+=dt
  channel.set(Math.pow(s.flash,.71)*1.45);bolt.intensity=s.flash*2.72;bolt.color.set(s.boltColor)
  let h=(s.time-6.75)*PI/13,el=sin(h),dusk=exp(-pow((el-.085)*6,2))
  s.sunDir.set(-.30*cos(h)-.16,el,cos(h)-.27).normalize()
  s.day=clamp((el+.205)*3.05)
  let pollution=clamp(s.cloud*s.darkness*.96),day=s.day
  s.skyColor.copy(base).lerp(storm,pollution).lerp(warm,dusk*.47*(1-pollution*.72)).lerp(night,1-day)
  s.skyColor.r+=s.flash*.13;s.skyColor.g+=s.flash*.17;s.skyColor.b+=s.flash*.25
  scene.fog.color.copy(s.skyColor);scene.fog.density=(.00078+.015*s.fog*s.fog+.004*s.rain*s.rain+.0018*s.fog)/s.visibility
  u.zenith.value.copy(zen).lerp(grey,pollution).lerp(deep,1-day)
  u.offset.value.x-=s.wx*dt*s.cloudSpeed*.033;u.offset.value.y-=s.wz*dt*s.cloudSpeed*.033
  u.tint.value.copy(bolt.color)
  const values={cloud:s.cloud,light:s.sun,day,height:s.cloudHeight,thickness:s.thickness,darkness:s.darkness,front:s.front,haze:s.fog,speed:t*.14*s.cloudSpeed,phase:s.phase,moon:s.moon,glare:s.glare,flash:s.flash,detail:s.quality,turb:s.turbulence,after:s.wet*(1-s.cloud)*day*.36}
  for(let k in values)u[k].value=values[k]
  sun.position.copy(s.sunDir).multiplyScalar(38);sun.position.y=max(4,Math.abs(sun.position.y))
  sun.color.set(0xfff5e3).lerp(warm,dusk).lerp(blue,1-day)
  sun.intensity=day*(2.55-2.31*pollution)*s.sun+(.13*s.moon*s.phase)*(1-day)
  hemi.color.set(0xe3efff).lerp(blue,pollution*.7).lerp(warm,dusk*.17)
  hemi.intensity=(.13+.09*s.moon*(1-pollution)+day*(1.33-.59*pollution)+s.flash*.98)
  if(t-lastShadow>.75||Math.abs(lastTime-s.time)>.15){lastTime=s.time;lastShadow=t;sun.shadow.needsUpdate=true}
 }
 return {update,strike,hemi,sun,bolt,mesh,soon(){next=min(next,1.5+r()*4)}}
}
