// Deterministic invariants for the state integrator. No graphics context is needed.
import assert from 'node:assert/strict'
import {flightTime} from './src/sound.js'
import {state,weather,presets,views,envs} from './src/weather.js'
const s=state(), w=weather(s)
assert.equal(presets.length,28)
assert.equal(views.length,19)
assert.equal(envs.length,8)
for(const m of [100,500,1000,2000,5000,10000]){
 const t=flightTime(m,20)
 assert(Math.abs(t-m/343)<.05)
 assert(flightTime(m,-10)>t&&flightTime(m,32)<t)
}
for(const p of presets){
 w.apply(p)
 for(let n=0;n<92;n++)w.update(1/30,n/30)
 assert.equal(s.name,p.name)
 assert(Math.abs(s.rain-p.rain)<.00001)
}
Object.assign(s,{doorOpen:false,windowOpen:false,level:2,sealed:true,flood:'Hold',insideLevel:-.1})
let run=sec=>{for(let i=0;i<sec*30;i++)w.update(1/30,i/30)}
run(6)
assert(s.insideLevel<0)
s.doorOpen=true;run(8)
assert(s.insideLevel>1.85)
s.flood='Drain';s.flow=.5;run(15)
assert(s.level===-.65&&s.insideLevel<0)
s.doorOpen=false;run(2);assert(s.door===0)
s.damage=true;w.gust();run(1);assert(s.broken)
s.damage=false;run(1);assert(!s.broken)
w.cycle(5);run(303)
assert.equal(s.cycle,0)
w.cycle(-1)
s.timeScale=60
s.flood='Natural'
let peak=0,low=1
for(let i=0;i<8*3600*30;i++){
 w.update(1/30,i/30)
 peak=Math.max(peak,s.rain);low=Math.min(low,s.rain)
 if(i%100===0){
  for(const k of ['wet','snow','wind','cloud','fog','rain'])assert(s[k]>=0&&s[k]<=1,k)
  assert(s.level>=-.65&&s.level<=6)
  assert(s.time>=0&&s.time<24)
  for(const v of Object.values(s))if(typeof v==='number')assert(Number.isFinite(v))
 }
}
assert(peak>.7&&low<.05)
console.log('Timing, presets, damage, water, storm cycle and 864,000 weather steps passed.')
