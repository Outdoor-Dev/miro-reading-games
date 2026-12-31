import {clay} from './treasury.js'
import {sentinel} from './guardian.js'
import {raceArt,glider} from './engines.js'
import {workshop} from './treasury.js'
import {daylight} from './sunInk.js'
import {ravine,deck} from './dust.js'
import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,winged,frieze,jackal,pillar,gate,water,pyramid,palm,panorama,batch,gold,blue,dark,teal,gem,light,sand,rock} from './art.js'
import {motion} from '../crash/motion.js'
const cap=(x,a,b)=>Math.min(b,Math.max(a,x)),red='!#ff5423'
export function challenge(scene,cam,s,fx,renderer){
 const shop=workshop();fx={...fx,shop}
 const stat=group(scene),env=panorama(scene,stat,s===1?2:s,s===2?158:75,true)
 const trial=s===2?flight(scene,stat,cam,fx):s===3?boss(scene,stat,cam,fx):race(scene,stat,cam,fx,s)
 batch(stat)
 const shade=daylight(scene,renderer,fx.mobile,s<2)
 if(s>1)scene.children.find(o=>o.isHemisphereLight).intensity=2.34
 shop.capture(scene,renderer);trial.init?.()
 let t=0,over=0,last,landed=false
 return {...trial,dispose(){shade();shop.dispose()},update(dt,x,y){
  t+=dt
  for(let k=0;k<4;k++){
   if(over)break
   last=trial.step(dt/4,cap(x,-1,1),cap(y,-1,1),t)
   if(last.done){over=t;fx.recover(s);fx.ping()}
  }
  env(t,cam)
  if(over&&t-over>1.7)landed=true
  return {...last,done:landed}
 }}
}
function race(scene,stat,cam,fx,s){
 const {air,tone,ping,toast,mobile}=fx
 const gaunt=s===1
 const canyon=gaunt?null:ravine(scene,stat,fx)
 const spans=gaunt?[[-4,10],[11,21],[22,34],[35,45],[46,58],[59,70]]:[[-4,9],[11,18],[21,29],[34.6,43],[46,53],[58.5,70]]
 const blocks=spans.map(([a,b],i)=>{
 const g=group(scene,0,0,-(a+b)/2),d=b-a
 box(g,gaunt?blue:rock,0,-1.1,0,8,1.8,d)
 for(let j=0;j<6;j++)box(g,gaunt?(j%2?0x46848d:0x407180):j%2?sand:0xffd288,0,-.14,d*((j+.5)/6-.5),7.98,.28,d/6-.021)
 for(const sign of [-1,1]){
 box(g,gold,sign*3.81,0,0,.25,.09,d)
 for(let n=0;n<4;n++)shard(g,gem,sign*3.74,.05,d*((n+.5)/4-.5),.13,.19)
 }
 for(let j=0;j<2;j++)box(g,teal,j?-.37:.37,.043,0,1,.06,.19).rotation.y=j?.55:-.55
 if(canyon)deck(g,d)
 batch(g);return g
 })
 gate(stat,-69,0)
 for(let i=0;i<9;i++)for(const side of [-1,1]){
 if(gaunt)continue
 if(i%3===1)pillar(stat,side*(gaunt?8:13),-5,-i*8,gaunt?19:7+(i%3)*3)
 else {
 const g=group(stat,side*(11+(i%4)),-6,-8*i)
 g.rotation.z=side*.27
 drum(g,rock,0,0,0,4,11,.76,6)
 box(g,sand,0,5.5,0,6,.5,6)
 if(i%2)palm(g,0,6,0,1.6)
 }
 if(!gaunt&&i===6)jackal(stat,side*11,-5,-48,17)


 }
 if(gaunt)water(stat,0,-4,-33,100,130)
 else box(stat,rock,0,-6,-30,140,.3,110)
 const dust=group(scene)
 if(!gaunt){
 for(let j=0;j<165;j++)shard(dust,j%4?0xec9a47:light,Math.sin(j*24)*18,Math.sin(j*.67)*5+3,-(j%38),.063,.09).rotation.z=1.15
 batch(dust)
 }
 const traps=[]
 if(gaunt)for(const d of [17,40,53]){
 const pivot=group(scene,0,8,-d)
 bar(pivot,gold,[0,0,0],[0,-7,0],.15)
 ball(pivot,blue,0,-7,0,1.18);hoop(pivot,gold,0,-7,0,1.2,.13)
 for(let i=0;i<8;i++){const g=group(pivot,0,-7,0);g.rotation.z=i*pi/4;shard(g,gold,0,1.3,0,.25,.53)}
 batch(pivot);traps.push({d,pivot})
 }
 const gateBar=group(scene,0,0,-28)
 const lamp=gaunt?box(gateBar,gem,0,1.5,.52,8,.31,.2):null
 const stopLight=gaunt?box(gateBar,red,0,1.5,.52,8,.31,.2):null
 if(gaunt){box(gateBar,blue,0,3,0,9,6,.91);frieze(gateBar,0,.66,0,9)}
 const wheel=group(scene,0,5,-48)
 if(gaunt)for(let i=0;i<8;i++){const g=group(wheel);g.rotation.z=i*pi/4;box(g,teal,0,2,0,.4,4,.45);shard(g,gold,0,4,0,.5,.83)}
 const decor=raceArt(scene,stat,fx.shop,gaunt,blocks,spans,traps,gateBar,wheel,fx)
 const rocks=[]
 if(!gaunt)for(const d of [14,25,39,49,63]){
 const mark=hoop(scene,red,0,.09,-d,1.48);mark.rotation.x=-pi/2
 const debris=drum(scene,rock,0,9,-d,1,1.82,.7,7)
 rocks.push({d,mark,debris,x:0,age:-1})
 }
 const help=gaunt?'Move forward • Pass on green • Wait for the pendulums':'Run forward • Jump near the gold edge • Jump again in the air'
 let z=0,x=0,h=0,v=0,n=0,j=0,ground=true,safe=2,boost=false,storm=-9,previous=0
 const jump=()=>{if(j<2&&h>=0){j++;boost=j===2;ground=false;v=j===2?motion.boost:motion.launch;air(310,.26,.22,1100)}}
 function reset(){
  x=0;z=spans[n][0]+2.2;h=v=j=0;ground=true;safe=2;storm=z-10;air(520,.53,.19,93);toast(gaunt?'Dust off. Try the next opening!':'A little sandy! Back on solid ground.',1350)
 }
 return {help,jump,fire:jump,step(dt,dx,dz,t){
  if(canyon?.active){
   canyon.wind(t,storm)
   canyon.step(cam,x,z,dt,t,reset)
   if(!canyon.active)cam.position.set(x,1.71,-z)
   return {n,count:6,goal:'Back to the last safe span',demo:'Sand landing!'}
  }
  safe-=dt;previous=z
  x=cap(x+dx*dt*6,gaunt?-3.76:-3.27,gaunt?3.76:3.27);z=cap(z+dz*dt*6.7,spans[n][0]+.08,69)
  if(!ground){v-=dt*motion.gravity;h+=dt*v}
  let hazard=false,open=true
  if(gaunt){
   blocks[2].position.x=1.7*sin(t*1.37);blocks[4].position.x=1.4*sin(t*1.56)
   for(const {d,pivot} of traps){
    pivot.rotation.z=.98*sin(1.69*t+d)
    const close=Math.hypot(x-7*sin(pivot.rotation.z),z-d)<1.43&&Math.abs(8-7*cos(pivot.rotation.z)-h-1)<1.85
    if(close)hazard=true
   }
   wheel.rotation.z=.85*t
   if(Math.abs(z-48)<.5&&Math.abs(x)>2&&h<.55&&cos(8*(wheel.rotation.z+Math.atan2(x,4)))>.42)hazard=true
   gateBar.position.y=cap(2.5+4*sin(t*1.74),0,5)
   // Keep an occupied threshold clear, including a player who stops or backs up.
   if(previous>27&&previous<29)gateBar.position.y=Math.max(3.6,gateBar.position.y)
   open=gateBar.position.y>2.5;lamp.visible=open;stopLight.visible=!open
   if(!open&&z>27&&z<29)z=previous<=27?27:29
  }else{
   if(z>2)storm+=dt*3.4
   canyon.wind(t,storm)
   dust.position.set(2*sin(2*t),sin(1.6*t),-z+3*cos(1.65*t))
   if(storm>z)hazard=true
   for(const r of rocks){
    if(r.age<0&&z>r.d-8){r.age=0;r.x=([25,49].includes(r.d)?x:r.d===39?-2.4:2.4);tone(225,.23)}
    if(r.age>=0)r.age+=dt
    r.mark.visible=r.age>=0&&r.age<1.37;r.mark.position.x=r.x
    r.debris.visible=r.age>=0&&r.age<1.65;r.debris.rotation.z=3*t
    r.debris.position.set(r.x,Math.min(10,11-31*Math.max(0,r.age-.72)**2),-r.d)
    if(r.age>1.22&&r.age<1.4&&Math.hypot(x-r.x,z-r.d)<1.48&&h<1.16)hazard=true
   }
   blocks.forEach((b,i)=>{if(i<n){b.position.y-=dt*4;b.rotation.x+=dt*.44}else if(i===n)b.rotation.z=sin(t*3)*.019})
  }
  const sink=decor.update(t,z)
  let land=spans.findIndex(([a,b],i)=>z>=a&&z<=b&&Math.abs(x-blocks[i].position.x)<4)
  if(ground&&land<0){ground=false;j=1}
  if(land>=n&&h<=0&&h>=-.22&&v<=0){
   if(land>n){n=land;ping();decor.land(t,x,z)}
   j=v=h=0;ground=true
  }
  if(canyon&&h<-.48&&n<spans.length-1){
   z=cap(z,spans[n][1]+1,spans[n+1][0]-1);canyon.start()
  }else if(h< -1.4||hazard&&safe<=0)reset()
  cam.position.set(x,1.71+h-sink,-z);cam.rotation.x=-.21
  const key=mobile?'Jump':'Space'
  return {n,count:6,done:z>=67,goal:gaunt?'Cross the moving causeway':'Reach the sun gate',demo:gaunt?z>22&&z<28?(open?'Gate up • Go!':'Wait for the gate'):z<9?'Jump past the swing':null:z<8?key+' at the edge':(n===2||n===4)&&!boost?key+' ↑   '+key+' ↑ again':rocks.some(r=>r.mark.visible)?'Red circle! Dodge sideways.':storm>z-6?'Sandstorm! Keep moving!':null}
 }}
}
function flight(scene,stat,cam,{tone,air,toast,ping,mobile,shop}){
 const craft=glider(scene,stat,shop),{body}=craft
 const path=[[0,6,14],[4,9,32],[-4,5,51],[-6,11,74],[3,7,98],[6,4,118],[0,10,139]]
 const power=path.map(([x,y,d])=>{const g=group(scene,x,y,-d);shard(g,gem,0,0,0,1,1.75);hoop(g,shop.au,0,0,0,1.7);return g})
 const hazards=[[0,4,42],[-4,13,63],[0,11,86],[5,10,108],[0,4,131]]
 hazards.forEach(([x,y,d])=>{const high=y>=10;drum(stat,0x653583,x,high?y+7:y-6,-d,high?1.9:3,14,high?2:.5,7);shard(stat,red,x,high?y-.4:y+.6,-d,.96,1.5)})
 gate(stat,-151,6,0xb798cf);winged(stat,0,17,-151,1.6)
 let speed=0,started=false,boost=0,x=0,y=6,z=0,vx=0,vy=0,n=0,retry=0
 const fire=()=>{started=true;boost=1.6;air(430,.67,.3,2060)}
 const help=mobile?'Stick steers and climbs. Boost for speed.':'A D steer • W climbs • S dives • Space boosts'
 return {init:craft.init,help,jump:fire,fire,step(dt,dx,dy,t){
  retry-=dt;boost-=dt
  if(started){
   const [a,b,d]=path[n]||[0,10,155]
   const dist=Math.hypot(a-x,b-y)
   speed+=((d-z<6&&dist>2.25?0:boost>0?10:5.9)-speed)*dt*5
   vx+=(dx*7.7-vx)*dt*8.5;vy+=(dy*6.9-vy)*dt*8.5
   x=cap(x+vx*dt,-8,8);y=cap(y+vy*dt,1,14);z+=speed*dt
   if(n<7&&z>d-6&&dist<2.3){power[n++].visible=false;ping()}
   if(hazards.some(([a,b,d])=>Math.abs(d-z)<1.3&&Math.abs(a-x)<2.1&&(b>8?y>b-1.7:y<b+1.7))&&retry<0){
    z-=6;retry=2.5;toast('Watch the red tips!');air(420,.44,.22,82)
   }
   if(n===7&&z>143){x+=(0-x)*dt*2;y+=(10-y)*dt*2}
  }
  body.position.set(x,y+.15*sin(4*t),-z);body.rotation.set(vy*.033,-vx*.036,-vx*.058)
  craft.animate(t,boost>0)
  power.forEach((o,i)=>{o.rotation.y=t+i;o.scale.setScalar(i===n?1:.48)})
  cam.position.set(x*.77,y+2.57,6.4-z);cam.lookAt(x+.3*vx,y+1,-z-10)
  const [a,b,d]=path[n]||[0,10,155]
  return {n,count:7,prompt:started?'Boost':'Fly',done:n===7&&z>=148,goal:'Gather blue crystals',demo:!started?(mobile?'Tap Fly · Steer with stick':'Space to fly · WASD to steer'):n===7?'Fly into the gate':(Math.abs(a-x)>2?(a>x?'Right →  ':'← Left  '):'')+(Math.abs(b-y)>1?(b>y?'Climb ↑':'Dive ↓'):'')||'Steady!'}
 }}
}
function boss(scene,stat,cam,{air,tone,toast,mobile,ping,shop}){
 const giant=sentinel(scene,stat,shop)
 const shield=group(scene,0,8,-9.42)
 for(let j=0;j<8;j++){
 const part=group(shield);part.rotation.z=j*pi/4
 shard(part,shop.au,0,2,0,.86,2.2);shard(part,clay,0,2,.44,.52,1.38)
 }
 shield.scale.setScalar(.49)
 shield.position.y=7
 const core=ball(scene,"!#36c8ff",0,7,-9.1,1.31)
 const target=hoop(scene,light,0,7,-9,1.65)
 const pulse=hoop(scene,gem,0,7,-8.96,1.51,.035)
 const surge=group(scene,0,7,-9)
 for(let j=0;j<4;j++)hoop(surge,j%2?gem:light,0,0,0,1+.14*j,.014).rotation.y=j*.29
 const power=new T.PointLight(0x29faff,0,13);power.position.set(0,7,-7);scene.add(power)
 const wave=group(scene,0,.55,-12)
 box(wave,light,0,0,0,20,.43,.62)
 for(let j=-14;j<=14;j++){
  shard(wave,j%3?gold:light,j*.65,.12,0,.29,.68)
 }
 // A trailing crest stays in sight as the front reaches the player's feet.
 for(let i=1;i<=3;i++){
  box(wave,i===2?gold:light,0,.16, -i*.86,20,.1,.14)
  for(const s of [-1,1])shard(wave,light,s*2.25*i,.47,-i*.86,.21,.9)
 }
 // Curl the ends of the wave upward so the lower HUD cannot hide the approach.
 for(const side of [-1,1]){
  for(let k=0;k<13;k++){
   const u=k/12,x=side*(1.8+u*7.8),y=.22+1.96*Math.sin(u*pi*.88)**2
   const crest=shard(wave,k%2?'!#ffba24':light,x,y*.57,-.23,.46,y*.71)
   crest.rotation.z=-side*.26
   shard(wave,light,x,y*1.33+.37,-.2,.063,.18)
  }
 }
 batch(wave)
 box(wave,gold,0,-.32,0,20,.22,1.26)
 const streak=box(scene,shop.own(new T.MeshBasicMaterial({color:0xff2433,transparent:true,opacity:.48,depthWrite:false})),0,.05,0,3,1,11)
 const warning=hoop(scene,red,0,3.52,-3,1.55,.045)
 const shot=bar(scene,gem,[0,2,3],[0,8,-9],.17)
 const debris=Array.from({length:48},(_,j)=>shard(scene,j%3?gold:gem,0,8,-12,.2+j%4*.1,.57))
 let x=0,z=4,y=0,v=0,hits=0,age=0,lock=0,mark=0,weak=false,phase=0,defeat=0,fireTime=0,ouch=false,delay=0
 const help=mobile?'Jump the wave • Move out of red • Tap Fire when blue':'Space jumps • A D dodge • E fires at blue'
 function fire(){
  if(hits>=6||lock>0)return
  if(!weak){toast('Shield up! Wait for blue.',880);return}
  fireTime=.31;lock=1;hits++;ping();air(1620,.46,.42,112)
  if(hits===6){defeat=.001;air(170,3,.62,970);for(let i=0;i<7;i++)tone(165*1.26**i,.5,.09,.18*i)}
  else {age=0;weak=false;ouch=false}
 }
 return {help,fire,jump(){if(y===0){v=7.4;tone(494,.16)}},step(dt,dx,dz,t){
  age+=dt;lock-=dt;fireTime-=dt;delay-=dt
  x=cap(x+dx*dt*7,-7,7);z=cap(z-dz*dt*4,2,6)
  v-=16*dt;y=Math.max(0,y+v*dt);if(!y)v=0
  phase=Math.min(2,Math.floor(hits/2))
  const jump=phase===0||phase===2&&hits===5
  const attack=hits===0?4.2:phase===2?2.35:3.05
  if(age<attack-1.45)mark=x
  const rel=age-attack
  if(rel>=0&&rel<.05&&delay<0){air(298,.44,.32,61);delay=1}
  const wz=-8+rel*12
  wave.visible=jump&&rel>=0&&wz<8&&!defeat;wave.position.z=wz
  streak.visible=!jump&&rel>=-1.45&&rel<.55&&!defeat;streak.position.set(mark,rel<0?.05:2.05,2);streak.scale.y=rel<0?.12:4
  warning.position.x=mark;warning.visible=streak.visible;warning.scale.setScalar(1.5+.09*sin(12*t))
  const hit=jump?Math.abs(z-wz)<.52&&y<.84:rel>0&&rel<.55&&Math.abs(mark-x)<1.59
  if(hit&&!ouch&&!defeat){
   ouch=true;toast(jump?'Jump as the wave reaches you!':'Move out of the red lane!',1060)
   tone(139,.29);age=0;ouch=false;delay=.45
  }
  weak=rel>(jump?1.22:.63)&&!defeat
  shield.rotation.z=t*.67;shield.visible=!weak&&!defeat
  core.visible=target.visible=weak;target.scale.setScalar(1+.065*sin(8*t))
  pulse.visible=weak;pulse.scale.setScalar(1+.29*(1+sin(t*6)))
  surge.visible=defeat>0&&defeat<1.16
  surge.scale.setScalar(.2+defeat*10)
  power.intensity=weak?46:Math.max(0,fireTime)*420
  shot.visible=fireTime>0
  if(shot.visible){
   const a=new T.Vector3(x+.6,2+y,z-1),b=core.position,d=b.clone().sub(a)
   shot.position.copy(a.lerp(b,.5));shot.scale.y=d.length();shot.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
  }
  if(defeat)defeat+=dt
  debris.forEach((o,j)=>{
   o.visible=!!defeat
   if(defeat){o.position.set(sin(j*37)*defeat*7,9+defeat*(4+j%8)-5*defeat**2,-11+cos(j*3)*defeat*4);o.rotation.z=j+defeat*5}
  })
  giant.root.position.y=-Math.max(0,1-t*.8)*12-3*defeat**2
  giant.head.rotation.y=-x*.04;giant.torso.rotation.x=.055*sin(2*t)+Math.max(0,fireTime)*.6
  giant.arms.forEach((o,j)=>{o.rotation.x=-.26-(jump||j===1?1.34:0)*cap(1-Math.abs(rel+.31),0,1)-defeat*.6})
  giant.animate(t,phase,hits,rel,weak,Math.max(0,fireTime),defeat)
  cam.position.set(x,2+y,z);cam.lookAt(0,7.25,-10)
  const demo=defeat?'Seal shattered!':weak?(mobile?'Tap Fire!':'E  •  Fire at the blue seal!'):jump?(rel<-.45?'Wave coming!':rel<(z+8)/12-.61?'Wait for the wave…':mobile?'Jump now!':'Space • Jump now!'):rel< -1.45?'Watch for red!':'Dodge sideways!'
  return {n:hits,count:6,demo,done:defeat>2.75,goal:['I • Sun wave','II • Stone strike','III • Last stand'][phase]+'   ♥ '+(6-hits),prompt:'Fire'}
 }}
}
