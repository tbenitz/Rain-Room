import * as T from 'three'
const vert=`
attribute vec4 seed;
uniform float t,fall,breeze,variation,rain,dropSize,day,flash,door,opening,ice,snow,splash,level,daylight;
uniform vec2 shift,drift;
uniform sampler2D terrain;
varying vec3 alphaUV;
varying vec3 tint;
varying vec3 wp;
float ground(vec2 p){
 float h=texture2D(terrain,p/96.+.5).r;
 if(abs(p.x)<10.0&&p.y>-10.&&p.y<-7.)h=0.;
 if(abs(p.x)<10.05&&abs(p.y)<7.05)h=4.04;
 if(p.x>5.&&p.x<10.1&&p.y>-10.1&&p.y<-7.)h=3.56;
 return max(h,level);
}
void main(){
 float flake=step(seed.w,snow);
 float hail=step(1.01-ice,seed.w);
 float nearfield=step(.41,fract(seed.z*71.47));
 float span=mix(66.,31.,nearfield);
 float speed=(.77+.4*fract(seed.w*831.))*mix(1.,.197,flake);
 vec3 p;
 p.xz=mod(seed.xy*span+shift-cameraPosition.xz+span*.5,span)-span*.5+cameraPosition.xz;
 p.xz+=flake*vec2(sin(t+seed.z*350.),cos(t*1.123+seed.x*95.))*.39;
 float h=ground(p.xz);
 float phase=fract(seed.z-fall*speed/19.);
 p.y=phase*19.+max(-.6,cameraPosition.y-10.);
 vec3 vel=vec3(drift.x,-speed*9.,drift.y);
 float alpha=(.24+.64*seed.w)*mix(.68,1.,nearfield);
 float size=(.0031+.0030*seed.w)*dropSize;
 vec3 eye=normalize(cameraPosition-p);
 vec3 right=normalize(cross(eye,vel));
 vec3 motion=vel*(.015+.020*seed.z);
 if(flake+hail>.5){
  motion=normalize(cross(right,eye))*size*4.2;
  size*=2.2;alpha*=1.46;
 }
 if(breeze>.5){
  float age=fract(seed.z+t*(2.6+seed.w*1.6));
  p.y=h+.004+(age-age*age)*(.13+.36*hail)*seed.w*dropSize;
  p.xz+=age*(drift*.012+vec2(seed.z-.5,seed.w-.5)*.21);
  motion=vec3(.001,.019+.033*hail,.0);
  size*=1.38;
  alpha*=(1.-age)*splash*1.34*(1.-flake);
  if((abs(p.x)<10.1&&abs(p.z)<7.1)||(p.x>5.&&p.x<10.2&&p.z>-10.2&&p.z<-7.))alpha=0.;
 }else if(p.y<h){
  // A ray can reach the interior only after passing through the clear part of an opening.
  float along=(p.z+7.)/max(.01,drift.y);
  float x0=p.x-along*drift.x, y0=p.y-along*vel.y;
  bool allowed=(x0>.04&&x0<door*2.5-.03&&y0<3.86)||(x0> -4.96&&x0<-5.+opening*2.5-.03&&y0>1.04&&y0<2.96);
  if(!allowed||along<0.||along>.36||p.y<.04||drift.y<.2||abs(p.z)>7.||abs(p.x)>10.)alpha=0.;
 }
 float dist=distance(cameraPosition,p);
 float width=max(size,.00064*dist);
 alpha*=smoothstep(.36,1.94,dist)*clamp(size/width,.2,1.)*(1.-smoothstep(.38,.51,length(p.xz-cameraPosition.xz)/span));
 wp=p+right*position.x*width+motion*position.y;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 alphaUV=vec3(position.xy,alpha);
 tint=vec3(.55,.69,.83)*(.41+.68*day)+.35*daylight*vec3(1.,.63,.27)+vec3(.61,.86,1.)*flash;
}`
const frag=`
uniform float door,opening;
varying vec3 alphaUV,tint,wp;
void main(){
 if(alphaUV.z<.003)discard;
 if(wp.y<4.04&&abs(wp.x)<10.&&abs(wp.z)<7.){
  if(wp.z> -3.||wp.y<.02||(door<.01&&opening<.01))discard;
 }
 float a=alphaUV.z*(1.-abs(alphaUV.x))*(1.-alphaUV.y*alphaUV.y);
 gl_FragColor=vec4(tint,a*.67);
}`
export function makeRain(scene,s,camera,land){
 const group=new T.Group();scene.add(group)
 const texels=new Float32Array(256*256),map=new T.DataTexture(texels,256,256,T.RedFormat,T.FloatType)
 const uniforms={terrain:{value:map},shift:{value:new T.Vector2()},drift:{value:new T.Vector2()}}
 for(const k of 't fall variation rain dropSize day flash door opening ice snow splash level daylight'.split(' '))uniforms[k]={value:0}
 function make(pool,splash){
  let geo=new T.InstancedBufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0, 1,-1,0, -1,1,0, 1,1,0],3))
  geo.setIndex([0,1,2,1,3,2])
  let seeds=new Float32Array(pool*4)
  for(let i=0;i<seeds.length;i++)seeds[i]=Math.random()
  geo.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4))
  let shader=new T.ShaderMaterial({uniforms:{...uniforms,breeze:{value:+splash}},vertexShader:vert,fragmentShader:frag,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
  let mesh=new T.Mesh(geo,shader);mesh.renderOrder=2;mesh.frustumCulled=false;group.add(mesh)
  return geo
 }
 const rain=make(64000,false),splashes=make(16500,true)
 let env=-1
 return {group,get count(){return rain.instanceCount+splashes.instanceCount},update(dt,t){
  if(env!==s.env){env=s.env;for(let z=0;z<256;z++)for(let x=0;x<256;x++)texels[z*256+x]=land.height((x-127.5)*.375,(z-127.5)*.375);map.needsUpdate=true}
  const u=uniforms
  const snow=s.precip==='Snow'?1:s.precip==='Sleet'?.46:0
  const ice=s.precip==='Hail'?1:s.precip==='Sleet'?.31:0
  const n=Math.floor([9200,19300,26200,32000][s.quality]*s.rain*s.density*(1-.49*snow))
  rain.instanceCount=n;splashes.instanceCount=s.splash===0?0:Math.floor(n*.24)
  group.children.forEach(o=>o.visible=n>0)
  let angle=s.rainHeading*Math.PI/180,co=Math.cos(angle),si=Math.sin(angle)
  u.drift.value.set(s.wx*co+s.wz*si,s.wz*co-s.wx*si).multiplyScalar(16*s.angle)
  u.shift.value.addScaledVector(u.drift.value,dt*s.speed)
  u.fall.value+=dt*s.speed*9
  let values={t,day:s.day,daylight:Math.max(0,s.sunDir.y)*(1-s.cloud),rain:s.rain,dropSize:s.dropSize,level:s.level,door:s.door,opening:s.window,flash:s.flash,snow,ice,splash:s.splash}
  for(let k in values)u[k].value=values[k]
 }}
}
