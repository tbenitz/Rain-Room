import {views,envs,presets,groups,defaults,hhmm} from './weather.js'
const icons={
 logo:'M2 14Q-1 8 6 7Q11 -1 17 7Q24 6 22 14H19M6 13L3 19M11 12L6 22M15 13L12 19M19 17L17 21',
 storm:'M6 15A5 5 0 1 1 7 5A6 6 0 0 1 18 8A4 4 0 0 1 19 16M6 18L4 21M17 19L16 21M13 11L9 17H13L10 22',
 moon:'M20.5 14A9 9 0 0 1 10 3A9.1 9.1 0 1 0 20.5 14ZM18 2V8M15 5H21',
 mute:'M11 4L5 9H2V15H5L11 20ZM16 10L22 16M16 16L22 10',
 sound:'M11 4L5 9H2V15H5L11 20ZM15 8Q19 12 15 16M18 5Q25 12 18 19',
 camera:'M3 6H7L9 3H15L17 6H21Q22 6 22 8V18Q22 20 20 20H4Q2 20 2 18V8Q2 6 3 6ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z',
 sun:'M17 12A5 5 0 1 0 7 12A5 5 0 1 0 17 12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
 full:'M3 9V4H9M15 4H21V9M3 15V20H9M15 20H21V15',
 bolt:'M14 2L4 13H11L9 22L20 10H13Z',
 adjust:'M3 6H7M11 6H21M3 12H13M17 12H21M3 18H6M10 18H21M7 4V8H11V4ZM13 10V14H17V10ZM6 16V20H10V16Z',
 close:'M5 5L19 19M5 19L19 5',reset:'M3 9A9 9 0 1 1 4 17M3 4V10H9',
 star:'M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8Z',
 up:'M5 15L12 8L19 15',hide:'M2 4L22 21M10 5Q17 4 22 12Q21 15 19 16M14 19Q7 20 2 12L5 8M10 11Q9 15 13 15',
 save:'M4 16V21H20V16M12 3V16M7 11L12 16L17 11',
 play:'M6 4L20 12L6 20Z',help:'M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12ZM9 9C9 5 16 5 15 9C15 11 12 11 12 14M12 17V17.2'
}
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
const $=id=>document.getElementById(id)
function el(parent,kind,cls,text){let o=document.createElement(kind);if(cls)o.className=cls;if(text)o.textContent=text;parent.append(o);return o}
function button(parent,title,fn,icon,cls='',label=true){
 const b=el(parent,'button',cls);b.title=title;b.setAttribute('aria-label',title)
 if(icon)b.innerHTML=svg(icon)
 if(label)b.append(document.createTextNode(title))
 b.onclick=()=>fn(b);return b
}
function list(parent,arr,index,fn){
 const a=el(parent,'select')
 for(let i=0;i<arr.length;i++)a.add(new Option(arr[i],i))
 a.selectedIndex=index
 a.onchange=()=>fn(a.selectedIndex);return a
}
export async function storage(){
 let db,records={custom:[],positions:[],stars:[]}
 try{
  db=await new Promise((ok,err)=>{
   let req=indexedDB.open('RainRoom',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('scenes')
   req.onerror=()=>err(req.error);req.onsuccess=()=>ok(req.result)
  })
  let stored=await new Promise((ok,err)=>{let r=db.transaction('scenes').objectStore('scenes').get('options');r.onsuccess=()=>ok(r.result);r.onerror=err})
  if(stored)Object.assign(records,stored)
 }catch{}
 async function save(){return new Promise((ok,err)=>{
  if(!db)return err()
  let tx=db.transaction('scenes','readwrite')
  tx.objectStore('scenes').put(records,'options');tx.oncomplete=ok;tx.onerror=err;tx.onabort=err
 })}
 return {records,save}
}
export function interfaceUI(s,camera,g,w,player,sound,store){
 const canvas=$('world'),panel=$('tray'),dock=$('dock'),area=$('options'),tabs=$('sections'),ui=$('ui'),records=store.records
 let section='',touch=null,drag=null,tool='',silent=true,hidden=false,sleepAt=0,wake,activeTime=performance.now(),lastTip,lastFrame=-100,keysTimer,toastID,interacting,previous=.5,lock=false,quietTime=0
 let fields=[],ready=false,saver,recentCamera=-1
 const snapshot=()=>Object.fromEntries(Object.keys(defaults).map(k=>[k,s[k]]))
 const toast=(msg,ms=2600)=>{if(hidden)return;clearTimeout(toastID);$('toast').textContent=msg;$('toast').hidden=false;toastID=setTimeout(()=>$('toast').hidden=true,ms)}
 const save=(msg)=>{records.settings={...snapshot(),wake:false,audioOnly:false,cinema:false,free:false};return store.save().then(()=>msg&&toast(msg)).catch(()=>toast('Browser storage unavailable. Changes last until you close this tab.'))}
 function persist(){clearTimeout(saver);saver=setTimeout(()=>save(),620)}
 function show(){activeTime=performance.now();if(!hidden)ui.classList.remove('quiet')}
 function hide(value){hidden=value;ui.classList.toggle('quiet',value);if(!value)show();if(value)close()}
 function close(){panel.hidden=true;ui.classList.remove('active');player.release();if(document.activeElement?.closest('#tray'))canvas.focus({preventScroll:true})}
 function iconButton(name,title,action){let b=button(dock,title,action,name,'',false);b.id='quick-'+name;return b}
 $('logo').innerHTML=svg('logo');$('expand').innerHTML=svg('up');$('close').innerHTML=svg('close')
 $('close').onclick=close
 const listen=iconButton('mute','Enable sound',toggleAudio);listen.id='listen'
 function audioIcon(){
  let l=silent?'Enable sound':s.muted?'Unmute':'Mute'
  listen.classList.toggle('start',silent)
  listen.title=silent?'Enable sound':l+' (M)';listen.setAttribute('aria-label',listen.title)
  listen.innerHTML=svg(s.muted&&!silent?'mute':'sound')+(silent?l:'')
 }
 function launch(){sound.start();if(silent){silent=false;s.muted=false;audioIcon()}}
 function toggleAudio(){if(silent)launch();else{s.muted=!s.muted;audioIcon()}persist()}
 audioIcon()
 function fullscreen(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('Fullscreen is unavailable here'))}
 function flash(){launch();g.sky.strike(true)}
 function thunder(){launch();sound.thunder(310+1200*Math.random(),Math.random()*3-1.5,'Preview',true)}
 iconButton('camera','Cameras (P)',()=>open('Camera'))
 iconButton('bolt','Lightning (L)',flash)
 iconButton('adjust','Controls (O)',()=>open('Weather'))
 el(dock,'i');iconButton('full','Fullscreen (F)',fullscreen);iconButton('hide','Hide controls (H)',()=>hide(true))
 $('weather').onclick=()=>open('Weather')
 for(const k of [...Object.keys(groups),'Help']){
  let tab=button(tabs,k,()=>open(k));tab.setAttribute('role','tab')
 }
 function change(k,value){
  w.interrupt(k);s[k]=value
  if(k==='wake')wakeScreen()
  if(k==='eye')player.stand()
  if(k==='muted'){if(silent&&!value)launch();audioIcon()}
  if(k==='flashes'&&value==='Full')toast('Full lightning can cause rapid flashes')
  if(k==='audioOnly'){$('curtain').style.opacity=value?1:0;launch();if(value){close();hide(true)}}
  if(k==='time')s.timeScale=0
  if(k==='minDist'&&s.minDist>s.maxDist)s.maxDist=s.minDist
  if(k==='maxDist'&&s.maxDist<s.minDist)s.minDist=s.maxDist
  if(k==='level')s.flood='Hold'
  if(k==='flood')w.interrupt('flow')
  if(k==='damage'&&!value){s.broken=false;s.breakAge=0}
  if(k==='rain'||k==='wind'||k==='cloud'||k==='precip')s.name='Custom weather'
  persist();refresh()
 }
 function apply(p,instant=false){
  w.apply(p,instant);if(p.frequency>0)g.sky.soon()
  show();audioIcon();refresh();clearTimeout(saver);saver=setTimeout(()=>save(),instant?100:2900)
 }
 function preset(i){
  const p=presets[i]
  if(i===20&&s.flashes!=='Off')s.flashes='Reduced'
  if(i===20){s.damage=false;s.level=-.65;s.insideLevel=-.1;s.outage=false;s.doorOpen=false;s.windowOpen=false;s.kind='Mixed';s.intensity=.45}
  else if(s.name===presets[20].name)s.intensity=1
  if(i===23)s.wet=.91
  if(i===26)s.glassTemp=-5;else if(s.glassTemp<0)s.glassTemp=5
  apply(p)
 }
 function view(i,custom){
  player.place(i,custom)
  recentCamera=i
  if(i===16&&s.level<1.32){s.level=1.58;s.flood='Hold';s.sealed=true;s.doorOpen=s.windowOpen=false}
  close();setTool('');toast((custom??views[i])[0],1450)
 }
 function nextCamera(){view((Math.max(-1,player.view)+1)%views.length)}
 function row([k,label,def,min=0,max=1,step=.01,unit='']){
  let r=el(area,'div','row'),l=el(r,'label','',label),o,output
  const choices=Array.isArray(min)
  if(choices)o=list(r,min,min.indexOf(s[k]),i=>change(k,min[i]))
  else{
   o=el(r,'input')
   if(typeof def==='boolean'){
    o.type='checkbox';o.onchange=()=>change(k,o.checked)
   }else if(typeof def==='string'){
    o.type='color';o.oninput=()=>change(k,o.value)
   }else{
    o.type='range';Object.assign(o,{min,max,step});output=el(r,'output')
    o.oninput=()=>change(k,o.valueAsNumber)
   }
  }
  l.htmlFor=o.id='value-'+k
  button(r,'Reset '+label,()=>change(k,def),'reset','reset',false)
  fields.push(()=>{
   if(choices)o.selectedIndex=min.indexOf(s[k])
   else if(o.type==='checkbox')o.checked=s[k]
   else if(o.type==='color')o.value=s[k]
   else{
    if(document.activeElement!==o||Math.abs(o.valueAsNumber-s[k])>step*.52)o.value=s[k]
    output.textContent=k==='time'?hhmm(s.time):min===0&&max===1?Math.round(100*s[k])+'%':parseFloat(s[k].toFixed(step===.005?3:2))+unit
   }
  })
 }
 function refresh(){for(let f of fields)f()}
 function setTool(k){
  tool=k
  canvas.classList.toggle('tool',!!k);$('brush').hidden=!tool
  $('brush').textContent=({wipe:'Wipe',finger:'Fingerprint',spray:'Spray',squeegee:'Squeegee'})[k]+'  ·  Done ×'
  if(k){close();document.exitPointerLock?.();show()}
 }
 $('brush').onclick=()=>setTool('')
 function capture(){
  if(s.audioOnly){change('audioOnly',false)}
  g.capture=()=>canvas.toBlob(blob=>{
   if(!blob)return toast('Capture unavailable')
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Rain-Room-'+Date.now()+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  })
 }
 function named(kind){
  const cams=kind==='view',arr=cams?records.positions:records.custom
  const box=el(area,'div','pick'),name=el(box,'input')
  name.type='text';name.maxLength=45;name.placeholder=cams?'Name this view':'Name this preset'
  name.setAttribute('aria-label',name.placeholder)
  button(box,'Save',()=>{
   const title=name.value.trim();if(!title)return name.focus()
   const index=arr.findIndex(x=>(cams?x[0]:x.name)===title)
   const item=cams?player.save(title):{...snapshot(),name:title,cycle:0,wake:false,audioOnly:false,cinema:false,free:false}
   if(index>=0)arr[index]=item;else arr.push(item)
   if(!cams)s.name=title
   save(cams?'Camera saved':'Preset saved');open(section)
  },'save','primary')
  if(arr.length){
   const r=el(area,'div','pick'),a=list(r,arr.map(x=>cams?x[0]:x.name),arr.length-1,()=>{})
   a.setAttribute('aria-label',cams?'Saved views':'Saved weather')
   button(r,'Load',()=>{const x=arr[a.selectedIndex];if(cams)view(-1,x);else{apply(x,true);open(section)}})
   button(r,'Remove',()=>{arr.splice(a.selectedIndex,1);save('Removed');open(section)})
  }
 }
 function reset(){
  apply({...defaults},true);s.door=s.window=0;s.insideLevel=-.1;player.place(0);setSleep(0);setTool('');wakeScreen();$('curtain').style.opacity=0;open('Weather')
 }
 function setSleep(minutes){sleepAt=minutes?Date.now()+minutes*60000:0;s.fade=1;quietTime=0}
 async function wakeScreen(){
  try{
   if(!s.wake){await wake?.release();wake=null;return}
   if(!document.hidden)wake=await navigator.wakeLock.request('screen')
  }catch{s.wake=false;toast('No screen wake lock available')}
 }
 const heading=text=>el(area,'h3','',text),note=(text,cls)=>el(area,'p',cls,text),buttons=()=>el(area,'div','buttons')
 function open(k){
  document.exitPointerLock?.();hide(false);player.release();section=k;panel.hidden=false;ui.classList.add('active')
  area.replaceChildren();area.scrollTop=0;fields=[]
  for(let tab of tabs.children){let on=tab.textContent===k;tab.classList.toggle('on',on);tab.setAttribute('aria-selected',String(on))}
  if(k==='Weather'){
   heading('Weather presets')
   let r=el(area,'div','pick'),names=presets.map(p=>p.name),a=list(r,names,names.indexOf(s.name),i=>{preset(i);open(k)})
   a.setAttribute('aria-label','Weather presets')
   if(a.selectedIndex<0){a.add(new Option(s.name,-1,true,true));a.lastChild.disabled=true}
   let fav=button(r,'Favorite preset',()=>{
    const idx=records.stars.indexOf(s.name)
    if(idx===-1)records.stars.push(s.name);else records.stars.splice(idx,1)
    save();open(k)
   },'star',records.stars.includes(s.name)?'on':'',false);fav.disabled=!names.includes(s.name)
   let pinned=el(area,'div','line')
   for(const name of records.stars)if(names.includes(name))button(pinned,name,()=>{preset(names.indexOf(name));open(k)})
   let b=buttons()
   button(b,'Random',()=>{preset(Math.floor(Math.random()*presets.length));open(k)})
   button(b,'Relax',()=>{launch();preset(20);s.cinema=false;view(1);hide(true)},'moon')
   button(b,'Save photo',capture,'camera')
   heading('Storm cycle')
   const sel=el(area,'div','pick'),dur=[0,5,15,30,60,120,-1,-2]
   list(sel,['Fixed weather','5 minutes','15 minutes','30 minutes','1 hour','2 hours','Continuous weather','Endless thunderstorm'],dur.indexOf(s.cycle),i=>{w.cycle(dur[i]);if(!i)s.name='Custom weather';persist()}).setAttribute('aria-label','Storm duration')
   note('Full lightning can cause rapid flashes. Choose Reduced or Off in Lightning before trying intense storms.','warning')
   heading('Conditions')
  }else if(k==='Lightning'){
   note('Full lightning can cause rapid flashes. Off keeps thunder audible without lighting the scene.','warning')
   let b=buttons();button(b,'Strike ahead',flash,'bolt','primary');button(b,'Thunder alone',thunder)
  }else if(k==='Thunder'){
   let b=buttons();button(b,'Preview rumble',thunder,'sound');button(b,'Strike ahead',flash,'bolt')
   note('Preview plays immediately. Strikes use distance and air temperature while Speed of sound is on. Turn it off to set your own delay.')
   let out=note('')
   fields.push(()=>{let item=sound.history.at(-1);out.textContent=item?item.type+' · '+Math.round(item.metres)+' m · '+item.delay.toFixed(2)+' seconds':''})
  }else if(k==='Environment'){
   heading('Location')
   const grid=el(area,'div','grid')
   envs.forEach((name,i)=>button(grid,name,()=>{change('env',i);if(i===7)preset(26);else if(s.precip==='Snow')preset(3);open(k)},null,i===s.env?'on':''))
   heading('House')
   let b=buttons();button(b,'Fireplace',()=>act('fire'));button(b,'Lights',()=>act('lights'));button(b,'Stereo',()=>open('Audio'))
  }else if(k==='Camera'){
   heading('Viewpoints')
   const grid=el(area,'div','grid')
   views.forEach(([name],i)=>{let b=button(grid,name,()=>view(i),null,i===player.view?'on':'');b.prepend(el(document.createElement('div'),'small','',String(i+1).padStart(2,'0')))})
   note('Underwater raises the water outside the windows. Use Water to drain it.')
   named('view')
   let b=buttons();button(b,'Save photo',capture,'camera');button(b,'Stand up',()=>{player.stand();close()})
   heading('Movement')
  }else if(k==='Glass'){
   heading('Draw on the window')
   let b=el(area,'div','grid')
   for(let [key,label] of Object.entries({wipe:'Wipe fog',finger:'Fingerprint',spray:'Spray water',squeegee:'Squeegee'}))button(b,label,()=>{if(key==='wipe'&&s.condensation<.34)change('condensation',.76);setTool(key)})
   let r=buttons();button(r,'Clear all panes',()=>g.glass.interact(null,'clean'));button(r,'Macro view',()=>view(15))
   note('Drag across the glass. Use the squeegee from the deck. Choose Done to look around again.')
  }else if(k==='Wind')button(buttons(),'Send a gust',w.gust)
  else if(k==='Water'){
   let r=buttons();button(r,'Flood',()=>{change('flood','Rise');change('flow',.12)});button(r,'Pause',()=>change('flood','Hold'));button(r,'Drain',()=>change('flood','Drain'))
   r=buttons();button(r,'Drain now',()=>{change('level',-.65);s.insideLevel=-.1});button(r,'Window view',()=>view(16))
   note('Reinforced glass keeps the closed house dry. Open a door or window below the waterline to let water in.')
   let out=note('');fields.push(()=>out.textContent='Interior depth  '+Math.max(0,s.insideLevel).toFixed(2)+' m')
  }else if(k==='Time'){
   let r=buttons();button(r,'Local time',()=>{let d=new Date();change('time',d.getHours()+d.getMinutes()/60);change('timeScale',1)});button(r,'Freeze',()=>change('timeScale',0));button(r,'Day in 5 min',()=>change('timeScale',288))
   r=buttons();button(r,'Dawn',()=>{change('time',6);change('timeScale',60)});button(r,'Sunset',()=>{change('time',18.7);change('timeScale',60)})
  }else if(k==='Audio'){
   heading('Sleep timer')
   const times=[0,15,30,45,60,120,240,480]
   let r=el(area,'div','pick');list(r,['Unlimited',...times.slice(1).map(i=>i<60?i+' min':i/60+' hr')],0,i=>setSleep(times[i])).setAttribute('aria-label','Sleep timer')
   let remaining=note('')
   fields.push(()=>remaining.textContent=sleepAt?'Fades out in '+Math.max(0,Math.ceil((sleepAt-Date.now())/60000))+' min. Tap the scene to wake.':'Audio continues with the interface hidden. Tap the scene to return.')
   r=buttons();button(r,'Local music',()=>$('music').click(),'play');button(r,'Play / pause',()=>sound.toggleMusic())
   button(buttons(),silent?'Enable audio':'Thunder mixer',()=>{if(silent){launch();open('Audio')}else open('Thunder')},'sound')
   heading('Mix')
  }else if(k==='Graphics'){
   heading('Render quality')
   let r=el(area,'div','pick');list(r,['Performance','Balanced','High','Ultra'],s.quality,i=>{change('quality',i);s.shadows=i>0;refresh()}).setAttribute('aria-label','Quality')
   let rec=note('')
   fields.push(()=>rec.textContent=!g.stats.fps?'Measuring frame rate…':(g.stats.fps<28?'Try Performance with adaptive resolution.':g.stats.fps>52?'The current quality is running smoothly.':'Balanced is recommended for integrated graphics.')+'  '+g.stats.fps.toFixed(1)+' FPS')
  }else if(k==='Help'){
   heading('Explore')
   note('Drag to look around. Double-click for mouse look. Press Escape to release it. Walk with WASD, hold Shift for speed and use E near an object. Space stands up. Free camera uses Space to rise and Q to descend.')
   note('On touchscreens, move with the left stick, drag to look and tap E to interact. Tap an empty part of the view to bring controls back.')
   heading('Shortcuts')
   for(const [a,b] of [['O','Weather controls'],['P / C','Camera menu / next view'],['F / H','Fullscreen / hide interface'],['R / G','Toggle rain / gust'],['L / T','Strike / preview thunder'],['B / I','Fireplace / lights'],['M','Mute or unmute'],['Esc','Close controls']]){let r=el(area,'div','row');el(r,'label','',b);el(r,'output','',a)}
   heading('Open the house')
   note('Find the sliding door at the middle of the valley wall, just right of the central frame. The opening window is left of center. Environment operates both remotely. The Coffee table and kitchen have small movable objects.')
   heading('Local storage')
   note('Settings, custom weather and camera positions stay in IndexedDB on this device. The stereo plays files locally. Browser sleep and background policies may interrupt playback.')
   let r=buttons();button(r,'Reset all settings',reset)
  }
  for(const field of groups[k]??[])row(field)
  if(k==='Weather'){
   heading('Saved weather');named('preset')
   let r=buttons();button(r,'Save settings',()=>save('Settings saved'));button(r,'Reset all',reset)
  }
  if(k==='Environment'){
   note('With Storm damage on, hail or a strong gust can crack the sliding window, knock down a branch and break the wind chime. Switch it off to repair everything.')
   button(buttons(),'Repair house',()=>change('damage',false))
  }
  if(k==='Camera')note('Free camera uses Space and Q for height. The tour follows a smooth path inside the living room.')
  refresh()
 }
 function act(id){
  switch(id){
   case 'door':change('doorOpen',!s.doorOpen);break
   case 'window':change('windowOpen',!s.windowOpen);break
   case 'curtain':change('curtain',s.curtain>.4?0:1);break
   case 'fire':change('fire',s.fire>.01?0:.87);break
   case 'lights':change('outage',false);change('lights',s.lights>.01?0:.8);break
   case 'couch':view(1);break
   case 'bench':view(2);break
   case 'bed':view(7);break
   case 'station':open('Weather');break
   case 'stereo':open('Audio');break
   default:toast('Move closer to a door, seat, light or object')
  }
 }
 function interact(){
  let a=player.closest()
  if(a?.run){a.run();toast(a.label.startsWith('Place ')?'Carrying · E to place on a nearby surface':'Placed',1450)}
  else act(a?.id)
 }
 $('interact').onclick=$('touchE').onclick=interact
 $('music').onchange=()=>{let f=$('music').files[0];if(!f)return;launch();sound.file(f).then(()=>toast('Playing '+f.name)).catch(()=>toast('Chrome could not play this file'))}
 function awaken(){
  if(s.fade<1||quietTime){setSleep(0);hide(false);$('curtain').style.opacity=0}
  if(s.audioOnly&&panel.hidden){s.audioOnly=false;$('curtain').style.opacity=0;hide(false)}
 }
 function point(e){
  if(!g.glass.interact({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},tool)&&tool==='squeegee')toast('Use the squeegee from outside')
 }
 canvas.onpointerdown=e=>{
  show();awaken()
  if(hidden){hide(false);return}
  if(!panel.hidden){close();return}
  if(silent)launch()
  if(lock)return
  if(e.button!==0)return
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)
  if(tool)point(e)
 }
 canvas.ondblclick=()=>{if(!tool&&!lock)canvas.requestPointerLock?.()?.catch(()=>toast('Drag to look instead'))}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;g.glass.interact(null)}
 document.addEventListener('pointerlockchange',()=>{lock=document.pointerLockElement===canvas;$('focus').hidden=!lock;drag=null})
 document.addEventListener('pointermove',e=>{
  show()
  if(lock)player.turn(e.movementX,e.movementY)
  if(drag&&e.pointerId===drag.id){
   if(tool)point(e)
   else player.turn(e.clientX-drag.x,e.clientY-drag.y)
   drag.x=e.clientX;drag.y=e.clientY
  }
 })
 const pad=$('pad')
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);touch=e.pointerId;pad.onpointermove(e)}
 pad.onpointermove=e=>{
  if(e.pointerId!==touch)return
  let b=pad.getBoundingClientRect(),dx=e.clientX-b.x-48,dy=e.clientY-b.y-48,k=1/Math.max(35,Math.hypot(dx,dy))
  player.joy.x=dx*k;player.joy.y=dy*k;pad.firstChild.style.transform='translate('+dx*k*32+'px,'+dy*k*32+'px)'
 }
 pad.onpointerup=pad.onpointercancel=()=>{player.release();touch=null;pad.firstChild.style.transform=''}
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.key.toLowerCase()
  if(k==='escape'){close();setTool('');hide(false);awaken();return}
  if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||e.target.tagName==='BUTTON'&&(k===' '||k==='enter'))return
  if(e.repeat)return
  if(k===' '||k.startsWith('arrow'))e.preventDefault()
  show();awaken()
  if(silent&&!['m','h','f','o','p'].includes(k))launch()
  if(k==='o'||k==='p'){if(!panel.hidden&&section===(k==='p'?'Camera':'Weather'))close();else open(k==='p'?'Camera':'Weather');return}
  player.keys.add(k)
  switch(k){
   case 'h':hide(!hidden);break
   case 'f':fullscreen();break
   case 'c':nextCamera();break
   case 'e':interact();break
   case ' ':player.stand();break
   case 'r':if(s.rain){previous=s.rain;change('rain',0)}else change('rain',previous);break
   case 'g':w.gust();break
   case 'l':flash();break
   case 't':thunder();break
   case 'm':toggleAudio();break
   case 'b':act('fire');break
   case 'i':act('lights');break
   case '?':open('Help');break
  }
 })
 document.addEventListener('keyup',e=>player.keys.delete(e.key.toLowerCase()))
 window.addEventListener('blur',()=>{player.release();drag=null;g.glass.interact(null)})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&s.wake)wakeScreen()})
 function update(now){
  if(sleepAt){
   s.fade=Math.max(0,Math.min(1,(sleepAt-Date.now())/45000));if(!s.fade)$('curtain').style.opacity=1
   if(!s.fade){hide(true);quietTime=1;sleepAt=0;if(s.wake){s.wake=false;wakeScreen()}}
  }
  if(now-lastFrame<115)return
  lastFrame=now
  const automatic=s.autoHide&&!silent&&panel.hidden&&!tool&&now-activeTime>9000
  ui.classList.toggle('quiet',hidden||automatic)
  if(hidden||automatic)return
  $('preset').textContent=s.name
  $('place').textContent=envs[s.env]
  $('hour').textContent=s.clock
  $('temperature').textContent=Math.round(s.temp)+'°C'
  let icon=s.rain>.02?'storm':s.day>.45?'sun':'moon'
  if(icon!==lastTip){$('condition').innerHTML=svg(icon);lastTip=icon}
  if(!panel.hidden)refresh()
  let target=player.closest()
  $('interact').hidden=!panel.hidden||!!tool||!target||s.audioOnly||player.view===0&&target.id==='pickup'&&!target.label.startsWith('Place ')
  if(target)$('interact').textContent='E  ·  '+target.label
  let a=g.stats
  $('stats').hidden=!s.diagnostics
  if(s.diagnostics){
   const mem=performance.memory
   $('stats').textContent=['FPS  '+a.fps.toFixed(1)+'    '+a.ms.toFixed(1)+' ms',canvas.width+' × '+canvas.height+'    '+a.calls+' draws',a.triangles.toLocaleString()+' triangles',a.drops.toLocaleString()+' particles · '+a.glass+' beads','CPU submission · mirrors '+a.mirror.toFixed(2)+' ms','Sky update '+a.sky.toFixed(2)+' ms',g.renderer.info.memory.textures+' textures'+(mem?' · JS '+Math.round(mem.usedJSHeapSize/1048576)+' MB':''),'Audio layers '+sound.status().loaded+'/9 · '+sound.status().pending+' strikes queued'].join('\n')
  }
 }
 return {update,open,close,apply,preset,view,launch,toast,hide,change,snapshot,get sleeping(){return !!quietTime}}
}
