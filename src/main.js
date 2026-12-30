import * as T from 'three'
import {graphics} from './render.js'
import {makeSound} from './sound.js'
import {state,weather,defaults} from './weather.js'
import {walker} from './walk.js'
import {interfaceUI,storage} from './ui.js'
const $=id=>document.getElementById(id)
async function boot(){
 const s=state(),store=await storage()
 const previous=store.records.settings
 if(previous)for(let k of Object.keys(defaults))if(typeof previous[k]===typeof defaults[k])s[k]=previous[k]
 s.wake=s.audioOnly=s.cinema=s.free=false
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){s.flashes='Off';s.head=false}
 const canvas=$('world')
 let paused=false
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;$('loading').hidden=false;$('prepare').textContent='Restoring graphics…'})
 canvas.addEventListener('webglcontextrestored',()=>location.reload())
 const camera=new T.PerspectiveCamera(s.fov,innerWidth/innerHeight,.035,1800)
 camera.rotation.order='YXZ'
 const sound=makeSound(s,camera),w=weather(s)
 if(s.cycle)w.cycle(s.cycle)
 const g=graphics(canvas,camera,s,sound)
 const player=walker(s,camera,g);player.place(0)
 const ui=interfaceUI(s,camera,g,w,player,sound,store)
 let last=0,t=0
 const app={s,camera,g,w,player,ui,sound,store}
 function frame(now){
  if(paused)return
  const ms=last?Math.max(1,now-last):16,dt=Math.min(.086,ms*.001)
  if(s.lowPower&&ms<47&&!g.capture)return
  last=now;t+=dt
  if(s.env===5&&!s.free&&Math.max(Math.abs(camera.position.x),Math.abs(camera.position.z))>18.65)player.place(0)
  w.update(dt,t);player.update(dt,t);ui.update(now);sound.update(dt,t)
  if(!document.hidden&&(!s.audioOnly&&!ui.sleeping||g.capture)){
   g.render(dt,t)
   if(g.capture){g.capture();g.capture=null}
   if(ms<2000)g.measure(ms)
  }else if(s.audioOnly&&!document.hidden){g.sky.update(dt,t)}
 }
 const test=new URLSearchParams(location.search).has('inspect')
 if(test){Object.assign(window,{room:app,advance:frame})}
 function tick(now){frame(now);if(!test)requestAnimationFrame(tick)}
 document.addEventListener('visibilitychange',()=>last=0)
 $('prepare').textContent='Lighting the house'
 requestAnimationFrame(now=>{
  try{tick(now);$('loading').hidden=true;document.body.dataset.ready='1'}catch(e){fail(e)}
 })
}
function fail(e){
 console.error(e);$('loading').hidden=false;$('prepare').textContent='Could not open the scene. Enable WebGL 2 in Chrome, then reload. '+e.message
}
boot().catch(fail)
