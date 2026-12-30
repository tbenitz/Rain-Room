// The animation and hardware audio clocks run independently. Schedule the wavefronts
// directly on the audio clock, including the extra distance to later channel sections.
const R=Math.random, clamp=x=>Math.max(0,Math.min(1,x))
export const flightTime=(metres,celsius=20)=>metres/(331.3+.606*celsius)
export function makeSound(s,camera){
 let ctx,master,limiter,room,fx,music,noise,liquid,serial=0,wasBroken=false,voices=0,pulse=0,loadState=0
 const bed={},samples={},queue=[],bus={},history=[]
 const keys='rain roof window wind forest water crack bass roll fire wildlife room music'.split(' ')
 const distance=(x,y,z)=>Math.hypot(camera.position.x-x,camera.position.y-y,camera.position.z-z)
 const gain=(value,to)=>{const g=ctx.createGain();g.gain.value=value;if(to)g.connect(to);return g}
 const tune=(param,value,time=.22)=>param.setTargetAtTime(value,ctx.currentTime,time)
 function pan(x,z){let yaw=camera.rotation.y;return Math.sin(Math.atan2(x-camera.position.x,camera.position.z-z)+yaw)}
 function tone(freq,q,kind='bandpass'){let f=ctx.createBiquadFilter();f.type=kind;f.frequency.value=freq;f.Q.value=q;return f}
 function source(buffer,rate=1,loop=false){
  let a=ctx.createBufferSource();a.buffer=buffer;a.playbackRate.value=rate;a.loop=loop;return a
 }
 function randomBuffer(sec,ch,decay){
  const a=ctx.createBuffer(ch,ctx.sampleRate*sec,ctx.sampleRate)
  for(let j=0;j<ch;j++){
   let b=a.getChannelData(j)
   for(let i=0;i<b.length;i++)b[i]=(R()*2-1)*(decay?Math.pow(1-i/b.length,decay):1)
  }return a
 }
 async function load(name){
  try{
   const url=window.roomFiles?.[name+'.ogg']||'./assets/audio/'+name+'.ogg'
   let b=await (await fetch(url)).arrayBuffer()
   const buffer=samples[name]=await ctx.decodeAudioData(b)
   ++loadState
   if(!bus[name])return
   const a=source(buffer,.95+.075*R(),true),p=ctx.createStereoPanner(),f=tone(6000,.15,'lowpass'),g=gain(0,bus[name])
   a.connect(f).connect(p).connect(g);a.start(0,R()*buffer.duration)
   bed[name]={a,p,f,g}
  }catch(err){console.warn('Audio unavailable',name,err)}
 }
 function start(){
  if(ctx){if(ctx.state==='suspended')ctx.resume();return}
  const c=ctx=new AudioContext({latencyHint:'playback'})
  c.resume();limiter=c.createDynamicsCompressor();limiter.threshold.value=-12;limiter.knee.value=12;limiter.ratio.value=9;limiter.attack.value=.005;limiter.release.value=.26
  limiter.connect(c.destination);master=gain(0,limiter)
  for(const k of keys)bus[k]=gain(s['vol_'+k],master)
  room=c.createConvolver();room.buffer=randomBuffer(3.8,2,4);fx=gain(.27,master);room.connect(fx)
  noise=randomBuffer(3.1,1);liquid=randomBuffer(6.9,2)
  for(const n of ['thunder','rain','window','roof','thunder2','forest','water','wind','rolling'])load(n)
  for(let [k,f,q] of [['room',190,1.4],['fire',510,.33],['rain',2600,.3],['wind',215,1.2],['water',910,.3]]){
   let a=source(liquid,1+R()*.38,true),b=tone(f,q),g=gain(0,bus[k])
   a.connect(b).connect(g);a.start(0,R()*5);bed[k+'Base']={a,g,f:b}
  }
  update(.01,0)
 }
 function play(a,key,at,dur,volume,panning,filter,reverb=0,attack=.004,offset=0,hold=0){
  if(voices>=130||volume<.00002)return
  const g=gain(0),p=ctx.createStereoPanner()
  p.pan.value=Math.max(-1,Math.min(1,panning))
  if(filter)a.connect(filter).connect(g);else a.connect(g)
  const v=g.gain
  v.setValueAtTime(0,at);v.linearRampToValueAtTime(volume,at+attack);v.setValueAtTime(volume,at+hold+attack);v.exponentialRampToValueAtTime(.00001,at+dur)
  g.connect(p).connect(bus[key])
  let send=reverb?gain(reverb,room):null
  if(send)p.connect(send)
  voices++
  a.onended=()=>{voices--;a.disconnect();g.disconnect();p.disconnect();filter?.disconnect();send?.disconnect()}
  if(a.buffer)a.start(at,offset);else a.start(at)
  a.stop(at+dur+.02)
 }
 function burst(key,f,q,secs,volume,panning,at,attack=.003){
  if(voices>=110)return
  play(source(noise),key,at,secs,volume,panning,tone(f,q),0,attack,R()*.49)
 }
 function ping(key,a,b,dur,vol,p,at){
  if(voices>=110)return
  let osc=ctx.createOscillator();osc.frequency.value=a;osc.frequency.exponentialRampToValueAtTime(b,at+dur*.78);play(osc,key,at,dur,vol,p,null)
 }
 function thunder(metres,angle,type,preview=false){
  if(!ctx||queue.length>23||voices>115)return
  const delay=preview?0:s.physical?flightTime(metres,s.temp):s.delay,at=ctx.currentTime+delay
  const p=Math.sin(angle+camera.rotation.y)*.88,near=1/(1+metres/1380),v=.19+.89*near,cut=320+11100*near**2
  const clip=samples[++serial%2?'thunder':'thunder2']||samples.thunder
  const decay=s.thunderLength
  history.push({metres,delay,scheduled:at,clock:ctx.currentTime,type});if(history.length>20)history.shift()
  queue.push({at,near})
  burst('crack',420+2700*near,.31,.42,.68*near**2,p,at)
  burst('crack',1250,.5,.95,.37*near**2,p,at+.06)
  if(clip)play(source(clip,.83+R()*.31),'crack',at,decay,.98*v,p,tone(cut,.28,'lowpass'),.34,.013,0,Math.min(decay*.34,4))
  ping('bass',87,31,1.6,.089*v,p*.4,at+.051)
  burst('bass',84,.65,2.53,1.94*v,p*.67,at+.037,.093)
  if(samples.rolling)play(source(samples.rolling,.76+.34*R()),'roll',at+.13,decay,.66*v,-p*.52,tone(cut*.68,.24,'lowpass'),.47,.34,R()*3,decay*.4)
  for(let j=1;j<=7;j++){
   let section=metres+(j+R()*.65)*decay*24,lag=flightTime(section-metres,s.temp)
   burst('roll',64+160*R(),.71,2.45,(1.18-j*.128)*v,Math.sin(angle+camera.rotation.y+j*.24),at+lag,.12+R()*.36)
  }
  for(let i=1;i<=3;i++){
   let sec=at+s.echoTime*(i+R()*.26)
   burst('roll',109+i*24,.8,2.48,v*s.echo*.9/i,(i%2?-.85:.64),sec,.15)
  }
  if(near>.48){for(let j=0;j<3;j++)burst('room',620+j*145,9,.22,s.shake*near*.33,p,at+.08+j*.075)}
 }
 function update(dt,t){
  if(!ctx)return
  const now=ctx.currentTime,pos=camera.position,x=Math.abs(pos.x),z=Math.abs(pos.z),outside=x>10||z>7||pos.y>4
  const open=outside?1:clamp((s.broken?.12:0)+s.door*(.5+2/(distance(1.25,1,-7)+1))+s.window*(.34+1/(distance(-3.75,2,-7)+1)))
  const glass=outside?.07:1/(1+Math.min(10-x,7-z)*.7),rain=Math.pow(s.rain,.71)*(s.precip==='Snow'?.075:1),w=Math.hypot(s.wx,s.wz),fire=s.fire/(1+.23*distance(-6,1,-4))
  const nearRoof=outside?.04:(x<5&&z<3.5?1:.63)
  tune(master.gain,s.muted?0:s.master*s.fade,.14);tune(fx.gain,s.reverb*s.vol_roll*.45)
  for(const k of keys)tune(bus[k].gain,s['vol_'+k])
  const layer=(name,vol,cutoff,pan=0,rate)=>{
   const b=bed[name];if(!b)return
   tune(b.g.gain,vol)
   if(cutoff)tune(b.f.frequency,cutoff)
   if(b.p)tune(b.p.pan,pan)
   if(rate)tune(b.a.playbackRate,rate,.8)
  }
  const air=1450+open*12700+(s.broken?1100:0)
  layer('rain',rain*(.39+open*.7),air)
  layer('window',rain*(.13+.52*glass)*(1+.5*w),7300,pan(pos.x>0?10:-10,pos.z)*.31, .84+s.dropSize*.18)
  layer('roof',nearRoof*rain*(s.precip==='Hail'?.78:.32),4500,0,.85+.12*Math.sin(.051*t))
  layer('wind',w*(.15+.64*open),air*.66,Math.sin(t*.24)*.25,.76+w*.28)
  layer('forest',w*(.08+.32*open)*(s.env===5?.08:1),air)
  layer('water',(.11+open*.36)*(rain+s.wet*.39+clamp(s.level+.53)+(s.env===3?.67:0)),air,pan(-6,-15)*.5)
  layer('fireBase',fire*.033,342+95*Math.sin(t*2));layer('roomBase',outside?0:.006)
  layer('rainBase',rain*(.055+.141*open),1600+1400*open);layer('windBase',w*(.048+.07*open),130+w*130);layer('waterBase',.009*rain)
  if(music){music.p.pan.value=pan(0,4.2)*.78;tune(music.g.gain,1/(1+.14*distance(0,1,4.2)))}
  for(let i=queue.length-1;i>=0;i--)if(queue[i].at<=now){s.vibration=queue[i].near*s.shake;queue.splice(i,1)}
  s.vibration*=Math.exp(-4.8*dt)
  if((pulse-=dt)>0)return
  pulse=.077
  const at=now+R()*.064,side=R()*2-1
  if(R()<rain*.95){let hail=s.precip==='Hail';burst('window',1200+2600*R(),1.5,.08,glass*(hail?.21:.058),side,at);ping('roof',728+R()*700,479,.087,nearRoof*(hail?.028:.003),side,at)}
  if(s.broken&&!wasBroken){
   burst('room',2140,.68,.34,.14,pan(-3,-7),at)
   burst('room',131,.72,.58,.36,pan(-3,-7),at+.83)
   ping('room',1155,991,1.28,.034,pan(5,-9.7),at+.88)
  }
  wasBroken=s.broken
  if(!s.broken&&R()<.021*w&&s.env!==5){
   const tone=[659,740,880,988][Math.floor(R()*4)]
   ping('room',tone,tone*.999,2.24,.0125*(.12+open),pan(5.29,-9.78),at)
  }
  if(R()<.12*s.wet)ping('water',450+R()*385,1200+R()*400,.12,.006+open*.009,side,at)
  if(R()<fire*.74)burst('fire',1500+R()*3200,.4,.025+.132*R(),fire*(.025+.115*R()),pan(-6,-4),at)
  if(R()<.027*w*w)burst('room',247,8,.61,.081*(1-open),side,at,.13)
  if(R()<.002*clamp(1-s.rain*2)&&s.env!==5){
   const f=s.day>.48?1840+R()*1500:458+R()*370
   for(let j=0;j<4;j++)ping('wildlife',f*(.94+.15*R()),f*(j%2?1.25:.79),.21,.004+.009*open,side,at+j*.16)
  }
 }
 function file(blob){
  start()
  if(music){music.a.pause();URL.revokeObjectURL(music.a.src);music.src.disconnect();music.p.disconnect();music.g.disconnect()}
  let a=new Audio(URL.createObjectURL(blob)),src=ctx.createMediaElementSource(a),p=ctx.createStereoPanner(),g=gain(1,bus.music)
  src.connect(p).connect(g);a.loop=true;music={a,p,g,src};return a.play()
 }
 return {start,update,thunder,history,file,toggleMusic(){if(music)music.a.paused?music.a.play():music.a.pause()},status(){return {loaded:loadState,voices,pending:queue.length,state:ctx?.state,clock:ctx?.currentTime}}}
}
