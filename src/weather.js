import * as T from 'three'
export const envs=['Colorado Mountain Valley','Pacific Northwest','Lakeside Retreat','Ocean Cliff','Tropical Rainforest','City Penthouse','Rolling Countryside','Snowy Mountain Cabin']
export const views=[
 ['Valley lounge',-.4,1.37,.68,-3.36,1.50,-7],
 ['Couch',-1.8,1.14,.95,-2.34,1.54,-7],
 ['Window seat',4,1.1,-6,2.8,1.23,-11],
 ['Main window',-1.46,1.63,-6.52,-1.74,1.7,-12],
 ['Floor level',-1.15,.21,-6.54,-1,.55,-9],
 ['By the fire',-3.17,1.18,-1.27,-6.1,1.31,-4],
 ['Skylight',.8,.77,-1,.81,5,-1.45],
 ['Bed',6.09,1.03,4.84,2.08,1.47,-5],
 ['Kitchen',-7,1.55,4,-7,1.27,-6],
 ['Deck',1.25,1.57,-8.82,-2,1.16,-20],
 ['Garden',-5.9,1.78,-18.3,.6,1.7,0],
 ['Stream',-2,1.24,-17,-5,-.68,-25],
 ['Rooftop',-5,5.43,5,1,3,-12],
 ['Aerial',18,14.5,-23,.4,.13,0],
 ['Panorama',1.7,2,-6.12,1,2.33,-13],
 ['Macro droplets',-1.2,1.48,-6.85,-1.26,1.48,-7.6],
 ['Underwater',-1.2,1.17,-5.9,-1.65,1.5,-10],
 ['Firelight in glass',-3.8,1.44,5.55,-4.08,1.39,7],
 ['Meadow',-4,.23,-11.2,-8,.56,-15]
]
// Rain, wind, cloud, fog, lightning per minute, local hour, temperature and nearest strike.
const rows=[
 ['Gentle Morning Drizzle',.14,.055,.58,.32,0,7.9,10],
 ['Light Summer Rain',.25,.13,.39,.06,0,15,23],
 ['Cozy Afternoon Rain',.36,.14,.65,.21,0,16,14],
 ['Steady Mountain Rain',.51,.18,.78,.23,.8,14.2,10,3400],
 ['Heavy Forest Rain',.77,.33,.89,.47,1.7,12.7,9,1700],
 ['Distant Rolling Thunder',.09,.21,.74,.14,3.6,18.2,19,4300],
 ['Approaching Thunderstorm',.03,.31,.69,.16,2.2,17.84,17,5600],
 ['Summer Thunderstorm',.62,.4,.77,.12,4,16.6,22,450],
 ['Midnight Lightning Storm',.74,.42,.85,.2,5,0,8,420],
 ['Torrential Downpour',.92,.47,.9,.51,3.6,13.5,14,600],
 ['Extreme Cloudburst',1,.71,1,.49,9,18.6,8,125],
 ['Hurricane-Strength Wind',.85,1,.97,.49,5,14.5,14,350],
 ['Nearly Horizontal Rain',.8,.88,.89,.22,2,17.2,17,650],
 ['Flash Flood',1,.48,.93,.28,6,17,9,230],
 ['Foggy Woodland Rain',.34,.086,.7,.97,0,8.4,8],
 ['Golden Hour Shower',.28,.12,.27,.03,0,18.94,19],
 ['Sunset Thunderstorm',.54,.26,.59,.12,3.8,19.5,14,550],
 ['Moonlit Rain',.31,.12,.21,.07,0,22.6,8],
 ['Rain Against Glass',.75,.48,.73,.15,1,11.84,11,2400],
 ['Fireplace and Heavy Rain',.82,.21,.88,.24,1,20.1,5,2150],
 ['Peaceful Sleep Storm',.41,.09,.72,.14,.86,22,9,4200],
 ['Mountain Valley Lightning',.29,.25,.64,.06,6,19.68,14,650],
 ['Dark Supercell',.69,.68,.98,.32,8,17,10,110],
 ['After the Storm',0,.067,.23,.19,0,17.4,14],
 ['Clear Starry Night',0,.04,.02,0,0,.7,9],
 ['Clear Mountain Day',0,.048,.14,.02,0,12.6,23],
 ['Winter Silence',.58,.12,.66,.32,0,14,-7],
 ['Hail on the Roof',.74,.39,.78,.21,2.6,15.5,4,1100]]
export const presets=rows.map(([name,rain,wind,cloud,fog,frequency,time,temp,minDist=800],i)=>({name,rain,wind,cloud,fog,frequency,time,temp,minDist,maxDist:minDist+(minDist>3000?4300:1650),precip:i===26?'Snow':i===27?'Hail':'Rain',direction:i===12?64:i===18?0:26,angle:i===12?1.77:1,fire:i===19?1:.8,lights:i===20?.17:i===19?.35:.78,flood:i===13?'Rise':'Hold',flow:i===13?.063:.035,darkness:i===22?1.5:.9}))
export const groups={
 Weather:[
  ['rain','Rainfall',.54],['wind','Wind speed',.26],['cloud','Cloud cover',.59],['fog','Valley fog',.12],['temp','Air temperature',14,-20,40,1,'°C'],
  ['precip','Precipitation','Rain',['Rain','Snow','Hail','Sleet']],
  ['cloudHeight','Cloud height',1,.25,3],['thickness','Cloud thickness',1,0,2],['darkness','Cloud darkness',.9,0,1.5],['cloudSpeed','Cloud speed',1,0,4],['front','Storm front',.5],['visibility','Visibility',1,.15,3]],
 Rain:[
  ['dropSize','Drop size',1.2,.3,2],['density','Rain density',1,0,2],['speed','Fall speed',1,.2,2],['angle','Wind drift',1,0,2],['rainHeading','Rain offset',0,-180,180,1,'°'],['splash','Splashes',1,0,2],['runoff','Roof runoff',1,0,2],['overflow','Gutter overflow',1,0,2],['wet','Wetness',.54],['drying','Drying speed',1,0,5]],
 Glass:[
  ['glassDensity','Droplet density',1,0,2],['adhesion','Adhesion',1,.1,2],['merging','Merging',1,0,2],['slide','Sliding speed',1,0,2],['trails','Trail persistence',1,.1,2],['repel','Repellency',.15],['condensation','Condensation',.06],['glassTemp','Pane temperature',5,-20,40,1,'°C'],['cleanliness','Cleanliness',.95],['autoClean','Auto cleaning',false],['transmission','Transmission',.97],['reflection','Reflections',1,0,2],['refraction','Refraction',1,0,2],['roughness','Roughness',1,0,2]],
 Lightning:[
  ['flashes','Light flashes','Reduced',['Reduced','Off','Full']],['enabled','Automatic strikes',true],['kind','Discharge','Mixed',['Mixed','Ground','Cloud','Sheet','Horizon','Fork','Horizontal']],['frequency','Strikes per minute',3.8,0,18,.1],['intensity','Intensity',1,0,2],['minDist','Near limit',550,100,10000,50,' m'],['maxDist','Far limit',2200,100,10000,50,' m'],['branches','Branching',1,0,2],['boltColor','Lightning color','#b7d6ff'],['duration','Flash duration',1,.35,2],['cloudChance','Cloud fraction',.28],['repeat','Return strokes',.58]],
 Thunder:[
  ['vol_crack','Initial crack',.84],['vol_bass','Deep boom',.8],['vol_roll','Rolling thunder',.85],['thunderLength','Rolling duration',17,7,30,1,' s'],['echo','Valley echo',.63],['echoTime','Echo interval',1.65,.4,4.5,.05,' s'],['reverb','Mountain reverb',.55],['physical','Speed of sound',true],['delay','Manual delay',3,0,32,.1,' s'],['shake','Window vibration',.45]],
 Wind:[
  ['direction','Heading',26,-180,180,1,'°'],['gust','Gust strength',.32],['gustRate','Gust frequency',1,.1,3],['turbulence','Turbulence',.74,0,2],['tree','Tree sway',1,0,2],['grass','Grass movement',1,0,2],['leaves','Loose leaves',1,0,2],['curtainWind','Curtain movement',1,0,2]],
 Water:[
  ['level','Exterior waterline',-.65,-.65,6,.01,' m'],['flood','Flood control','Hold',['Hold','Natural','Rise','Drain']],['flow','Rise or fall speed',.035,.005,.5,.005,' m/s'],['sealed','Reinforced glass',true],['drainage','Drainage',1,0,2],['absorption','Soil absorption',1,0,2],['puddles','Puddle depth',1,0,2],['waterAlpha','Water opacity',1,0,2],['waves','Surface waves',1,0,2]],
 Time:[
  ['time','Local hour',19.5,0,23.99,.01],['timeScale','Clock speed',0,0,1200,1,'×'],['sun','Sun brightness',1,0,2],['moon','Moonlight',1,0,2],['phase','Moon phase',.93],['warmth','Color warmth',.5],['lights','Interior lights',.78],['fire','Fireplace',.8]],
 Environment:[
  ['doorOpen','Sliding door',false],['windowOpen','Open window',false],['curtain','Curtains',0],['outage','Power outage',false],['damage','Storm damage',false],['snow','Snow cover',0]],
 Camera:[
  ['fov','Field of view',65,30,98,1,'°'],['focus','Focus','Auto',['Auto','Glass','Landscape','Manual','Off']],['distance','Focus distance',1,.1,100,.1,' m'],['walk','Walking speed',2.6,.5,6,.1,' m/s'],['eye','Eye height',1.66,1,2.15,.01,' m'],['sensitivity','Look sensitivity',1,.3,2],['head','Head motion',false],['free','Free camera',false],['cinema','Cinematic tour',false]],
 Audio:[
  ['master','Master volume',.72],['vol_rain','Rain',.77],['vol_roof','Overhead rain',.6],['vol_window','Window impacts',.75],['vol_wind','Wind',.64],['vol_forest','Trees',.6],['vol_water','Water',.72],['vol_fire','Fireplace',.68],['vol_wildlife','Wildlife',.6],['vol_room','Room tone',.52],['vol_music','Stereo music',.5],['muted','Mute',false],['audioOnly','Audio only',false],['wake','Keep screen awake',false]],
 Graphics:[
  ['adaptive','Adaptive resolution',true],['resolution','Render scale',1,.5,1.5,.05,'×'],['mirrorQuality','Mirror resolution',1,.5,1.5,.1,'×'],['glare','Glare',1,0,2],['bloom','Bloom',.35,0,1.5],['exposure','Exposure',1,.35,2.8],['shadows','Dynamic shadows',true],['autoHide','Hide on idle',true],['diagnostics','Diagnostics',false],['lowPower','Low power',false]]
}
export const defaults=Object.fromEntries(Object.values(groups).flat().map(a=>[a[0],a[2]]))
Object.assign(defaults,{env:0,quality:1,name:presets[16].name,cycle:0})
export const state=()=>({...defaults,day:.7,sunDir:new T.Vector3(),boltDir:new T.Vector3(0,.3,-1),skyColor:new T.Color(),wx:.11,wz:.22,flash:0,door:0,window:0,insideLevel:-.1,vibration:0,fade:1,broken:false,breakAge:0})
export const hhmm=x=>[Math.floor(x)%24,Math.floor(x*60+.0001)%60].map(x=>String(x).padStart(2,'0')).join(':')
const {sin,min,max,exp,PI}=Math
const clamp=(x,a=0,b=1)=>max(a,min(x,b))
export function weather(s){
 let fade=null,elapsed=0,gust=0,windPhase=0,past=-1,sequence,origin,variation
 const eventKeys=['rain','wind','cloud','fog','frequency','minDist','maxDist','direction','darkness','temp']
 function apply(p,snap=false){
  s.cycle=0;fade={};elapsed=0
  for(let k in p)if(k in defaults){
   if(!snap&&typeof p[k]==='number'&&!['env','quality','cycle'].includes(k))fade[k]=[s[k],p[k]]
   else s[k]=p[k]
  }
  if(p.precip==='Snow'&&s.snow===0)s.snow=.34
 }
 function freshCycle(){
  sequence=[25,6,0,3,7,Math.random()>.5?9:22,5,23,25].map(i=>presets[i])
  variation=.78+.27*Math.random();origin=Math.random()*270-135
 }
 function cycle(minutes){if(minutes){s.precip='Rain';s.enabled=true;s.glassTemp=5}s.cycle=minutes;past=-1;fade=null;freshCycle();s.name=minutes===-1?'Continuous weather':minutes===-2?'Endless thunderstorm':'Storm passage'}
 function update(dt,t){
  if(fade){
   elapsed+=dt;let u=clamp(elapsed/2.5);u=u*u*(3-2*u)
   for(const k in fade){const [a,b]=fade[k];s[k]=a+(b-a)*u}
   if(u===1)fade=null
  }
  if(s.cycle){
   if(!sequence)freshCycle()
   if(past<0)past=0;past+=dt
   const len=s.cycle<0?1800:s.cycle*60
   const f=s.cycle===-2?4.25+.68*sin(t*.018):min(7.99999,8*past/len)
   let i=Math.floor(f),u=f-i;u=u*u*(3-2*u)
   for(let k of eventKeys){
    let cur=sequence[i][k]*(1-u)+sequence[i+1][k]*u
    if(k==='direction')cur=origin+35*sin(f*.68)
    if(k==='rain'||k==='wind')cur=clamp(cur*variation)
    s[k]+=(cur-s[k])*(1-exp(-dt*.38))
   }
   if(past>len&&s.cycle!==-2){past=0;if(s.cycle>0){s.cycle=0;s.name='After the Storm'}else freshCycle()}
  }
  s.time=(s.time+dt*s.timeScale/3600)%24;s.clock=hhmm(s.time)
  windPhase+=dt*s.gustRate
  gust=max(0,gust-dt*.31)
  const a=s.direction*PI/180+s.turbulence*(.18*sin(t*.27)+.09*sin(t*1.2))
  let v=clamp(s.wind*(1+s.gust*(.55*sin(windPhase)+.36*sin(windPhase*2.31)+.28*sin(windPhase*.279)))+gust)
  s.wx=v*sin(a);s.wz=v*Math.cos(a)
  if(!s.damage){s.broken=false;s.breakAge=0}
  else if(s.broken||v>.89||s.precip==='Hail'&&s.rain>.65){s.broken=true;s.breakAge+=dt}
  s.door=clamp(s.door+dt*(s.doorOpen?.95:-.95))
  s.window=clamp(s.window+dt*(s.windowOpen?.92:-.92))
  const snow=s.precip==='Snow'
  s.snow=clamp(s.snow+dt*(snow?s.rain*.011:s.precip==='Hail'?s.rain*.002:-max(0,s.temp)*.00027))
  s.wet=clamp(s.wet+dt*(s.rain*(snow?.003:.042)*(1-s.wet)-.0045*s.drying*(.15+s.day+v+max(0,s.temp)*.021)*s.wet))
  let rise=s.flood==='Rise'?s.flow:s.flood==='Drain'?-s.flow:s.flood==='Natural'?s.flow*(s.wet*s.rain-.23*s.absorption-.23*s.drainage):0
  s.level=clamp(s.level+rise*dt,-.65,6)
  const leak=s.door>.2||(s.window>.2||s.broken)&&s.level>1||!s.sealed
  if(leak||s.insideLevel>-.1)s.insideLevel=clamp(s.insideLevel+dt*clamp((leak?s.level:-.1)-s.insideLevel,-.27,.46),-.1,6)
 }
 return {update,apply,cycle,gust:()=>gust=1,interrupt(k){if(fade)delete fade[k];if(eventKeys.includes(k))s.cycle=0}}
}
