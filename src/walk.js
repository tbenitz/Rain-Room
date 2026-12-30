import * as T from 'three'
import {views} from './weather.js'
const {min,max,sin,cos,exp,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x))
export function walker(s,camera,g){
 let view=0,yaw=0,pitch=0,idle=true,step=0,cinema=0,lastCinema=false,vel=new T.Vector3(),p=camera.position
 const keys=new Set(),joy={x:0,y:0},dir=new T.Vector3(),look=new T.Vector3()
 const path=[new T.Vector3(-.72,1.37,.13),new T.Vector3(-.23,1.5,-1.94),new T.Vector3(-1.22,1.42,-4.12),new T.Vector3(-1.22,1.53,-6.74),new T.Vector3(.98,1.56,-5.72),new T.Vector3(1.71,1.52,-3.5),new T.Vector3(1.1,1.32,-1.08)]
 const tour=new T.CatmullRomCurve3(path,true)
 function place(index,custom){
  const v=custom??views[index];view=index;vel.set(0,0,0);idle=true;s.cinema=false
  p.fromArray(v,1);camera.lookAt(...v.slice(4));yaw=camera.rotation.y;pitch=camera.rotation.x
  s.free=[12,13].includes(index);camera.updateMatrixWorld()
 }
 function turn(dx,dy){
  s.cinema=false;yaw-=dx*.0033*s.sensitivity;pitch=clamp(pitch-dy*.0033*s.sensitivity,-1.551,1.551)
 }
 function can(x,z){
  if(Math.abs(x)>43||Math.abs(z)>43)return false
  if(g.land.canWalk&&!g.land.canWalk(x,z))return false
  const cross=x>.15&&x<2.5*s.door-.15
  if((Math.abs(x)<10.14&&((Math.abs(z+7)<.13&&!cross)||Math.abs(z-7)<.13))||(Math.abs(z)<7.14&&Math.abs(Math.abs(x)-10)<.13))return false
  for(let [a,b,c,d] of g.house.colliders){
   a-=.108;b+=.108;c-=.108;d+=.108
   if(x>a&&x<b&&z>c&&z<d&&!(p.x>a&&p.x<b&&p.z>c&&p.z<d))return false
  }
  return true
 }
 function stand(){
  if(!s.free&&idle){
   if(view===0||view===1)p.set(-1.72,s.eye,-.07)
   if(view===7)p.set(6.1,s.eye,2.53)
   if(view===2)p.set(3.47,s.eye,-5.43)
  }
  idle=false;view=-1
 }
 function update(dt,t){
  const horiz=+(keys.has('d'))-keys.has('a')+joy.x,forward=+(keys.has('w'))-keys.has('s')-joy.y,up=s.free?(+keys.has(' ')-keys.has('q')):0
  const moving=Math.abs(horiz)+Math.abs(forward)+Math.abs(up)>.04
  if(moving){s.cinema=false;stand()}
  if(s.cinema){
   if(!lastCinema)cinema=0
   cinema=(cinema+dt/104)%1
   tour.getPointAt(cinema,p);camera.lookAt(-2.88+sin(cinema*2*PI)*2.2,1.47+.43*sin(t*.062),-10)
   yaw=camera.rotation.y;pitch=camera.rotation.x;idle=false;view=-1
  }else{
   if(keys.has('arrowleft'))turn(-dt*360,0)
   if(keys.has('arrowright'))turn(dt*360,0)
   if(keys.has('arrowup'))turn(0,-dt*330)
   if(keys.has('arrowdown'))turn(0,dt*330)
   let speed=s.walk*(keys.has('shift')?2:1),i=s.free?pitch:0
   dir.set(cos(yaw)*horiz-sin(yaw)*forward*cos(i),up+sin(i)*forward,-sin(yaw)*horiz-cos(yaw)*forward*cos(i)).clampLength(0,1).multiplyScalar(speed)
   vel.lerp(dir,1-exp(-dt*13));let n=Math.ceil(vel.length()*dt/.07)||1
   for(let j=0;j<n;j++){
    let x=p.x+vel.x*dt/n,z=p.z+vel.z*dt/n
    if(s.free){p.set(clamp(x,-95,95),clamp(p.y+vel.y*dt/n,-.5,80),clamp(z,-95,95))}
    else if(!idle){if(can(x,p.z))p.x=x;if(can(p.x,z))p.z=z}
   }
   if(!s.free&&!idle){
    let height=Math.abs(p.x)<10&&p.z>-10.63&&p.z<7?-clamp((-p.z-10)/.63,0,1)*.38:g.land.height(p.x,p.z)
    step+=dt*vel.length()*3.7
    p.y+=(height+s.eye+(s.head?sin(step)*min(1,vel.length())*.022:0)-p.y)*(1-exp(-dt*12))
   }
   camera.rotation.set(pitch+s.vibration*.003*sin(t*52),yaw,0,'YXZ')
  }
  lastCinema=s.cinema;camera.updateMatrixWorld()
 }
 function closest(){
  camera.getWorldDirection(look)
  let best=1.98,entry
  for(let a of g.house.actions){
   if(a.label.startsWith('Place '))return a
   dir.set(a.x,a.y,a.z).sub(p)
   let len=dir.length(),angle=look.dot(dir.normalize())
   if(angle<-.1&&len>.92||len>2.43)continue
   if(idle&&[0,1,2,7].includes(view)&&['couch','bed','bench'].includes(a.id))continue
   let score=len*(1.22-angle*.53)
   if(score<best){best=score;entry=a}
  }
  return entry
 }
 function save(name){return [name,...p.toArray(),...camera.getWorldDirection(dir).add(p).toArray()]}
 function release(){keys.clear();joy.x=joy.y=0}
 return {keys,joy,turn,place,update,stand,save,closest,release,get view(){return view}}
}
