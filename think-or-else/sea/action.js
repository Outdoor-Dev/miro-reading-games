import {lamp} from './light.js'
import {chapters} from './expedition.js'
import {T,group,pi,tau,sin,cos,navy,teal,lemon,gold,coral,cyan} from './art.js'
import {trench,wreck,vortex,arch} from './habitats.js'
import {ocean} from './ocean.js'
const pink=0xff218d,blue=0x2564aa,white=0xfff9cf,clamp=T.MathUtils.clamp
export const events=chapters.map(c=>c.action)
const hints=chapters.map(c=>c.task)
function sub(A){
 const {scene,oval,drum,ring,box,animate,rod}=A,g=group(scene),rotor=group(g,0,0,.92)
 oval(g,gold,0,0,0,.6,.47,1.07,'metal');oval(g,coral,0,-.115,0,.6,.366,1.059)
 oval(g,blue,0,.275,-.139,.47,.34,.63,'metal')
 for(let side of [-1,1]){
  oval(g,teal,side*.64,0,.17,.39,.1,.43,'metal')
  drum(g,navy,side*.71,0,.26,.147,.61,'metal').rotation.x=pi/2
  oval(g,cyan,side*.71,0,.581,.142,.142,.048,'lit')
  rod(g,gold,[0,.46,0],[.12*side,.78,0],.037)
  oval(g,coral,.12*side,.78,0,.09)
 }
 ring(g,navy,0,0,.92,.34,.062);ring(g,lemon,0,0,.95,.32,.026,'lit')
 for(let i=0;i<4;i++)box(rotor,cyan,0,0,.04,.052,.52,.05,'metal').rotation.z=i*pi/4
 animate(rotor,t=>rotor.rotation.z=t*7)
 A.batch(g);g.userData.moving=true;return g
}
function shark(A){
 const {scene,oval,rod,animate}=A,g=group(scene)
 oval(g,blue,0,0,0,1.12,.99,2.73,'metal')
 oval(g,0xb9e5ff,0,-.31,-.21,1.064,.707,2.72)
 oval(g,0x3e1742,0,-.37,-2.39,.77,.27,.42)
 oval(g,blue,0,.03,-2.09,.89,.48,.84)
 for(let k=-4;k<=4;k++)for(let j of [-1,1]){
  const x=k*.14,z=-2.82+x*x*.62
  rod(g,white,[x,-.36+j*.199,z],[x,-.36+j*.025,z-.04],.077,'',.05,6)
 }
 for(let d of [-1,1]){
  oval(g,white,d*.73,.23,-1.93,.25,.29,.34)
  oval(g,navy,d*.74,.23,-2.17,.143,.189,.158)
  oval(g,white,d*.733,.308,-2.311,.057)
  oval(g,navy,d*.73,.49,-2,.32,.058,.22).rotation.z=d*.32
  rod(g,blue,[d*.77,.03,0],[d*2.23,-.54,1.3],.6,'',.042,5).scale.z*=.29
  for(let j=0;j<3;j++)oval(g,navy,d*1.04,0,-.84+.21*j,.06,.34,.045)
 }
 rod(g,blue,[0,.76,0],[0,2.15,1],.78,'',.03,6).scale.x*=.26
 const tail=group(g,0,0,1.49)
 rod(tail,blue,[0,0,0],[0,0,2.3],.79,'',.2)
 for(let d of [-1,1])rod(tail,blue,[0,0,2.04],[0,1.2*d,2.89],.42,'',.04,5).scale.x*=.45
 animate(tail,t=>tail.rotation.y=.39*sin(5*t))
 A.batch(g);g.userData.moving=true;return g
}
function jelly(A,x,y,z){
 const {scene,animate,oval,tube}=A,g=group(scene,x,y,z)
 oval(g,pink,0,.13,0,.7,.52,.68,'lit');oval(g,0x9a247d,0,-.06,0,.74,.252,.68)
 for(let d of [-1,1]){
  oval(g,white,d*.22,.2,.61,.126,.163,.088)
  oval(g,navy,d*.21,.21,.69,.062,.102,.033)
 }
 for(let i=-2;i<=2;i++)tube(g,0xff8ded,[[i*.21,0,0],[i*.24,-.36,.11],[i*.21-.11,-.64,.03],[i*.26+.04,-.98,.22]],.045,'lit')
 animate(g,t=>{g.position.y=y+.29*sin(t*2+z);g.scale.y=1+.13*sin(t*4+x)})
 A.batch(g);g.userData.moving=true;return g
}
function boat(A,i,x,y,z){
 const {scene,oval,box,rod,ring,drum,sign}=A,g=group(scene,x,y,z)
 const c=[coral,gold,teal][i]
 oval(g,c,0,0,0,1.46,.52,.66,'metal')
 oval(g,white,0,.2,0,1.45,.31,.68)
 box(g,c,-.22,.57,0,1.34,.68,.89)
 for(let k of [-1,0,1])box(g,navy,k*.414-.22,.64,.46,.31,.3,.06)
 box(g,white,-.21,.95,0,1.6,.17,1.14)
 rod(g,navy,[.18,.98,0],[.18,1.83,0],.042);box(g,c,-.13,1.64,0,.62,.31,.055)
 drum(g,navy,-.69,1.14,0,.146,.46);ring(g,coral,.85,.26,.58,.197,.064)
 sign(g,['PIP','ECHO','NOVA'][i],0,.01,.7,1.02,.22)
 A.batch(g);g.userData.moving=true;return g
}
function hoop(A,x,y,z,r){
 const {scene,ring,oval}=A,g=group(scene,x,y,z)
 ring(g,0xf66a11,0,0,0,r,.172,'metal')
 const light=ring(g,lemon,0,0,.11,r,.088,'lit')
 for(let j=0;j<12;j++)oval(g,j%3?gold:cyan,r*sin(j*pi/6),r*cos(j*pi/6),0,.151,.151,.18,'lit')
 g.light=light
 A.batch(g);g.userData.moving=true;return g
}
export function actionStage(A,s,cam,fx){
 const {scene,oval,rod,animate,ring,box,drum,paint}=A
 const {ping,tone,air,toast,mobile}=fx
 ocean(A,false,s,true)
 const chase=s===1,salvage=s===2,final=s===3
 const pilot=sub(A),p=pilot.position
 const lanes=salvage?[[-3,0,-5],[4.8,0,-11],[-3,0,-17]]:final?[[-3.2,4],[3.2,6],[0,3.6]]:chase?[[0,4],[-3.2,6.4],[2.9,4],[.1,2.3],[-2.9,5.9],[3,6.9],[.7,3.7]]:[[0,4],[2.7,5],[-1.8,4.6],[-3,2.65],[.5,6],[2,4]]
 const night=new T.Color(0x02112e),nextFog=new T.Color(salvage?0x551488:0x005e99)
 const prize=chase?lamp(A,scene):null
 if(prize){
  const [x,y]=lanes.at(-1)
  prize.position.set(x,y,-16*lanes.length)
  prize.rotation.z=-1
 }
 const count=lanes.length,targets=[],hazards=[],loot=[],rings=[],trail=[]
 let towing=false,idle=0,hit=null
 const safe=new T.Vector3(),names=['Pip','Echo','Nova'],dest=new T.Vector3(),burst=[],danger=[],splinters=[]
 const landing=group(scene),marker=group(scene)
 const lock=ring(landing,0x36ff96,0,0,0,1.51,.102,'lit')
 for(let j=0;j<2;j++)box(landing,lemon,0,0,0,j?1:.26,j?.26:1,.12,'lit')
 A.sign(landing,'SAFE',0,1.81,0,1.66,.52)
 landing.userData.moving=marker.userData.moving=true;landing.visible=marker.visible=false
 // A light path always leads to the current salvage or rescue objective.
 const crumbs=Array.from({length:8},(_,j)=>{
  const b=group(marker)
  oval(b,navy,0,0,0,1.13,1.13,1.13)
  oval(b,cyan,0,.31,.36,.99,.99,.99,'lit')
  return b
 })
 const magnet=group(scene)
 for(const d of [-1,1]){
  box(magnet,coral,d*.28,0,0,.18,.2,.6)
  box(magnet,white,d*.28,0,-.34,.19,.21,.19)
 }
 box(magnet,coral,0,0,.32,.73,.2,.2);magnet.userData.moving=true;magnet.visible=false
 for(let j=0;j<6;j++){
  const m=ring(scene,[cyan,lemon,0xff60cc][j%3],0,0,0,1,.018,'lit')
  m.userData.moving=true;m.visible=false;burst.push(m)
 }
 let n=0,distance=0,ready=false,t=0,delay=0,end=0,grace=0,flash=0,beast,spin,aim=false,armed=false
 // Lock once as the previous hoop clears. The swimmer has the full lane to evade.
 let bite=null,lastStrike=-1,escape=0,strike
 const target=chase?group(scene):null
 if(target){
  target.userData.moving=true;target.visible=false
  ring(target,0xff244e,0,0,0,1.24,.065,'lit')
  const pulse=ring(target,0xffbe63,0,0,.02,1.24,.035,'lit')
  animate(pulse,()=>pulse.scale.setScalar(1+Math.max(0,bite?.left||0)*.43))
  for(let i=0;i<4;i++){
   const tick=group(target);tick.rotation.z=i*pi/2
   box(tick,0xff3452,0,1.25,0,.11,.61,.06,'lit')
  }
 }
 const start=chase?16:14,radius=chase?1.99:2.15
 // The three magnet pickups assemble a reel, retained on the rescue sub.
 if(salvage||final&&fx.kit?.has(2)){
  const reel=group(pilot,0,.64,.39)
  reel.rotation.z=pi/2
  for(const d of [-1,1])drum(reel,navy,0,d*.39,0,.197,.136,'metal')
  drum(reel,gold,0,0,0,.114,.87,'metal')
  for(let j=0;j<3;j++){
   const cog=group(reel,0,(j-1)*.225,0)
   drum(cog,0xff902a,0,0,0,.206,.176,'metal',1,10)
   for(let k=0;k<8;k++){
    const a=tau*k/8
    box(cog,k%2?lemon:cyan,.201*sin(a),0,.201*cos(a),.09,.177,.062,'lit').rotation.y=a
   }
   A.batch(cog)
   animate(cog,(t,dt)=>{
    cog.visible=final||j<n
    if(towing||flash)cog.rotation.y+=dt*9
   })
  }
 }
 const help=(mobile?'Left stick to steer. ':'W A S D or arrows to steer. ')+hints[s]+(s>1?(mobile?' Tap '+(salvage?'Magnet at each gear.':'Hook beside each boat.'):' Press Space when close.'):'')
 p.set(0,salvage?1.62:4,0)
 if(salvage){
  // The recovered dive light docks on the salvage sub.
  const flood=new T.PointLight(0xffefa1,10,10,1)
  scene.add(flood)
  animate(flood,()=>flood.position.set(p.x,4,p.z-1.45))
  pilot.scale.setScalar(1.14)
  const you=group(scene)
  A.sign(you,'YOU',0,0,0,1.37,.56).rotation.x=-.98
  animate(you,t=>{you.position.set(p.x,p.y+.65+.12*sin(t*4),p.z+1.91);you.visible=!ready})
 }
 if(s<2){
  trench(A,1,14+start*count,9.65)
  if(chase)beast=shark(A)
  arch(A,0,-count*start-10,2.65)
  for(let j=0;j<count;j++){
   const [x,y]=lanes[j],z=-start*(j+1)
   const g=hoop(A,x,y,z,radius);targets.push(g)
   if(j%2)arch(A,0,z-6,2.68)
   if(!chase){
    const pearl=oval(scene,0xffffff,x,y,z,.366,.366,.366,'metal')
    ring(pearl,cyan,0,0,0,1.5,.11,'lit')
    loot.push(pearl)
   }
   if(j>0)hazards.push(jelly(A,x>0?-3.6:3.6,3.2+j%3,z+2))
  }
 }else if(salvage){
  trench(A,s,25,10.9);wreck(A,0,-26,.14)
  for(const [j,[x,,z]] of lanes.entries()){
   const g=group(scene,x,1.5,z)
   for(let l=0;l<10;l++){
    const q=group(g);q.rotation.y=l*tau/10
    box(q,gold,0,.38,.66,.22,.25,.32,'metal')
   }
   for(let k=-1;k<=1;k++)drum(g,k?gold:teal,0,k*.36,0,k?.6:.48,k?.17:.62,'metal')
   for(let k=0;k<6;k++)box(g,lemon,.5*sin(k*pi/3),0,.5*cos(k*pi/3),.12,.41,.12,'lit')
   ring(g,cyan,0,.68,0,.29,.067)
   animate(g,t=>{g.rotation.y=t;g.position.y=1.5+.23*sin(t+j)})
   targets.push(g);rings.push(hoop(A,x,1.54,z,1.28))
   if(j){
    const h=jelly(A,0,1.71,z+2)
    const zone=ring(scene,pink,0,.21,0,1.31,.048,'lit')
    zone.rotation.x=pi/2;zone.userData.moving=true
    danger.push(zone);hazards.push(h)
   }
  }
 }else{
  trench(A,3,23,11.6);spin=vortex(A,0,-20)
  for(const [j,[x,y]] of lanes.entries()){
   const z=-8-j*2.2
   targets.push(boat(A,j,x,y,z));rings.push(hoop(A,x,y+.28,z,2))
  }
  for(let k=0;k<30;k++){
   const shard=group(scene)
   box(shard,k%2?0xb76629:teal,0,0,0,.37,.34,1.7,'metal')
   box(shard,lemon,0,0,.36,.41,.36,.19,'lit')
   shard.userData.moving=true;splinters.push(shard)
  }
  for(let j=0;j<4;j++){
   const warning=ring(scene,pink,0,0,0,1.09,.067,'lit')
   warning.userData.moving=true;danger.push(warning)
   const mine=group(scene)
   oval(mine,pink,0,0,0,.54,.54,.54,'lit')
   for(let k=0;k<8;k++)rod(mine,0xae1772,[0,0,0],[.87*cos(k*pi/4),.87*sin(k*pi/4),0],.16,'',.05)
   ring(mine,white,0,0,0,.6,.033,'lit')
   mine.userData.moving=true;hazards.push(mine)
  }
 }
 // Bubble wake and a retracting cable, both updated in world coordinates.
 const cable=drum(scene,lemon,0,0,0,.069,1,'lit');cable.userData.moving=true;cable.visible=false
 for(let i=0;i<19;i++){
  const o=ring(scene,cyan,0,0,0,.04,.008,'lit');o.userData.moving=true;trail.push(o)
 }
 const anchor=new T.Vector3(),yAxis=new T.Vector3(0,1,0),delta=new T.Vector3()
 function success(){
  const j=n++
  armed=aim=towing=false;grace=2;idle=0
  if(s>=2){
   air(152,.88,.28,1240)
   for(let i=0;i<5;i++)tone((final?325:540)*(1+i*.22),.39,.059,i*.107,'sine')
  }
  ping();toast(final?'Saved '+['Pip','Echo','Nova'][j]+'!':salvage?'Winch part secured!':chase?'Clear!':'Pearl recovered!',740)
  if(s<2){targets[j].visible=false;if(loot[j])loot[j].visible=false}
  else{rings[j].visible=false;flash=.86}
  if(n===count){
   end=final?4.8:chase?2.92:2.46
   fx.recover?.(s)
   air(160,1.5,.24,1380)
   if(chase){tone(930,.35,.06);tone(1460,.44,.05,.16)}
  }
 }
 function fire(){
  if(!ready){ready=true;return}
  if(flash||end||s<2)return
  if(towing||delay)return
  if(final&&!fx.kit?.has(2))return
  if(!armed){toast(salvage?'Follow the dots to the gear.':'Aim at the marked boat.',970);return}
  if(salvage){magnet.visible=true;success();return}
  towing=true;grace=1.35;idle=0
  safe.set([1.45,-1.83,3.7][n],[5.6,3.8,6.5][n],0)
  landing.position.copy(safe);landing.position.z=-1.25
  air(670,.64,.31,137);tone(136,.34,.14);tone(590,.24,.07,.18)
  toast('Hooked! Tow to green +',975)
 }
 function step(dt,x,y){
  t+=dt;grace=Math.max(0,grace-dt);delay=Math.max(0,delay-dt)
  if(!ready&&Math.hypot(x,y)>.16)ready=true
  idle=Math.hypot(x,y)>.12?0:idle+dt
  if(!ready||delay||end||flash)x=y=0
  const speed=dt*(salvage?4.8:towing?3.95:5.55)/Math.max(1,Math.hypot(x,y))
  p.x=clamp(p.x+x*speed,salvage?-7:-5.55,salvage?7:5.55)
  if(salvage)p.z=clamp(p.z-y*speed,-20.5,1)
  else p.y=clamp(p.y+y*speed,1.25,8.35)
  pilot.rotation.z+=(x*-.42-pilot.rotation.z)*dt*7
  pilot.rotation.x+=(y*.24-pilot.rotation.x)*dt*7
  pilot.rotation.y+=(-x*.32-pilot.rotation.y)*dt*8
  for(let j=0;j<trail.length;j++){
   const u=(j*.134+t*1.35)%1
   trail[j].position.set(p.x+sin(j)*.63,p.y+u*.46,p.z+1+u*1.82);trail[j].scale.setScalar(.021+.076*u)
  }
  if(s<2){
   if(ready&&!delay&&!end)distance+=dt*(chase?6.85:5.5)
   p.z=-distance
   if(beast){
    if(ready&&!delay&&!end&&[1,3,5].includes(n)&&lastStrike<n){
     lastStrike=n
     bite={x:p.x,y:p.y,left:1.44,side:p.x>0?-1:1}
     tone(242,.32,.068);tone(165,.34,.065,.43);air(420,1.4,.24,1550)
    }
    escape=Math.max(0,escape-dt)
    target.visible=!!bite
    if(bite){
     const {x:cx,y:cy,side}=bite
     bite.left-=dt
     const wind=Math.max(0,bite.left/1.44)
     target.position.set(cx,cy,p.z+.13)
     // Approach from the side so the ring and sub remain visible until contact.
     // The model faces local -Z. Yaw into the lock, never away from it.
     const angle=side*Math.atan2(1.38+2.6*Math.sqrt(wind),1.39+wind*1.25)
     beast.rotation.set(0,angle,side*.16*sin(t*6))
     beast.position.set(cx+side*(1.38+2.6*Math.sqrt(wind)),cy+.18+wind*.6,p.z+1.39+wind*1.25)
     if(bite.left<=0){
      const caught=Math.hypot(p.x-cx,p.y-cy)<1.24
      target.visible=false;strike=bite;bite=null;escape=.93
      if(caught){
       distance=start*n+1.2;p.z=-distance;delay=.53;grace=2.25
       tone(176,.36);tone(98,.29,.075,.16);air(640,.52,.42,85)
       toast('Chomp! Back one ring. Keep swimming!',1380)
      }else{tone(815,.2);tone(1260,.2,.05,.12);toast('Dodged it!',610)}
     }
    }else{
    beast.position.set(p.x*.54+3.5*cos(t*.4),p.y+.43+.24*sin(t*2),p.z+2.75+.59*cos(t*2)-delay*2.1)
    beast.rotation.z=.145*sin(3*t);beast.rotation.x=.12*cos(3*t)
    beast.rotation.y=(ready?.89:2.26)*cos(t*.4)+.15*sin(5*t)
    if(end){beast.position.x+=7*(2.92-end);beast.rotation.y=-1.42}
    if(escape){
     const u=1-escape/.93,w=u*u*(3-2*u),roll=sin(pi*u)
     // Follow through at the locked coordinates, then bank under the sub.
     beast.position.x=w*beast.position.x+(1-w)*(strike.x+strike.side*(1.38-5*u))
     beast.position.y=w*beast.position.y+(1-w)*(strike.y+.18)-2.55*roll
     beast.position.z=w*beast.position.z+(1-w)*(p.z+1.39)+1.17*roll
     beast.rotation.y=w*beast.rotation.y+(1-w)*strike.side*.78
     beast.rotation.z+=strike.side*roll*.85
    }
    }
    beast.scale.setScalar(.68)
   }
   if(!end&&distance>=start*(n+1)){
    const [tx,ty]=lanes[n]
    if(Math.hypot(p.x-tx,p.y-ty)<=radius+.05)success()
    else{
     distance=start*n+1.2;delay=.58;grace=1.6;p.z=-distance
     tone(168,.35);toast(chase?'Close shave! Try that hoop again.':'Missed it! Aim inside the ring.',1250)
    }
   }
  }else{
   if(flash>0){
    flash=Math.max(0,flash-dt)
    const item=targets[n-1],u=1-flash/.86
    cable.visible=!!flash
    delta.subVectors(item.position,p);cable.position.copy(p).addScaledVector(delta,.5)
    cable.scale.y=delta.length();cable.quaternion.setFromUnitVectors(yAxis,delta.normalize())
    if(final){
     item.position.y+=dt*14*u;item.position.z-=dt*6*u
     item.rotation.z=sin(t*8)*.15;cable.visible=u<.22
    }else{
     magnet.position.lerpVectors(p,item.position,Math.min(1,u*4))
     if(u>.29)item.position.lerp(p,dt*6)
    }
    if(!flash)item.visible=magnet.visible=false
   }
   for(let j=n;j<count;j++){
    const o=targets[j],r=rings[j],v=o.position
    r.visible=j===n&&!flash&&!towing
    if(final&&!(towing&&j===n)){v.y=lanes[j][1]+.32*sin(t*2+j);o.rotation.z=.12*sin(t*3+j);r.position.y=v.y+.28}
    if(j===n){
     if(towing){
      v.x+=(p.x-v.x)*dt*2.38;v.y+=(p.y+.39-v.y)*dt*2.38;v.z+=(-4.5-v.z)*dt*1.82
      o.rotation.z=.12*sin(4*t)
      cable.visible=true
      const hitch=pilot.localToWorld(anchor.set(0,.64,.39))
      cable.position.lerpVectors(hitch,v,.5)
      delta.subVectors(v,hitch)
      cable.scale.y=delta.length();cable.quaternion.setFromUnitVectors(yAxis,delta.normalize())
      dest.copy(safe)
      if(p.distanceTo(safe)<1.49)success()
     }else{
      dest.copy(v)
      aim=Math.hypot(p.x-v.x,salvage?p.z-v.z:p.y-v.y)<(salvage?1.97:1.62)
      if(aim&&!armed&&!flash)tone(811,.17,.045)
      armed=aim&&!flash&&!delay
     }
     r.light.material=paint(armed?0x37ff85:lemon,'lit')
     r.scale.setScalar(1+.067*sin(5*t))
     if(salvage)r.rotation.x=-pi/2
    }
   }
   landing.visible=towing;lock.scale.setScalar(1+.09*sin(t*6))
   marker.visible=!flash&&!end&&!armed
   if(marker.visible)crumbs.forEach((b,j)=>{
    const f=(j*.125+t*.42)%1
    b.position.lerpVectors(p,dest,f*.82+.09)
    if(salvage)b.position.y+=.22
    b.scale.setScalar(.064+.083*f)
   })
   for(const [j,b] of splinters.entries()){
    const a=j*2.4+t*(.36+.08*n),r=4.2+j%7+Math.max(0,4.8-end)*Number(!!end)*4
    b.position.set(sin(a)*r,6+cos(a)*r,-15+j%4)
    b.rotation.set(a,j,a*.82)
   }
  }
  // A moving hazard cannot sting a parked pilot twice. Steer clear to rearm.
  if(hit&&(x||y)&&p.distanceTo(hit.position)>2.75)hit=null
  for(const [j,o] of hazards.entries()){
   if(final){
    const phase=t*.21+j*.47,u=phase%1
    const warn=danger[j],on=ready&&n>0&&j<n&&!end&&!flash
    o.visible=on&&u>.25
    o.position.set(4.1*sin(j*5+Math.floor(phase)),3.42+j*1.46,-14+u*17);o.rotation.z=t*2
    warn.visible=on&&u<.83
    warn.position.set(o.position.x,o.position.y,-.45);warn.scale.setScalar(1+.18*sin(t*6))
   }else if(salvage){
    const zone=danger[j]
    zone.visible=o.visible=!!n&&j<n&&!end
    o.position.x=2.7*sin(t*.85+j*3.1)
    zone.position.set(o.position.x,.21,o.position.z)
   }
   if(!end&&!bite&&ready&&!grace&&!flash&&o!==hit&&o.visible&&p.distanceTo(o.position)<1.17){
    hit=o;tone(187,.36);air(560,.3,.21,115)
    toast(final?(towing?'Shield up! Keep towing.':'Shield up! Dodge pink.'):'Jelly sting! Swim past the pink.',1190)
    delay=.24;grace=3.2
   }
  }
  pilot.visible=true
  if(end){
   for(const [j,o] of burst.entries()){
    const u=(final?4.8:2.46)-end-j*(final?.36:.11)
    o.visible=u>0
    if(o.visible){
     o.position.copy(p);if(final)o.position.set(0,5,-11);else o.position.z-=2;o.scale.setScalar(u*(final?8:11))
     if(salvage)o.rotation.x=pi/2
    }
   }
  }
  if(end){
   end-=dt
   if(!s||salvage)A.scene.fog.color.lerp(nextFog,dt*1.4)
   if(chase){
    const lift=1-end/2.92
    prize.position.lerp(dest.set(p.x,p.y+1.68,p.z+3.4),Math.min(1,dt*5))
    prize.rotation.set(.16,-.34+.35*sin(5*lift),-.92+.22*sin(7*lift))
    prize.scale.setScalar(1+.35*sin(pi*lift))
    A.scene.fog.color.lerp(night,dt*1.65)
    A.scene.fog.density=.022+.14*lift*lift
   }
   if(final){
    spin.scale.x=spin.scale.z=Math.max(.01,end/4.8)
    spin.position.y+=dt*4
    pilot.position.z-=dt*4.9;pilot.position.y+=dt*1.35
    if(end<3.25){
     targets.forEach((b,j)=>{
      b.visible=true;b.position.set((j-1)*3.69,3.2+(3.25-end)**2*1.33,-10-j)
      b.rotation.z=.09*sin(t*3+j)
     })
    }
    for(let j=0;j<trail.length;j++){
     let a=j*tau/trail.length
     trail[j].position.set(sin(a)*5,4+4*cos(a),-4);trail[j].scale.setScalar(.9*sin(pi*end/4.8)+.1)
    }
   }
   if(end<=0)return {done:true}
  }
  if(salvage){
   cam.position.set(p.x*.56,10.8,p.z+6.48);cam.lookAt(p.x*.56,.44,p.z-2)
  }else if(final){
   cam.position.set(p.x*.42,6.73,8.72);cam.lookAt(p.x*.3,4.46,-5)
  }
  else{
   cam.position.set(p.x*.71,p.y+2.28,p.z+(chase?9.24:6.69))
   cam.lookAt(p.x*.79,p.y-.05,p.z-4)
  }
  const prompt=armed&&!towing?(salvage?'Magnet':'Hook'):''
  const goal=end?['Reef cleared!','Shark outswum!','Winch repaired!','All three boats safe!'][s]:salvage?'Recover 3 gold gears':final?(towing?'Tow to green +':'Free '+(names[n]||'the boats')):chase?'Get the light · Escape the shark':'Collect pearls'
  const axes=mobile?'Stick':'W A S D'
  let demo='',arrow=null
  if(!end&&!flash){
   if(s<2)demo=bite?'Dodge! Leave the red circle':ready?'':axes+'  •  Steer through gold'
   else if(prompt)demo=mobile?'Tap '+prompt:'Space  •  '+prompt
   else{
    const dx=dest.x-p.x,dy=salvage?p.z-dest.z:dest.y-p.y
    arrow=-Math.atan2(dy,dx)
    demo=(towing?'Tow to green +':salvage?'Gold gear':'Aim at '+names[n])+'  ·  '+axes
    if(idle>5){
     const horizontal=Math.abs(dx)>Math.abs(dy)
     const key=horizontal?(dx>0?'D':'A'):(dy>0?'W':'S')
     const direction=horizontal?(dx>0?'right':'left'):(dy>0?'up':'down')
     demo=mobile?'Push stick '+direction:'Press '+key
    }
   }
  }
  return {prompt,ready,n,count,goal,demo,arrow,armed:!!prompt,aim,show:!!prompt||!ready,flash}
 }
 return {step,fire,help}
}
