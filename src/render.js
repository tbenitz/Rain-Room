import * as T from 'three'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {makeHouse} from './house.js'
import {makeLandscape} from './landscape.js'
import {makeGlass} from './glass.js'
import {makeSky} from './sky.js'
import {makeRain} from './rain.js'

const vertexShader=`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`
const fragmentShader=`
varying vec2 v;
uniform sampler2D src;
uniform vec2 pixel;
uniform float exposure,fade,warmth,glow,time,under,quality;
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 aa(vec2 uv){
 vec3 m=texture2D(src,uv).rgb;
 vec3 a=texture2D(src,uv+pixel*.5).rgb,b=texture2D(src,uv-pixel*.5).rgb,
 c=texture2D(src,uv+pixel*vec2(.5,-.5)).rgb,d=texture2D(src,uv+pixel*vec2(-.5,.5)).rgb;
 float lo=min(min(luma(a),luma(b)),min(luma(c),luma(d))),hi=max(max(luma(a),luma(b)),max(luma(c),luma(d)));
 if(hi-lo>max(.04,hi*.16)){
  vec2 dir=vec2(luma(a+d-b-c),luma(b+d-a-c));
  dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.07*hi+.018),vec2(-3.),vec2(3.))*pixel;
  vec3 e=.5*(texture2D(src,uv+dir*.265).rgb+texture2D(src,uv-dir*.265).rgb);
  return mix(m,e,.46);
 }
 return m;
}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 vec2 uv=v+under*.004*vec2(sin(v.y*38.+time*1.8),cos(v.x*31.+time));
 vec3 c=quality<.5?texture2D(src,uv).rgb:aa(uv);
 if(glow>.0){
  vec3 a=textureLod(src,uv,3.).rgb,b=textureLod(src,uv,5.).rgb;
  c+=glow*(max(a-.55,0.)*.38+max(b-.38,0.)*.37);
 }
 c*=mix(vec3(.82,.98,1.22),vec3(1.19,1.,.78),warmth);
 c=mix(c,c*vec3(.21,.56,.58)+vec3(.005,.048,.063),under);
 c=aces(max(c,0.)*exposure*(1.02-.49*dot(v-.5,v-.5)));
 c=pow(c,vec3(.454545));
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.545)-.5)/255.;
 gl_FragColor=vec4(c*fade,1.);
}`
export function graphics(canvas,camera,s,sound){
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance',stencil:false})
 const scene=new T.Scene(),home=new T.Scene(),world=new T.Group(),glassScene=new T.Scene()
 scene.fog=new T.FogExp2(0x7193b5,.0028)
 scene.add(home,world);home.name='home'
 renderer.autoClear=false;renderer.info.autoReset=false;renderer.shadowMap.type=T.PCFShadowMap
 let probe,probeRequested=false
 function updateProbe(){
  if(!probeRequested&&s.quality>=2&&type===T.HalfFloatType){
   probeRequested=true
   new RGBELoader().load(window.roomFiles?.['misty_pines_1k.hdr']||'./assets/light/misty_pines_1k.hdr',tex=>{
    tex.mapping=T.EquirectangularReflectionMapping;probe=tex
   },undefined,()=>{ console.warn('HDR image unavailable. Keeping the dynamic sky lighting.') })
  }
  scene.environment=home.environment=s.quality>=2&&probe?probe:null
  scene.environmentIntensity=home.environmentIntensity=.025+.19*s.day*(1-.45*s.cloud)
 }
 const sky=makeSky(scene,s,camera,sound)
 sky.update(0,0)
 const house=makeHouse(home,s,camera)
 const land=makeLandscape(world,s,camera,scene)
 const rain=makeRain(scene,s,camera,land)
 const type=renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
 const settings={type,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter}
 const bg=new T.WebGLRenderTarget(1,1,{...settings,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
 const mix=new T.WebGLRenderTarget(1,1,settings),mirror=new T.WebGLRenderTarget(1,1,{type})
 const maps={background:bg.texture,depth:bg.depthTexture,reflection:mirror.texture,matrix:new T.Matrix4(),wall:new T.Vector3()}
 const glass=makeGlass(glassScene,s,camera,maps)
 const quad=(uniforms,fragmentShader,depth=false)=>new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,depthTest:depth,depthWrite:depth,depthFunc:T.AlwaysDepth}))
 const copy=quad({src:{value:bg.texture},z:{value:bg.depthTexture}},`varying vec2 v;uniform sampler2D src,z;void main(){gl_FragColor=texture2D(src,v);gl_FragDepth=texture2D(z,v).x;}`,true)
 const u={src:{value:mix.texture},pixel:{value:new T.Vector2()}}
 for(let k of ['under','time','exposure','warmth','glow','fade','quality'])u[k]={value:0}
 const post=quad(u,fragmentShader),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 let frame=0,scale=1,lastMirror=-10,lastEye=new T.Vector3(),norm=new T.Vector3(),dir=new T.Vector3(),up=new T.Vector3(),cam=new T.PerspectiveCamera(),lastLook=new T.Quaternion()
 const aux=[sky.hemi,sky.sun,sky.bolt].map(l=>{const a=l.clone();a.castShadow=false;home.add(a);return a})
 const lights=[sky.hemi,sky.sun,sky.bolt];aux.forEach(a=>a.visible=false)
 const stats={fps:0,ms:0,calls:0,triangles:0,glass:0,drops:0,mirror:0,sky:0,scale:1}
 function reflect(t){
  camera.getWorldDirection(dir)
  const p=camera.position,dx=Math.abs(dir.x),dy=dir.y,dz=Math.abs(dir.z)
  norm.set(0,0,0)
  if(dy>Math.max(dx,dz)*.84)norm.y=1
  else if(dx>dz)norm.x=Math.sign(dir.x);else norm.z=Math.sign(dir.z)||1
  let distance=(norm.y?4:norm.x?10:7)-p.dot(norm)
  if(distance<0||Math.abs(p.x)>10.02||Math.abs(p.z)>7.02||p.y>4.03||!s.reflection){maps.wall.set(0,0,0);return}
  if(t-lastMirror<[.24,.13,.072,.043][s.quality]&&norm.equals(maps.wall)&&p.distanceToSquared(lastEye)<.006&&camera.quaternion.angleTo(lastLook)<.09&&s.flash<.05)return
  lastMirror=t;lastEye.copy(p);lastLook.copy(camera.quaternion);maps.wall.copy(norm)
  cam.position.copy(p).addScaledVector(norm,distance*2)
  cam.up.copy(up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(norm))
  cam.lookAt(dir.reflect(norm).add(cam.position));cam.fov=Math.min(120,camera.fov*1.14);cam.near=Math.max(.045,distance*.79);cam.far=55;cam.aspect=camera.aspect
  cam.updateProjectionMatrix();cam.updateMatrixWorld();maps.matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  aux.forEach((a,i)=>{a.visible=true;a.color.copy(lights[i].color);a.intensity=lights[i].intensity;a.position.copy(lights[i].position)})
  renderer.setRenderTarget(mirror);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(home,cam)
  aux.forEach(a=>a.visible=false)
 }
 let lastQ=-1
 function size(){
  const q=s.quality
  if(q!==lastQ){lastQ=q;scale=1;sky.sun.shadow.needsUpdate=sky.bolt.shadow.needsUpdate=true}
  const d=Math.min([950,1400,1900,2560][q]/innerWidth,devicePixelRatio)*s.resolution*(s.adaptive?scale:1)
  let w=Math.max(240,Math.round(innerWidth*d)),h=Math.max(140,Math.round(innerHeight*d))
  if(w!==canvas.width||h!==canvas.height){
   renderer.setSize(w,h,false);mix.setSize(w,h);bg.setSize(w,h);u.pixel.value.set(1/w,1/h);lastMirror=-10
  }
  let n=Math.ceil(w*[.27,.4,.54,.68][q]*s.mirrorQuality);mirror.setSize(n,Math.round(n*h/w))
  if(camera.fov!==s.fov||camera.aspect!==innerWidth/innerHeight){camera.fov=s.fov;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
  stats.scale=d
 }
 function render(dt,t){
  renderer.info.reset();size()
  const p=camera.position,sh=s.shadows&&s.quality>=1
  if(renderer.shadowMap.enabled!==sh){renderer.shadowMap.enabled=sh;sky.bolt.shadow.needsUpdate=sky.sun.shadow.needsUpdate=sh}
  camera.updateMatrixWorld()
  let now=performance.now()
  sky.update(dt,t);updateProbe();stats.sky=performance.now()-now
  let bulbs=s.lights;if(s.outage)s.lights=0
  house.update(dt,t);land.update(dt,t);rain.update(dt,t)
  frame++
  now=performance.now()
  reflect(t)
  rain.group.visible=false
  land.reflect(renderer,camera)
  rain.group.visible=true
  stats.mirror=performance.now()-now
  glass.update(dt,t,renderer)
  renderer.setRenderTarget(bg);renderer.clear();renderer.render(scene,camera)
  renderer.setRenderTarget(mix);renderer.clear();renderer.render(copy,ortho);renderer.render(glassScene,camera)
  u.under.value=+(p.y<(Math.abs(p.x)<10&&Math.abs(p.z)<7&&p.y<4?s.insideLevel:s.level))
  u.time.value=t;u.exposure.value=s.exposure*(1+.23*(1-s.day))/(1+.25*s.flash)
  u.glow.value=s.bloom;u.warmth.value=s.warmth;u.fade.value=s.fade;u.quality.value=s.quality
  renderer.setRenderTarget(null);renderer.render(post,ortho)
  s.lights=bulbs
  stats.calls=renderer.info.render.calls;stats.triangles=renderer.info.render.triangles;stats.drops=rain.count;stats.glass=glass.count()
 }
 let windowMs=0,count=0
 function measure(ms){
  windowMs+=ms;count++
  if(windowMs>2100&&count>=5){
   stats.ms=windowMs/count;stats.fps=1000/stats.ms;windowMs=count=0
   if(s.adaptive)scale=Math.max(.56,Math.min(1,scale+(stats.fps<26?-.09:stats.fps>49?.045:0)))
  }
 }
 return {render,measure,scene,sky,house,land,glass,rain,stats,renderer}
}
