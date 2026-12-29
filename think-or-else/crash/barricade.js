import {sweep} from './defense.js'
import * as T from './assets/three.js'
import {plate,box,cyl,lump,group,mesh,glow,mat,bake,pi,tau,V} from './model.js'
import {smooth} from './scenery.js'
const ink='!#120f30',red='!#ff315e',hot='!#ffdd37',white='!#f1fff7',orange='#e95021',metal='#644ec4'
export function sentry(root){
 const rig=group(root,0,0,-175),body=group(rig),shell=group(body)
 const hoop=(p,c,x,y,z,r,w)=>mesh(p,new T.TorusGeometry(r,w,7,36),c,x,y,z)
 // Beetle carapace and split mandibles, articulated shoulder cannons.
 lump(shell,ink,0,.4,0,3.4,2.78,2.4)
 plate(shell,orange,0,.6,.6,6.38,4.48,2.9,1.4)
 plate(shell,ink,0,1.08,2,5.65,1.95,.73,.75)
 plate(shell,metal,0,2.58,.3,4.12,1.42,2.7,.7)
 const legs=[],eyes=[],arms=[],targets=[],chips=[]
 function core(p,x,y,z,i){
   const hub=group(p,x,y,z)
   hoop(hub,ink,0,0,0,1,.32);hoop(hub,metal,0,0,.23,.89,.15)
   const orb=lump(hub,red,0,0,.19,.79,.79,.52)
   const halo=hoop(hub,hot,0,0,.58,1.42,.078)
   const aura=glow(hub,'#ffd547',0,0,.99,4)
   targets.push({hub,orb,halo,aura,i})
 }
 core(body,0,-.69,2.48,1)
 for(const d of [-1,1]){
   const eye=plate(body,red,d*1.27,1.2,2.4,1.76,.61,.21,.23)
   eyes.push(eye)
   for(let j=0;j<3;j++){
     plate(shell,ink,d*(1.48+j*.38),-.47,2.12,.2,.87,.1).rotation.z=-.34*d
     box(shell,hot,d*(2.93-j*.17),2.2+j*.29,1,.62,.15,.19)
   }
   cyl(shell,orange,d*2.5,3.1,-.25,.05,3.6,.67).rotation.z=-d*.55
   const arm=group(body,d*3,0,0)
   plate(arm,metal,1*d,0,0,3.1,1.5,1.4,.62)
   plate(arm,ink,d*1.7,0,0,2.78,3,2.8,.85)
   plate(arm,orange,d*1.7,1.2,.06,2.93,1.54,2.93,.54)
   for(let j=0;j<3;j++)box(arm,hot,d*(1+j*.47),1.34,1.55,.23,.58,.13).rotation.z=-.32
   bake(arm);core(arm,d*1.7,0,1.5,d+1);arms.push(arm)
   for(const z of [-1,1]){
     const leg=group(rig,d*2.68,0,z*1.13)
     const strut=(x,y,h,w,r,c)=>plate(leg,c,x*d,y,0,w,h,w,.45).rotation.z=d*r
     strut(1.84,4.2,4.85,1.08,1.18,metal)
     strut(4.52,3.2,4.85,1.27,.34,ink)
     strut(4.62,3.07,3.1,1.38,.34,orange)
     strut(4.99,1.81,.42,1.56,.34,hot)
     lump(leg,ink,d*3.88,5,0,1.22,1.22,1.13)
     hoop(leg,red,d*3.88,5,1,.58,.13)
     bake(leg);legs.push(leg)
   }
 }
 bake(shell)
 const shield=mesh(body,new T.SphereGeometry(1,30,16),new T.MeshBasicMaterial({color:'#4acfff',transparent:true,opacity:.29,depthWrite:false}),0,0,0)
 shield.scale.set(3.9,3.72,3.4)
 const bars=group(body)
 for(let k=0;k<5;k++)hoop(bars,'!#60efff',0,(k-2)*1.18,0,3.93-.32*(k-2)**2,.055).rotation.x=pi/2
 bake(bars)
 const length=sweep.start-sweep.end
 const lane=group(root,0,1.05,-(sweep.start+sweep.end)/2)
 const field=box(lane,new T.MeshBasicMaterial({color:'#ff154a',opacity:.45,transparent:true,depthWrite:false}),0,0,0,2,.022,length)
 for(const d of [-1,1])box(lane,red,d,.03,0,.032,.04,length)
 const rails=[-1,1].map(d=>box(lane,hot,d,.055,0,.022,.035,length))
 const wave=group(root),h=sweep.height,z=sweep.depth
 box(wave,red,0,h/2,0,2,h,z*2)
 box(wave,hot,0,h/2,.015,1.97,h*.72,z*2)
 box(wave,white,0,h/2,.027,1.94,h*.36,z*2)
 for(let i=-4;i<=4;i++){
   const fork=box(wave,white,i*.2,h+.012,0,.19,.025,.065)
   fork.rotation.y=(i%2?.8:-.8)
 }
 bake(wave)
 const arc=cyl(root,hot,0,0,0,.14,1)
 const flare=glow(root,'#ff4a29',0,0,0,4,.8)
 const ray=cyl(root,'!#59faff',0,0,0,.12,1)
 for(let i=0;i<32;i++)chips.push(i%3?box(rig,i%2?hot:white,0,0,0,.16,.82,.19):lump(rig,orange,0,0,0,.69,.73,.66))
 const boom=glow(rig,'#ffb129',0,4,3,21)
 return state=>{
   const {clock:t,phase:p,lock,move,open,burst,last,fraction:f}=state
   const q=burst?1-burst/(last?2.5:.78):0,fall=last?smooth((q-.16)/.84):0
   rig.visible=!state.won
   rig.position.y=-5*(1-smooth(t/1.4))
   body.position.y=5+.32*Math.sin(t*3)+.7*f-1.35*Math.sin(pi*q)-5*fall
   body.rotation.z=.06*Math.sin(t*2)+fall*7+.36*Math.sin(q*pi*2)
   body.rotation.y=.1*Math.cos(t*2.4)+fall*12
   body.scale.setScalar(1-fall)
   shield.visible=bars.visible=p===2||p===3
   eyes.forEach((e,i)=>{e.rotation.z=(2*i-1)*(open?-.28:.27);e.scale.y=open?1.5:.86+.14*Math.sin(t*6)})
   arms.forEach((a,i)=>{a.rotation.z=(2*i-1)*(.21+f*.61-(open?.87:0)+.15*Math.cos(t*4+i));a.rotation.x=-.12+q*1.8})
   legs.forEach((l,i)=>{l.rotation.y=(i<2?-1:1)*(i%2?-.54:.55)+.11*Math.sin(t*3+i);l.rotation.z=(i<2?1:-1)*(.12*f+.89*fall);l.position.y=-7*fall})
   lane.visible=lock!=null&&!open&&!burst
   lane.position.x=lock||0;lane.scale.x=move.width
   field.material.opacity=state.attack?.13:.28+.39*f
   rails.forEach((rail,i)=>rail.position.x=(i?1:-1)*(1-f))
   wave.visible=flare.visible=state.attack
   arc.visible=state.attack&&state.front>sweep.start-3
   if(state.attack){
     wave.position.set(lock,1,-state.front)
     wave.scale.x=move.width
     flare.position.set(lock,1.21,-state.front)
     if(arc.visible){
       const a=V(0,body.position.y,-172.7),b=wave.position.clone()
       arc.position.lerpVectors(a,b,.5);arc.scale.y=a.distanceTo(b)
       arc.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize())
       body.position.z=-.5*Math.sin(pi*(sweep.start-state.front)/3)
     }else body.position.z=0
   }
   ray.visible=!!burst&&q<.29
   targets.forEach(({orb,hub,i,halo,aura})=>{
     const active=i===state.lane&&!!open
     orb.material=mat(active?hot:red);aura.visible=halo.visible=active
     halo.scale.setScalar(1+.08*Math.cos(8*t))
     if(i===state.lane&&ray.visible){
       const a=V(state.from.v,2,-state.from.s-.63),b=root.worldToLocal(hub.getWorldPosition(V()))
       ray.position.lerpVectors(a,b,.5);ray.scale.y=a.distanceTo(b)
       ray.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize())
     }
   })
   boom.visible=!!burst;boom.material.opacity=Math.sin(pi*q)*(last?1:.31)
   chips.forEach((c,i)=>{
     c.visible=!!burst&&(last||i<11)
     if(!c.visible)return
     const a=i*2.4,r=q*(last?11:4)
     c.position.set(Math.cos(a)*r+move.side*4.7,4+Math.sin(a)*r+q*(6-10*q),2+Math.sin(i)*r*.48)
     c.rotation.z=tau*q+i;c.scale.setScalar(1-q)
   })
 }
}
