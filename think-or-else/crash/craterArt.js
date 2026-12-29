import {iris,ring,enamelBatch,smooth} from './scenery.js'
import * as T from './assets/three.js'
import {box,lump,mesh,cyl,plate,group,glow,pool,label,bake,pi,tau,mat,canvas,face} from './model.js'
import {origin} from './expedition.js'
import {cells,shelves,landing,stash,blastRadius,fissures,active,cycle} from './crater.js'
import {chamber,treasure} from './labArt.js'
import {alien} from './alien.js'
const black='!#17132e',steel='!#51527b',ice='!#43f8ff',pink='!#ff338e',gold='!#ffce32'
const rock=['#654069','#8f4c72','#693887','#524278']
export function craterArt(){
 const {scene,root}=chamber(origin,'#17123d'),fixed=group(root)
 const prize=treasure(root,stash,1.84)
 const disc=(p,c,x,y,z,r,w=.06)=>mesh(p,new T.TorusGeometry(r,w,6,32),c,x,y,z)
 const sky=canvas(1536,768,(c,w,h)=>{
   const grad=c.createLinearGradient(0,h*.24,0,h*.58)
   ;['#110d38','#282360','#78349b','#ed5796','#ff945e'].forEach((col,j)=>grad.addColorStop(j*.25,col))
   c.fillStyle=grad;c.fillRect(0,0,w,h)
   for(let i=0;i<1400;i++){
     c.fillStyle=i%3?'#d4eaff':'#ff77ec'
     c.fillRect((i*91.43)%w,(Math.sin(i*61.3)+1)*h*.23,1+i%5*.18,1.35)
   }
 })
 const night=mesh(root,new T.SphereGeometry(124,40,26),new T.MeshBasicMaterial({map:sky,side:T.BackSide}))
 const moon=group(root,0,0,0)
 mesh(moon,new T.CircleGeometry(11,64),'!#fff6c7',20,26,-87)
 glow(moon,'#ff609f',20,26,-88,57,.81)
 disc(moon,'!#ffaaaf',20,26,-87,13,.17)
 for(let j=0;j<5;j++)box(moon,'!#ffb2a3',20,17.1+j*1.2,-86.8,12+j*1.9,.41-j*.06,.05)
 const rockWall=(x,z,h,i)=>{
   lump(fixed,rock[i%4],x,.37,z,3.4,h,3.84).rotation.z=(i%5-2)*.14
   lump(fixed,rock[(i+1)%4],x,h*.49,z,2.52,h*.68,2.33)
 }
 box(fixed,'!#4a315a',0,.73,-65,30,.52,85)
 for(let i=0;i<22;i++){
   const z=-24-4*i
   for(const d of [-1,1]){
     rockWall(d*(13+Math.sin(i)),z,3+((i*7+d)%6),i)
     rockWall(d*(21+i%3*4),z-5,6+((i*13+d)%10),i+2)
     if(i%3!==1){
       const x=d*9.95
       for(let j=0;j<4;j++){
         const h=1.3+(j*3+i)%5*.61
         cyl(fixed,j===1?'#47ebf3':i%2?'#ff58bf':'#5f71ff',x,.86+h*.43,z+j*.41,.04,h,.63,5).rotation.z=.15*(2-j)
       }
       glow(fixed,i%2?'#ff36ca':'#2cf7ff',x,1.91,z,5,.65)
       pool(fixed,i%2?'#d628a5':'#3288eb',x,1.001,z,10,6,.77,true)
     }
     for(let j=0;j<6;j++){
       const x=d*(.3+(i*3.574+j*2.64)%9)
       lump(fixed,j%2?'!#342446':'!#6e426c',x,.99,z+j*.58,.2+j*.11,.018,.4)
     }
   }
 }
 for(let j=-5;j<=5;j++)rockWall(j*4,-112,5+(j*j)%8,j+5)
 for(const s of [33,57,65,98]){
   const g=group(fixed,0,0,-s)
   for(const d of [-1,1]){
     box(g,steel,d*9.98,3.8,0,1.12,7.38,1.1)
     box(g,black,d*8,7.66,0,1.53,6.96,1.42).rotation.z=d*.92
     box(g,ice,d*7.79,7.3,.74,.2,5.94,.14).rotation.z=d*.92
     for(let j=0;j<4;j++)box(g,gold,d*(6+j),9.41,.91,.38,.67,.14).rotation.z=-.47
   }
   box(g,black,s===33?3:0,9.67,0,s===33?13:20,1,1.7)
   if(s===57)label(g,'TWIN ARCHES',0,9.7,.92,6,.88)
 }
 const dish=group(fixed,-10,7,-87);dish.rotation.z=.54
 cyl(dish,black,0,-5,0,.5,10)
 cyl(dish,steel,0,0,0,4,1.37,1.5)
 cyl(dish,pink,0,.71,0,4,.11)
 cyl(dish,black,0,2,0,.13,3.8)
 lump(dish,gold,0,4,0,.47,.4,.47)
 for(const {s,v,h} of shelves){
   box(fixed,black,v,1+h/2,-s,3,h,3)
   box(fixed,steel,v,.8+h,-s,3.05,.34,3.05)
   box(fixed,ice,v,.94+h,-s,3.06,.065,3.06)
   for(let j=-3;j<=3;j++)box(fixed,gold,v+j*.36,.8+h,-s+1.55,.17,.24,.04).rotation.z=.49
 }
 const fuel=cells.map(({s,v,h,digit,name},i)=>{
   const g=group(root,v,2.26+h,-s)
   cyl(g,gold,0,0,0,.39,1.04,.39,6)
   for(const d of [-1,1])cyl(g,black,0,d*.54,0,.53,.21,.53,6)
   box(g,ice,0,0,.36,.18,.74,.07)
   glow(g,'#ffcf23',0,0,0,4,.8)
   label(fixed,'0'+(i+1)+' / '+name.toUpperCase(),v,5.95,-s,4.2,.65,'#ffda45')
   disc(fixed,gold,v,1.04+h,-s,1.23,.045).rotation.x=pi/2
   const wave=disc(root,gold,v,1.21+h,-s,1,.035)
   wave.rotation.x=pi/2
   return {g,wave}
 })
 const sparks=fissures.map(s=>{
   box(fixed,black,0,1.031,-s,20,.05,1.1)
   const g=group(root,0,1.06,-s)
   box(g,pink,0,0,0,20,.085,.8)
   for(let j=-23;j<=23;j++)cyl(g,j%2?pink:gold,j*.42,.37,0,.01,.78,.26,4)
   bake(g)
   return g
 })
 for(const d of [-1,1])box(fixed,steel,6*d,3.55,-24,7.4,6,1)
 box(fixed,black,0,3.6,-22.1,5,6,.25)
 const rumble=fault(root)
 label(fixed,'UFO   /   UPLINK',0,5.3,-105,5,.94,'#fff36b')
 plate(fixed,black,0,2.1,-105,6.5,3,.75)
 for(let j=0;j<3;j++)box(fixed,ice,0,1.45+j*.65,-104.58,4.92,.17,.08)
 const gate=group(root,0,0,0)
 for(const o of fixed.children.slice(-4))gate.add(o)
 // A recessed hatch below a hovering saucer, visible from the far arches.
 for(const d of [-1,1]){
   box(fixed,black,d*6.4,3.4,-105,8.1,5.1,1.2)
   box(fixed,ice,d*2.35,3.11,-104.29,.13,4.3,.18)
 }
 box(fixed,steel,0,.86,-106,5,.29,6)
 cyl(fixed,black,0,7.4,-110,13.8,2.48,5.6,32)
 cyl(fixed,ice,0,8.66,-110,13.9,.16,13.88,32)
 cyl(fixed,steel,0,9.97,-110,5,2.5,13.8,32)
 lump(fixed,'#478bfa',0,10,-110,6.4,4.45,6.4)
 for(let i=0;i<18;i++){
   const a=tau*i/18
   cyl(fixed,i%3?gold:pink,10.61*Math.sin(a),7.8,10.61*Math.cos(a)-110,.45,.43)
 }
 const lift=group(fixed,0,0,-106.65)
 for(const d of [-1,1]){
   box(lift,'#34376b',d*2.55,3,0,.38,5,4.2)
   for(let j=-1;j<=1;j++)box(lift,ice,d*2.31,3,j*1.53,.14,4,.16)
 }
 box(lift,black,0,3,-2,5,5,.3)
 for(let i=0;i<6;i++)box(lift,'!#3b4490',0,1.4+i*.67,-1.77,4.55,.54,.23)
 disc(lift,ice,0,3,-1.59,1.52,.054)
 label(lift,'BOARD',0,3,-1.46,3.52,.86,'#5effde')
 const pilot=alien();root.add(pilot.root);pilot.root.position.set(-1.77,1,-103)
 const bots=Array.from({length:5},()=>{
   const g=group(root)
   lump(g,'#fa5059',0,0,0,.92,.8,.75)
   plate(g,black,0,0,.58,1.32,.72,.36,.2)
   for(const d of [-1,1]){
     box(g,pink,d*.32,.09,.78,.37,.16,.06).rotation.z=d*.43
     cyl(g,steel,d*.87,0,0,.32,.64)
     cyl(g,ice,d*.87,-.33,0,.28,.19)
   }
   glow(g,'#ff2455',0,0,.82,2.38)
   bake(g)
   const pop=group(root)
   for(let k=0;k<9;k++)lump(pop,k%2?gold:pink,1.32*Math.cos(k*2.4),1.23*Math.sin(k*2.4),.6*Math.sin(k),.19,.22,.18)
   bake(pop)
   return {g,pop}
 })
 const blast=group(root),wave=disc(root,ice,0,0,0,1,.035)
 wave.rotation.x=pi/2
 const hit=disc(blast,pink,0,0,0,blastRadius,.087);hit.rotation.x=pi/2
 const flash=glow(blast,'#ff206b',0,.24,0,6,.84)
 const bolt=lump(root,'!#fffbbd',0,0,0,.24,.24,.24)
 const wake=Array.from({length:5},(_,i)=>lump(root,i<2?gold:pink,0,0,0,1,1,1))
 const path=(obj,{from,s,v,y},u)=>{
   obj.position.set(from.v+(v-from.v)*u,from.y+(y+.15-from.y)*u+.63*Math.sin(pi*u),-from.s+(from.s-s)*u)
 }
 glow(bolt,'#ff198c',0,0,0,8)
 bake(fixed)
 return {scene,animate(state,s,v){
   const {clock:t,shot,pulse}=state
   gate.position.y=state.opened*4.53
   night.position.z=moon.position.z=-s
   prize(t,state.star)
   pilot.pose(0,true,t+3);pilot.root.visible=s>80
   sparks.forEach((g,i)=>{g.scale.y=active(t,i)?.92+.15*Math.sin(t*28):.035;g.visible=cycle(t,i)>2.18})
   rumble(t)
   fuel.forEach((p,i)=>{
     if(!state.bag.has(i))p.t=null
     else p.t??=t
     const a=p.t==null?0:smooth((t-p.t)/.65)
     p.g.visible=a<1;p.g.rotation.y=t*2+a*6
     p.g.position.y=2.26+cells[i].h+.16*Math.sin(t*3)+a*1.8
     p.g.scale.setScalar(1-a*a)
     p.wave.visible=a>0&&a<1;p.wave.scale.setScalar(.6+2*a)
     p.wave.position.y=1.2+cells[i].h+2.6*a
   })
   for(const b of state.bots){
     const {g,pop}=bots[b.i],q=8-b.down
     const fall=q<.68,rise=b.down>0&&b.down<.81
     const k=fall?q/.68:rise?1-b.down/.81:1
     const arc=Math.sin(pi*k)
     // Rebuild on the moving patrol orbit to avoid a jump at reactivation.
     const x=rise?5.2*Math.cos(t*.83+b.i*3.4):b.v
     const z=rise?b.home+3*Math.sin(t*.72+b.i):b.s
     const y=3.16+.42*Math.sin(3*t+b.i)
     g.visible=fall||rise||!b.down
     g.position.set(x,y+(fall?1.25*arc-1.6*k:rise?-1.7*(1-k)+.34*arc:0),-z)
     g.rotation.set(fall?k*4:0,Math.atan2(v-x,z-s)+(rise?tau*smooth(k):0),fall?k*9:Math.sin(t*3)*.16)
     const size=fall?1-k*k:rise?smooth(k)+.19*arc:1
     const squash=fall?.43*Math.sin(pi*Math.min(1,k*4)):0
     g.scale.set(size*(1+squash),size*(1-squash),size)
     pop.visible=q<.83||rise
     pop.position.set(x,y+(rise?arc:1.6*Math.sin(q*4)-q),-z)
     pop.rotation.z=rise?-k*3:q*3
     pop.scale.setScalar(rise?arc:1.7*Math.sin(pi*Math.min(1,q/.83))**.58)
   }
   blast.visible=bolt.visible=!!shot
   for(const dot of wake)dot.visible=!!shot&&!shot.burst
   if(shot){
     const f=shot.progress
     blast.position.set(shot.v,shot.y+.12,-shot.s)
     flash.material.opacity=shot.burst?1:.21+.23*Math.abs(Math.sin(t*11))
     path(bolt,shot,f)
     if(!shot.burst)wake.forEach((dot,i)=>{
       path(dot,shot,Math.max(0,f-(i+1)*.035))
       dot.scale.setScalar(.185-.029*i)
     })
     bolt.scale.setScalar(shot.burst?.61:.25)
   }
   wave.visible=!!pulse&&pulse.age<.48
   if(wave.visible){wave.position.set(pulse.v,pulse.y,-pulse.s);wave.scale.setScalar(.2+pulse.age*21)}
 }}
}

// The fault lifts fragments of a broken orbital ring above the ridge.
function fault(root){
 const stone=group(root),drift=group(root),clouds=[]
 for(const d of [-1,1]){
   for(let i=0;i<18;i++){
     const z=-27-i*4.5,x=d*(11+Math.cos(i*7))
     const h=3.6+2.7*Math.sin(i*1.51+d)
     for(let j=0;j<4;j++){
       const c=['#472455','#b04478','#fc9285','#753975'][j]
       cyl(stone,c,x,h*(.58+j*.12),z,2.35-j*.19,h*.135,2.56-j*.19,7)
     }
     for(let j=0;j<3;j++){
       const strip=lump(stone,['!#784168','!#a34b78','!#562d62'][j],d*(6.5+j*.84),.992+j*.001,z,1.7,.008,4)
       strip.rotation.y=d*.18*Math.sin(i)
     }
     if(i%3===1){
       const spear=group(stone,d*(15+i%3),6,z)
       spear.rotation.z=d*(.14+i%4*.12)
       cyl(spear,'#45327e',0,2,0,.36,17,3.15,5)
       cyl(spear,'!#60efee',0,9.6,0,.43,1.06,.73,5)
       cyl(spear,'#9bfaff',0,11.6,0,.04,3,1.22,5)
       ring(spear,'!#26e6ef',0,8.75,0,1.8,.072,7).rotation.x=1.32
     }
   }
   const arch=group(stone,d*14,9,d===1?-76:-50)
   arch.rotation.set(.22,d*-.45,d*.36)
   for(let j=0;j<20;j++){
     if([1,2,7,14,18].includes(j))continue
     const block=group(arch);block.rotation.z=tau*j/20
     box(block,'#673470',0,12,0,3.48,2.5,2.3)
     for(const a of [-1,1]){
       box(block,j%3?ice:gold,0,12,a*1.17,3.47,.31,.07)
       box(block,'#ff9074',0,13.19,a*1.07,3.98,.33,.44)
     }
     box(block,black,0,10.82,0,3.27,.51,1.82)
   }
   const plume=group(root,d*18,0,d===1?-76:-50)
   for(let j=0;j<3;j++){
     const beam=cyl(plume,new T.MeshBasicMaterial({color:'#32f4fa',transparent:true,opacity:.23-j*.061,depthWrite:false}),0,16,0,.17+j*.87,32,1+j)
     clouds.push(beam)
   }
   glow(plume,'#24f6fa',0,11,0,20,.69)
   for(let j=0;j<13;j++){
     const x=d*(14+Math.sin(j*21)*4),y=9+j*.98,z=plume.position.z+Math.cos(j*11)*7
     lump(drift,j%2?'#bb508a':'#723689',x,y,z,1.36,.67,.93)
     cyl(drift,ice,x,y-.52,z,.65,.16,.4,5)
   }
 }
 // Airlock faces back toward the lab, outside the walkable space.
 iris(stone,-22.35,2.2,'LAB','#84ffbf')
 for(const d of [-1,1])for(let j=0;j<4;j++){
   box(stone,'#312356',d*(3+j*1.7),3.8,-24.57,1.41,6.6,.29)
   box(stone,'!#75ffbb',d*(3+j*1.7),4,-24.77,.19,3.98,.1)
 }
 enamelBatch(stone);enamelBatch(drift)
 return t=>{
   drift.position.y=.85*Math.sin(t*1.3)
   drift.position.x=.47*Math.cos(t)
   clouds.forEach((o,i)=>o.scale.x=o.scale.z=1+.28*Math.sin(t*2+i))
 }
}
