import {disc,ring,enamelBatch} from './scenery.js'
import * as T from './assets/three.js'
import {box,plate,mesh,cyl,group,label,lump,glow,pool,mat,bake,pi,tau} from './model.js'
import {projection} from './beams.js'
import {pass} from './canyon.js'
import {cargo,entry,door,marks,sections,barriers,patrols} from './rush.js'
import {alien} from './alien.js'

const black='!#101027',navy='!#232643',steel='!#495376',blue='!#53ecff',red='!#ff1545',gold='!#ffb536',green='!#52ff99'
const tones=['#1bf4ec','#819bff','#ffbc38','#d26aff','#3bffff']
export function rushArt(){
 const scene=new T.Scene(),root=group(scene,pass[0]+entry,0,pass[1])
 scene.background=new T.Color('#140f29');root.rotation.y=-pi/2
 const bays=[],fans=[],alarms=[]
 const bay=s=>Math.max(0,marks.filter(x=>s>=x).length-1)
 for(let i=0;i<5;i++){
   const fixed=group(root),tint='!'+tones[i]
   bays.push(fixed)
   const start=marks[i]-(i?0:4),end=marks[i+1]||208,L=end-start,z=-(start+end)/2
   box(fixed,black,0,.7,z,15,.55,L)
   box(fixed,black,0,8.4,z,15,.45,L)
   for(const d of [-1,1]){
     for(const edge of [start,end])box(fixed,navy,d*9,4.4,-edge,5.1,8,.3)
     if(!i)box(fixed,navy,d*7.1,4.4,-.5,.46,8,5)
     if(i===4)box(fixed,navy,d*7.1,4.4,z,.46,8,L)
     for(let j=0;j<3;j++)cyl(fixed,j===0?tint:steel,d*(4.4+.6*j),7.75,z,.21,L).rotation.x=pi/2
     for(let j=0;j<2;j++)box(fixed,tint,d*(5.9+.16*j),1.014,z,.05,.012,L)
   }
   for(let k=0;k<Math.ceil(L/3);k++){
     const s=start+(k+.5)*L/Math.ceil(L/3)
     for(let j=-2;j<=2;j++){
       box(fixed,(j+k)%2?'!#282a48':'!#353857',j*2.77,.966,-s,2.74,.07,L/Math.ceil(L/3)-.035)
       for(const d of [-1,1])box(fixed,black,j*2.77+d*1.21,1.006,-s+1.2,.14,.01,.07)
     }
     for(const d of [-1,1]){
       if(k%4===0||i===4||s<4){
       box(fixed,black,d*6.82,4.28,-s,.22,5.17,2.87)
       box(fixed,steel,d*6.68,4.54,-s,.12,3.56,2.61)
       for(let j=0;j<4;j++)box(fixed,navy,d*6.6,3.38+j*.71,-s,.097,.52,2.33)
       }
       box(fixed,tint,d*6.49,1.68,-s,.18,.092,2.79)
       if(k%3===0){
         box(fixed,black,d*6.59,4.64,-s,.4,7,.51)
         box(fixed,tint,d*6.37,5.48,-s,.063,2.5,.14)
         box(fixed,steel,d*5.69,7.2,-s,3.35,.51,.44).rotation.z=d*-.69
         box(fixed,black,d*2.35,7.87,-s,1.23,.49,1.56)
         box(fixed,tint,d*2.35,7.61,-s,.9,.07,1.3)
         pool(fixed,tones[i],d*2.35,1.021,-s,5.6,5.9,.18,true)
       }
       if(k%4===2){
         const lamp=glow(fixed,'#ffaa38',d*6.02,3.1,-s,2.6,.44)
         alarms.push(lamp);cyl(fixed,gold,d*6.37,3.1,-s,.17,.48)
       }
     }
     if(k%3===0)box(fixed,steel,0,8,-s,14,.47,.39)
   }
   const arch=-marks[i]-2.5
   box(fixed,black,0,6.93,arch,14,2.53,.97)
   label(fixed,'0'+(i+1)+'   /   '+sections[i].toUpperCase(),0,6.41,arch+.51,7.9,1.21,tones[i])
   for(const d of [-1,1]){
     box(fixed,tint,d*5.72,5.83,arch+.51,2.17,.11,.06)
     box(fixed,green,0,1.018,-marks[i]+d*.2,13.06,.018,.07)
     const panel=group(fixed,d*6.37,3,-marks[i]-1)
     panel.rotation.y=-d*pi/2
     label(panel,'SAVE  0'+(i+1),0,0,0,2.07,.61,'#72ffac')
   }
 }
 const first=bays[0],end=bays[4]
 box(first,black,0,4,2,14,7,.4)
 for(const d of [-1,1]){
   box(first,black,d*4.78,4,-.97,4.72,6,5.65)
   for(let j=0;j<5;j++)box(first,gold,d*2.36,3.33,1-j,.14,4.4,.32)
   box(end,navy,d*4.65,4,-190,4.45,7,16.1)
   box(end,black,d*4.65,4,-182.14,4.6,7,.46)
   for(let k=0;k<8;k++){
     box(end,k%2?gold:steel,d*2.39,3.87,-183-2*k,.123,5.74,.41)
     box(end,blue,d*1.77,1.02,-183-2*k,.094,.012,1.5)
   }
 }
 for(const [i,b] of cargo.entries()){
   const g=group(bays[bay(b.s)],b.v,1,-b.s)
   const paint=['!#8e53ae','!#386fbb','!#ad7734','!#188598'][i%4]
   box(g,paint,0,b.h/2,0,b.w*2,b.h,b.l*2)
   for(let k=-2;k<=2;k++)box(g,navy,.54*k,b.h+.015,0,.28,.034,b.l*1.43)
   for(const d of [-1,1]){
     for(let k=-3;k<=3;k++)box(g,navy,d*(b.w+.025),b.h/2,k*b.l*.24,.075,b.h-.65,b.l*.118)
     box(g,blue,d*(b.w+.08),b.h-.24,0,.04,.085,1.36)
   }
   for(const d of [-1,1]){
     box(g,steel,d*(b.w-.19),b.h/2,0,.25,b.h+.01,b.l*2+.05)
     box(g,steel,0,b.h/2,d*(b.l-.19),b.w*2+.05,b.h,.24)
     for(const y of [.28,b.h-.28])box(g,black,0,y,0,b.w*2+.08,.26,b.l*2+.09)
     const face=group(g,0,b.h/2,d*(b.l+.06));if(!b.machine)face.scale.y=.62;if(d<0)face.rotation.y=pi
     if(b.machine){
       plate(face,'#344c6b',0,0,0,3.13,3.31,.28)
       const fan=group(bays[bay(b.s)],b.v,1+b.h/2,-b.s+d*(b.l+.24))
       fans.push(fan)
       cyl(face,black,0,0,.17,1.25,.08,1.25,32).rotation.x=pi/2
       for(let j=0;j<8;j++){
         const a=tau*j/8
         box(fan,'!#6d78ae',Math.sin(a)*.65,Math.cos(a)*.65,0,.33,1.08,.08).rotation.z=-a+.37
       }
       cyl(face,blue,0,0,.3,.25,.14).rotation.x=pi/2
       for(let j=-3;j<=3;j++)box(face,black,j*.37,0,.38,.06,2.65,.08)
     }else{
       for(let j=-1;j<=1;j++)box(face,paint,j*.93,0,0,.8,2.73,.13)
       for(const a of [-1,1])box(face,navy,0,0,.1,.23,4.43,.17).rotation.z=a*.88
       label(face,'CARGO  '+(17+i),0,.3,.2,2.63,.67,'#ffe97c')
       for(let j=-3;j<=3;j++)box(face,gold,j*.41,-1.28,.21,.22,.32,.07).rotation.z=-.47
     }
   }
 }
 const gates=barriers.map(s=>{
   const g=group(bays[bay(s)],0,1,-s),grid=group(root,0,1,-s),lamps=[]
   for(const d of [-1,1]){
     box(g,black,d*6.35,2.63,0,.78,5.26,.64)
     for(const x of [2,6.05])lamps.push(box(grid,red,d*x,.04,0,x===2?4:.13,x===2?.04:4.76,.34))
   }
   box(g,black,0,5.1,0,13.5,.81,.68)
   const signs=['WAIT','GO','CLOSING'].map((a,i)=>label(grid,a,0,5.11,.36,2.85,.62,['#ff5073','#65ffb0','#ffce65'][i]))
   const bars=group(grid)
   for(let j=0;j<5;j++){
     box(bars,red,0,.48+j*.91,0,12.44,.114,.11)
     box(bars,'!#ffd4d2',0,.48+j*.91,.067,12.39,.033,.025)
   }
   pool(bars,'#ff102b',0,.05,0,17,3,.86,true)
   bake(bars)
   return {grid,bars,lamps,signs,s}
 })
 const drones=patrols.map(({light})=>{
   const g=group(root),fans=[]
   if(light){
     box(g,steel,0,1.04,0,.2,2,.21)
     cyl(g,black,0,.4,0,.57,.7)
     cyl(g,gold,0,.05,0,.58,.14)
   }else{
     plate(g,'#8596be',0,.29,0,1.54,.77,.91,.25)
     plate(g,black,0,.33,.465,1.35,.48,.22)
     for(const d of [-1,1]){
       box(g,red,d*.31,.32,.592,.38,.094,.04).rotation.z=-d*.23
       cyl(g,black,d*1.02,.47,0,.486,.24)
       cyl(g,blue,d*1.02,.46,0,.49,.065)
       fans.push(box(g,steel,d*1.02,.63,0,1.11,.04,.16))
     }
   }
   lump(g,red,0,0,0,.34,.21,.34);glow(g,'#ff2a41',0,-.08,.06,1.94,.85)
   const beam=projection(root,light?'#ff7033':'#ff1237')
   return {g,fans,beam}
 })
 const shutter=group(root,0,0,-door)
 for(let i=0;i<8;i++)box(shutter,i%2?navy:steel,0,i*.73+.37,0,5.14,.71,.36)
 for(let j=-6;j<=6;j++)box(shutter,gold,j*.385,.25,.23,.19,.44,.066).rotation.z=-.47
 label(shutter,'LOCKDOWN',0,1.52,.22,3.61,.79,'#ff4455')
 box(end,black,0,7.18,-door,14,2,.63)
 label(end,'ALIEN LAB   /   03',0,6.9,-door+.37,5.3,.88,'#76fffc')
 box(end,black,0,4,-208,14,8,.3)
 for(const d of [-1,1]){
   for(let i=0;i<6;i++)box(end,blue,d*(2.45+i*.6),3.54,-207.7,.18,4.83,.11)
   cyl(end,navy,0,3.75+d*2.44,-206.65,1.8,.51)
   cyl(end,blue,0,3.75+d*2.21,-206.65,1.79,.13)
 }
 cyl(end,new T.MeshBasicMaterial({color:'#5cfdee',transparent:true,opacity:.19,depthWrite:false}),0,3.75,-206.65,1.69,4.44,1.69,40)
 const pilot=alien()
 root.add(pilot.root);pilot.root.position.set(.32,1.69,-206.6)
 fans.forEach(f=>f.children.forEach(o=>o.userData.live=true))
 bays.forEach(bake);bake(shutter)
 const cycle=serviceDecks(bays)
 return {scene,animate(f,s){
   const t=f.time
   cycle(t)
   bays.forEach((b,i)=>b.visible=s<marks[i]+83&&s>marks[i]-45)
   alarms.forEach(l=>l.material.opacity=.47+.36*Math.sin(t*5))
   fans.forEach(f=>f.rotation.z=t*2)
   gates.forEach(({grid,bars,lamps,signs,s:x},i)=>{
     grid.visible=Math.abs(s-x)<52
     const {open,warn}=f.gates[i]
     bars.visible=!open
     lamps.forEach(o=>o.material=mat(warn?gold:open?green:red))
     signs.forEach((o,j)=>o.visible=j===(warn?2:open?1:0))
   })
   drones.forEach(({g,beam,fans},i)=>{
     const p=f.probes[i]
     g.visible=beam.rig.visible=Math.abs(s-p.s)<49
     if(!g.visible)return
     g.position.set(p.fromV,p.y,-p.fromS)
     g.rotation.y=.23*Math.sin(t*2+i)
     g.rotation.z=p.light?0:.12*Math.cos(t*2+i)
     fans.forEach(r=>r.rotation.y=t*17)
     beam.show(p.fromV,p.y,-p.fromS,p.v,1.044,p.x,p.r,t)
   })
   shutter.visible=pilot.root.visible=s>155
   shutter.position.y=1+f.gap
   if(f.remaining!=null)alarms.forEach(l=>l.material.opacity=.65+.32*Math.sin(t*7))
   if(pilot.root.visible)pilot.pose(0,true,2+t)
 }}
}
// Recessed service decks beyond the cover perimeter. Nothing here projects
// into the playable strip. Red is reserved for active security.
function serviceDecks(bays){
 const motion=[]
 bays.forEach((bay,i)=>{
   const g=group(bay),tint='!'+tones[i],hull=['#246381','#4a4dab','#8f5733','#423172','#197488'][i]
   const z=-marks[i]-22
   if(!i){
     for(let j=-3;j<=3;j++){
       box(g,steel,0,3.4+j*.64,1.65,4.8,.55,.22)
       box(g,navy,0,3.5+j*.64,1.51,4.8,.22,.1)
     }
     for(const d of [-1,1])box(g,gold,d*.85,3.4,1.33,.26,4.65,.12).rotation.z=-d*.37
     const hatch=group(g,0,3.4,1.17);hatch.rotation.y=pi
     label(hatch,'BASE   /   SEALED',0,0,0,3.6,.79,'#ffca4b')
   }
   for(const d of [-1,1]){
     const rail=group(g,d*7,0,z);rail.rotation.y=-d*pi/2
     box(rail,hull,0,.53,-2.6,42,.88,6)
     box(rail,navy,0,8.5,-2.6,42,.64,6)
     box(rail,i===3?black:hull,0,4,-6,43,10,.4)
     for(const y of [1.36,2.05,6.74])box(rail,y===2.05?tint:steel,0,y,.29,42,.1,.12)
     for(let k=-2;k<=2;k++){
       const x=k*7
       if(i===3){
         for(let j=-2;j<=2;j++){
           const h=2.6+2.68*Math.cos(j*2+k)
           box(rail,'!#353364',x+j*1.4,h/2,-4.7,1.32,h,.92)
           for(let a=1;a<h;a+=.52)box(rail,a>3?tint:gold,x+j*1.4,a,-4.15,.78,.14,.04)
           box(rail,'!#c997ff',x+j*1.4,6+Math.sin(k*15+j),-5.7,.069,.07,.04)
         }
       }else if(i===2){
         disc(rail,black,x,4,-2,3.27,.8)
         ring(rail,gold,x,4,-1.59,2.87,.1,18)
         const rotor=group(bay,d*8.35,4,z+d*x);rotor.rotation.y=-d*pi/2
         const blades=group(rotor)
         for(let j=0;j<10;j++){
           const fin=group(blades);fin.rotation.z=tau*j/10
           box(fin,'#dc8d46',0,1.67,0,.68,2.03,.29).rotation.z=.35
         }
         disc(blades,blue,0,0,.14,.89,.3,8)
         disc(blades,navy,0,0,.34,.62,.24,8)
         enamelBatch(blades);motion.push(t=>blades.rotation.z=t*d*1.13)
       }else if(i===1){
         for(const a of [-1,1]){
           cyl(rail,'#252448',x+a*1.61,4,-3,1.47,8)
           for(let j=0;j<9;j++)cyl(rail,j%3?tint:steel,x+a*1.61,1.4+j*.72,-3,1.49,.34,1.49,10)
         }
       }else{
         for(let j=0;j<3;j++){
           box(rail,j===1?'#fab226':hull,x,2+j*2,-4,6.49,1.9,2.6)
           for(let l=-3;l<=3;l++)box(rail,navy,x+l*.8,2+j*2,-2.66,.48,1.55,.1)
         }
       }
     }
     if(i===0||i===3){
       const crane=group(bay,d*8.1,6.9,z)
       box(crane,gold,0,0,0,1.58,.88,3)
       for(const a of [-1,1]){
         box(crane,steel,0,-1,a*.68,.18,2,.18)
         box(crane,gold,0,-2.5,a*1.1,.32,1.5,.36).rotation.x=-a*.35
       }
       box(crane,tint,0,-2,0,.74,.39,2.61)
       enamelBatch(crane);motion.push(t=>crane.position.z=z+Math.sin(t*.39+d)*12)
     }
   }
   enamelBatch(g)
 })
 return t=>motion.forEach(fn=>fn(t))
}
