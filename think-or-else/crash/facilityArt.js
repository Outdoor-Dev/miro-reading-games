import {compound} from './compound.js'
import {hangar} from './hangar.js'
import * as T from './assets/three.js'
import {box,cyl,lump,mesh,group,plate,tube,glow,pool,bake,canvas,face,label,mat,pi,tau} from './model.js'
import {projection} from './beams.js'
import {rooms,doors,level,portals,crates,prizes} from './facility.js'
import {pass} from './canyon.js'

const black='!#111026',steel='!#223e70',rim='!#687db3',white='!#aeedff',teal='!#1afcff',red='!#ff254a',gold='!#ffbb28'
const ring=(p,c,r,y,z)=>mesh(p,new T.TorusGeometry(r,.035,6,36),c,0,y,z)
function monitor(p,x,y,z,kind){
 const g=group(p,x,y,z)
 plate(g,black,0,0,0,2.5,1.55,.2)
 const screen=canvas(512,288,(c,w,h)=>{
   c.fillStyle='#091c38';c.fillRect(0,0,w,h)
   c.strokeStyle='#1f5c77';c.lineWidth=2
   for(let i=0;i<17;i++){
     c.strokeRect(0,0,i*32,h);c.strokeRect(0,0,w,i*32)
   }
   c.strokeStyle='#5af8fe';c.lineWidth=4
   c.font='bold 29px monospace';c.fillStyle='#9effef'
   c.fillText(['CAM 07   •   HANGAR','PILOT   /   LAB 03','UFO   /   LOCKDOWN','CAM 19   •   EAST'][kind],14,34)
   c.save();c.translate(250,157)
   if(kind===1){
     c.fillStyle='#bdfa48';c.beginPath();c.ellipse(0,-5,85,91,0,0,tau);c.fill()
     for(const d of [-1,1]){
       c.fillStyle='#151236';c.beginPath();c.ellipse(d*37,0,17,30,d*.52,0,tau);c.fill()
       c.fillStyle='white';c.beginPath();c.arc(d*33,-11,7,0,tau);c.fill()
     }
     c.strokeStyle='#482453';c.beginPath();c.arc(0,63,18,pi+.4,tau-.4);c.stroke()
   }else if(kind===2){
     for(const r of [30,64,109,175]){c.beginPath();c.ellipse(0,8,r,r*.36,0,0,tau);c.stroke()}
     c.beginPath();c.arc(0,3,85,pi,tau);c.stroke()
   }else{
     for(let i=0;i<5;i++)c.strokeRect(-198+i*34,-90+i*18,396-i*68,180-i*36)
     for(const a of [-1,1])for(const b of [-1,1]){
       c.beginPath();c.moveTo(205*a,99*b);c.lineTo(62*a,18*b);c.stroke()
     }
   }
   c.restore();c.fillStyle='#ff4562';c.fillRect(461,17,22,18)
   c.fillStyle='#00112752';for(let j=0;j<h;j+=6)c.fillRect(0,j,w,2)
 })
 face(g,screen,0,0,.111,2.31,1.35)
}
function machine(p,r){
 const {v,s,color,station:i}=r,tint='!'+color
 const g=group(p,v,level(s),-s);g.rotation.y=-Math.sign(v)*pi/2
 box(g,black,0,.46,0,2.64,.92,1.12)
 plate(g,'#595175',0,1.43,0,2.93,2.58,1.04,.31)
 plate(g,black,0,1.57,.53,2.63,1.96,.09,.2)
 for(const u of [-1,1]){
   box(g,tint,u*1.28,1.53,.62,.063,1.45,.07)
   box(g,steel,u*1.29,.44,.54,.21,.88,.24)
 }
 box(g,tint,0,.26,.59,2.22,.07,.07)
 label(g,['01  /  SECURITY','02  /  RADAR','03  /  VAULT','04  /  BADGE'][i],0,2.31,.585,2.29,.32,color)
 const moving=group(g,0,1.43,.63)
 if(i===0){
   for(let k=0;k<4;k++){
     const x=k*.51-.765
     tube(g,tint,[[x,1,.605],[x,1.38,.605],[x+.17,1.55,.605],[x+.17,1.9,.605]],.026,6)
     for(const y of [1,1.9])cyl(g,gold,x+(y>1?.17:0),y,.62,.093,.081).rotation.x=pi/2
     box(moving,tint,x,.09,0,.13,.12,.065)
   }
 }else if(i===1){
   for(let n=1;n<=3;n++)ring(g,tint,.177*n,1.43,.62)
   for(let n=0;n<4;n++)box(g,'!#237452',0,1.43,.6,1.19,.017,.02).rotation.z=pi*n/4
   box(moving,tint,.31,0,.06,.64,.05,.05)
   glow(moving,color,.46,.04,.1,.65,.8)
 }else if(i===2){
   for(let k=0;k<5;k++){
     const x=(k-2)*.41
     cyl(g,rim,x,1.43,.64,.127,1.03)
     cyl(moving,tint,x,0,.05,.095,.81)
   }
 }else{
   plate(g,steel,0,1.48,.64,1.8,.9,.12)
   box(g,black,0,1.42,.72,1.59,.21,.12)
   box(moving,tint,0,.21,.15,1.53,.053,.03)
   for(let j=0;j<4;j++)box(g,tint,j*.21-.32,1.16,.72,.131,.073,.04)
 }
 const lamp=glow(g,color,0,1.54,.97,3,.4)
 pool(p,color,v*.79,level(s)+.027,-s,4.5,4,.46,true)
 return {moving,lamp,g}
}
export function facilityArt(){
 const scene=new T.Scene(),root=group(scene,pass[0],0,pass[1])
 scene.background=new T.Color('#17112f');root.rotation.y=-pi/2
 const shell=group(root),rigs=[],cams=[],warnings=[],gates=[]
 const landscape=compound(root)
 for(const [i,s] of doors.entries()){
   const shell=group(root,portals[i]);
   const color=rooms[[0,1,2,4][i]].color
   const pair=[]
   for(const d of [-1,1]){
     box(shell,steel,d*3.48,3.5,-s,2.75,5,.52)
     box(shell,black,d*2.34,3.3,-s,.63,4.6,.82)
     box(shell,'!'+color,d*2.21,3.18,.435-s,.112,3.82,.09)
     for(let k=0;k<9;k++)box(shell,k%2?gold:black,d*2.51,1.34+k*.405,.45-s,.21,.4,.073)
     const leaf=group(root,portals[i]+d*1.04,1,-s)
     plate(leaf,['#3373c7','#108baf','#ff8214','#7459ce'][i],0,2.06,0,2.09,4.2,.31,.12)
     for(let k=0;k<6;k++)box(leaf,k%2?steel:'!#334f85',0,.46+k*.58,.17,1.95,.508,.08)
     box(leaf,black,-d*.83,2.15,.25,.37,4,.15)
     box(leaf,red,-d*.83,2.15,.34,.056,3.52,.035)
     label(leaf,'0'+(i+1),d*.14,2.11,.226,1.18,1.02,'#a3a7ce','#343451','900 93px sans-serif')
     bake(leaf);pair.push(leaf)
   }
   gates.push(pair)
   box(shell,black,0,5.44,-s,9.5,1.36,.72)
   label(shell,['SURVEILLANCE','UFO   /   VAULT','CLEARANCE','RADAR RUSH'][i],0,5.23,.415-s,4.92,.71,color)
   warnings.push(lump(root,red,portals[i],4.62,.34-s,.22,.105,.18))
   for(const d of [-1,1]){
     for(let j=0;j<4;j++)box(shell,steel,d*3.58,1.75+.93*j,-s-.32,1.91,.76,.2)
     box(shell,teal,d*3.58,3.38,-s-.46,.13,3.68,.11)
   }
   bake(shell)
   if(i<2)camera(portals[i]+2.94,.75-s,i)
   if(i===1)camera(portals[i]-2.94,.75-s,2)
   if(i>=2)camera(portals[i]+2.94,.75-s)
 }
 function camera(x,z,index){
   // Keep the swivel fixed to the overhead lintel when the lens tips down.
   box(shell,steel,x,4.89,z-.42,.27,.22,1.08)
   cyl(shell,rim,x,4.67,z,.085,.41)
   const cam=group(root,x,4.35,z)
   cam.rotation.order='YXZ'
   lump(cam,black,0,.21,0,.18,.18,.18)
   box(cam,'#aaa7cb',0,0,0,.72,.53,.81)
   cyl(cam,black,0,0,.43,.25,.23).rotation.x=pi/2
   const eye=glow(cam,'#ff1b42',0,0,.6,.82,.93)
   const lens=cyl(cam,red,0,0,.58,.139,.063)
   lens.rotation.x=pi/2
   cams.push({cam,eye,lens,index,beam:index==null?null:projection(root,'#ff183d')})
 }
 for(const [s,v] of crates){
   const g=group(shell,v,1,-s)
   for(let j=0;j<2;j++){
     plate(g,'#605375',0,.55+j*1.11,0,1.6,1.09,1.49,.14)
     for(const d of [-1,1])box(g,black,d*.57,.52+j*1.11,0,.14,1.09,1.51)
     label(g,'A / 51',0,.54+j*1.11,.75,.87,.35,'#ffd650')
   }
 }
 for(let i=0;i<4;i++){
   const r=rooms[[0,1,2,4][i]]
   rigs.push(machine(root,r))
   const g=group(shell,-Math.sign(r.v)*(i===2?5.3:i===1?4.35:8.3),3.53,-r.s)
   g.rotation.y=Math.sign(r.v)*pi/2
   box(g,steel,0,.02,-.25,.48,1.78,.38)
   monitor(g,0,0,0,i)
   if(i===1)g.position.y=5.04
 }
 // A real capsule behind a lifting shield and a card sliding out of the reader.
 const vault=group(root,7,1,-69.3);vault.rotation.y=-pi/2
 plate(vault,black,0,1.58,-.4,3.25,3.32,.63)
 for(const d of [-1,1])cyl(vault,rim,d*1.32,1.56,.2,.17,3.25)
 for(const y of [.22,2.99])cyl(vault,gold,0,y,0,1.28,.14)
 const shutter=group(vault,0,0,.91)
 for(let i=0;i<8;i++)box(shutter,i%2?steel:rim,0,.47+i*.32,0,2.48,.297,.11)
 label(shutter,'FLIGHT CORE',0,1.62,.07,2.18,.43,'#ffcb6a')
 const core=group(vault,0,1.63,.27)
 mesh(core,new T.OctahedronGeometry(.59),teal).scale.y=1.29
 for(const s of [-1,1])ring(core,gold,.91,0,0).rotation.x=s*1.16
 glow(core,'#52fff7',0,0,0,3,.92)
 const card=group(rigs[3].g,0,1.42,.77)
 plate(card,'!#f3d1ff',0,0,0,1.04,.62,.053)
 label(card,'PASS 51',0,0,.036,.93,.31,'#ffc5ff')
 glow(card,'#da5aff',0,0,0,1.9,.6)
 const stars=prizes.map(([s,v])=>{
   const shape=new T.Shape()
   for(let i=0;i<=10;i++){
     const r=i%2?.207:.47
     shape[i?'lineTo':'moveTo'](Math.sin(i*pi/5)*r,Math.cos(i*pi/5)*r)
   }
   const star=mesh(root,new T.ExtrudeGeometry(shape,{depth:.107,bevelEnabled:false}),gold,v,2.16,-s)
   glow(star,'#ffff68',0,0,0,1.81,.73)
   return star
 })
 const sirens=[]
 for(let i=0;i<5;i++)for(const d of [-1,1]){
   box(shell,black,d*2.63,3.42,-83-i,.52,4.86,1.05)
   box(shell,gold,d*2.32,3.33,-83-i,.145,4.4,.32)
   sirens.push(glow(root,'#ff092b',d*2.02,3.6,-81-i,4,.85))
 }
 box(shell,black,0,3.43,-87,9,5,.5)
 label(shell,'RADAR RUSH',0,3.15,-86.66,3.65,.73,'#ff4868')
 label(shell,'LAB 03',0,2.49,-86.66,2,.4,'#ffbe63')
 const run=hangar(root,rigs)
 bake(shell)
 let lastTime=0,cover=0,print=0
 const targets=[rigs[0].g,rigs[1].g,rigs[2].g,core,rigs[3].g,card,null,...stars]
 return {scene,hit(i,ray){
   const target=targets[i]
   if(!target||!target.visible)return false
   target.updateWorldMatrix(true,true)
   return ray.intersectObject(target,true).some(hit=>hit.object.isMesh)
 },animate(f,travel=0){
   const t=f.time,dt=t<lastTime?0:t-lastTime
   lastTime=t
   if(f.phase===0)cover=print=0
   if(f.phase>=3)cover=Math.min(1,cover+dt*1.29)
   if(f.phase>=5)print=Math.min(1,print+dt*1.6)
   shutter.position.y=cover*2.86
   core.visible=f.phase===3;core.rotation.y=t*1.83;core.position.y=1.58+Math.sin(t*3)*.13
   card.visible=f.phase===5;card.position.z=.77+print*.28;card.rotation.x=-print*.35
   stars.forEach((o,i)=>{o.visible=!f.stars.has(i);o.rotation.y=t*1.85;o.position.y=2.21+Math.sin(t*2)*.15})
   rigs.forEach(({moving,lamp},i)=>{
     lamp.material.opacity=f.target.station===i?.34+.24*Math.sin(4*t):.08
     if(i===1)moving.rotation.z=travel&&f.phase===1?-tau*travel:t*2
   })
   run(f,f.checks);landscape(f)
   if(travel){
     if(f.phase===0)rigs[0].moving.position.y=.92+.89*travel
     if(f.phase===2)rigs[2].moving.scale.y=.18+.72*travel
     if(f.phase===4)rigs[3].moving.position.y=1.06+.43*travel
   }
   gates.forEach((pair,i)=>{
     pair.forEach((o,k)=>o.position.x=portals[i]+(2*k-1)*(1.04+f.gaps[i]*2.16))
     warnings[i].material=mat(f.locked?Math.sin(t*7)>0?gold:red:f.gaps[i]===1?teal:red)
   })
   cams.forEach(({cam,lens,eye,index,beam},i)=>{
     const active=f.armed&&beam
     if(beam)beam.rig.visible=!!active
     if(active){
       const {v,s,r}=f.scans[index],{x,y,z}=cam.position
       const dx=v-x,dz=-s-z,h=level(s)+.035,dy=y-h
       cam.rotation.y=Math.atan2(dx,dz)
       cam.rotation.x=Math.atan2(dy,Math.hypot(dx,dz))
       const k=.6/Math.hypot(dx,dy,dz)
       beam.show(x+dx*k,y-dy*k,z+dz*k,v,h,s,r,t)
     }else{
       cam.rotation.y=f.phase===6?-.51+Math.sin(t*1.3+i)*.58:0
       cam.rotation.x=f.phase===6?.44:1.26
     }
     eye.visible=!!active||f.phase===6
     lens.material=mat(eye.visible?red:teal)
   })
   for(const light of sirens){light.visible=f.phase===6;light.material.opacity=.38+.26*Math.sin(t*7)}
 }}
}
