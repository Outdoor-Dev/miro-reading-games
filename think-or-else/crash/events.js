import * as T from './assets/three.js'
import {group,place,plate,box,cyl,lump,tube,label,glow,pool,V,pi,tau,range,mat,bake,mesh,canvas,face} from './model.js'

export const supply=[-4.85,7.63,2.14,'Supply case']
const dark='#1e1833',edge='#745883',gold='!#ffce35',cyan='!#55fdff'
export function effects(scene,machines,[bx,bz]){
 const [x,z,a]=supply,caseRoot=group(scene,x,0,z)
 caseRoot.rotation.y=a
 const boxwork=group(caseRoot)
 plate(boxwork,dark,0,.51,0,1.87,.98,1.12,.11)
 plate(boxwork,'#f0882b',0,.51,0,1.76,.79,1.16,.09)
 for(const dir of [-1,1]){
   box(boxwork,dark,.68*dir,.54,0,.164,1,1.21)
   for(let j=0;j<3;j++)box(boxwork,gold,.68*dir,.42+j*.13,.617,.115,.062,.02).rotation.z=-.31
   cyl(boxwork,edge,.68*dir,1.04,-.53,.088,.36).rotation.z=pi/2
 }
 label(caseRoot,'SUPPLY  /  51',0,.576,.598,1.14,.25,'#fff3b7')
 pool(scene,'#2b052c',x,.021,z,4.4,2.45)
 const lid=group(caseRoot,0,.945,-.56)
 plate(lid,dark,0,.149,.53,1.95,.33,1.25)
 plate(lid,'#fa8538',0,.27,.53,1.81,.19,1.12)
 for(let s of [-1,1])box(lid,edge,s*.68,.2,.56,.19,.34,1.18)
 const latch=box(lid,'!#ff7246',0,.072,1.17,.62,.179,.105)
 const pack=group(caseRoot,0,.82,0),spares=[]
 for(let i=0;i<8;i++){
    const o=group(pack);spares.push(o)
    plate(o,edge,0,0,0,.178,.56,.178)
    box(o,cyan,0,.031,0,.15,.36,.203)
    box(o,'!#fffbdd',0,.307,0,.135,.069,.14)
 }
 const halo=glow(caseRoot,'#59ffe7',0,1.3,.32,2.4)
 const shutters=machines.map(({root,w,h},i)=>{
   const covers=[]
   for(let s of [-1,1]){
    const guard=group(root,0,0,.525)
    plate(guard,dark,s*w/4,0,0,w/2,h-.15,.071)
    plate(guard,'#4a3a67',s*w/4,0,.04,w/2-.13,h-.29,.073)
    for(let k=-3;k<=3;k++)box(guard,edge,s*w/4,.245*k,.11,w/2-.24,.057,.051)
    for(let k=-2;k<=2;k++)box(guard,k%2?gold:dark,s*.11,k*.198,.133,.138,.19,.05)
    label(guard,s<0?'NO':'POWER',s*w/4,0,.175,w/2-.26,.35,'#ff9667')
    bake(guard);covers.push(guard)
   }
   return {covers,w,open:0}
 })
 const arrow=group(scene)
 for(let s of [-1,1])box(arrow,gold,s*.129,.1,0,.37,.093,.091).rotation.z=s*pi/4
 glow(arrow,'#ffb941',0,.1,0,1,.5)
 const gate=group(scene,14.85,2.21,-13.8)
 gate.scale.setScalar(1.4)
 gate.rotation.y=-.57
 const compound=group(gate)
 box(compound,dark,0,-.96,0,11,2.2,2.4)
 box(compound,edge,.49,4.15,1.09,4.62,1.26,.25)
 for(let x of [-1.72,1.72])box(compound,dark,x+.49,2.8,.97,.17,2.14,.2)
 for(let j=0;j<6;j++){
   const h=1.65+(j%3)*.58
   box(compound,dark,(j-2)*1.79,h/2,.1,1.7,h,2)
   for(let k=-1;k<=1;k++)box(compound,j%2?cyan:gold,(j-2)*1.79+.36*k,h-.42,1.125,.24,.17,.015)
 }
 label(compound,'AREA 51',.49,4.15,1.24,4.45,1.12,'#fbf5dd')
 // Radome and radio mast on the far ridge.
 const mast=group(compound,2.76,2.41,.18)
 cyl(mast,edge,0,.39,0,.83,.82,1.07)
 mesh(mast,new T.IcosahedronGeometry(.941,1),new T.MeshBasicMaterial({color:'#5bfcff',wireframe:true}),0,.86,0)
 lump(mast,'#4060a4',0,.89,0,.95,.92,.95)
 cyl(compound,edge,-2.86,3.71,0,.041,4.08,.099)
 for(let j=0;j<4;j++)box(compound,edge,-2.86,5.53-j*.32,0,.5+.28*j,.058,.064)
 lump(compound,'!#ff115c',-2.86,5.9,0,.16,.17,.16)
 const siren=glow(compound,'#ff1367',-2.86,5.95,0,2.01)
 const lamps=[]
 for(let s of [-1,1]){
   const tower=group(compound,s*4.3,0,0)
   for(let k of [-1,1]){
     box(tower,edge,k*.59,2.84,0,.135,5.68,.19)
     for(let i=0;i<4;i++)box(tower,edge,0,i*1.3+.75,0,.11,1.71,.16).rotation.z=k*.74
   }
   box(tower,dark,0,5.58,0,1.93,.5,1.62)
   box(tower,'!#ff7967',0,6.03,0,1.49,.45,1.32)
   box(tower,dark,0,6.4,0,1.78,.33,1.59)
   const beam=group(gate,s*4.3,6.73,0)
   const cone=mesh(beam,new T.ConeGeometry(2.26,17,16,1,true),new T.MeshBasicMaterial({color:'#ffeb9b',transparent:true,opacity:.056,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),0,0,8.49)
   cone.rotation.x=-pi/2
   glow(beam,'#ffd77d',0,0,0,2.08)
   lamps.push(beam)
 }
 bake(compound);bake(boxwork)
 const drone=group(scene),body=group(drone)
 plate(body,edge,0,0,0,1.05,.53,.62)
 box(body,dark,0,0,.28,.94,.327,.18)
 box(body,'!#ff4c70',0,0,.38,.59,.115,.056)
 for(let s of [-1,1]){
  cyl(body,dark,s*.74,.08,0,.351,.25)
  cyl(body,cyan,s*.74,-.06,0,.27,.05)
 }
 glow(body,'#ff1b46',0,0,.46,.99,.7)
 bake(body)
 const arc=group(scene,-3.57,2.54,2.23)
 const bolts=Array.from({length:3},(_,i)=>tube(arc,i?cyan:'!#ffffff',[[0,0,0],[.06,.19,0],[-.095,.291,.06],[.11,.395,.01],[.093,.54,0]],.015,6))
 const debris=Array.from({length:24},(_,i)=>lump(scene,i%2?gold:cyan,0,0,0,.016,.046,.018))
 const rescue=group(scene,bx,0,bz)
 const ray=cyl(rescue,new T.MeshBasicMaterial({color:'#68fff6',depthWrite:false,transparent:true,opacity:.42,blending:T.AdditiveBlending}),0,6,0,.16,12,.29)
 for(let j=0;j<4;j++){
   const hoop=mesh(rescue,new T.TorusGeometry(.59,.025,5,24),cyan)
   hoop.rotation.x=pi/2
 }
 const neon=glow(rescue,'#81ffff',0,1.4,0,4,.82)
 let anim=0,flash=0
 function tick(dt,t,site,fetching,count,finished,focus,cam){
   if(!count)anim=0
   else anim=Math.min(1,anim+dt*1.25)
   halo.visible=fetching;lid.rotation.x=-1.85*anim;pack.visible=fetching;pack.position.y=.78+anim*(.69+.087*Math.sin(t*3))
   latch.material=mat(fetching?cyan:gold)
   spares.forEach((p,j)=>{p.visible=j<count;p.position.x=(j-(count-1)/2)*.205})
   const target=fetching?supply:machines[site]?.root.position
   arrow.visible=focus<0&&(fetching||site<3)
   if(target){
     arrow.position.set(fetching?x:target.x,(fetching?1.98:site===1?3.51:3.08)+.12*Math.sin(t*4),fetching?z:target.z)
     arrow.quaternion.copy(cam.quaternion)
   }
   for(let i=0;i<3;i++){
     const cover=shutters[i]
     cover.open=site>=i?Math.min(1,cover.open+dt*1.55):0
     cover.covers.forEach((o,j)=>{
       o.visible=cover.open<1
       o.position.x=(j?1:-1)*cover.open*cover.w*.52
     })
   }
   siren.material.opacity=.6+.36*Math.sin(t*(site>=2?9:2))
   lamps.forEach((o,i)=>{o.rotation.y=Math.sin(t*.56+i*2)*1.32;o.rotation.x=.16+.32*Math.sin(t*.67+i)})
   const alert=site===2
   drone.position.set((alert?4.9:8.4)*Math.sin(.29*t),(alert?4.11:5.8)+Math.sin(t)*.46,-5.7+.8*Math.sin(t*.56))
   drone.lookAt(cam.position)
   drone.rotation.z=Math.cos(t*.72)*.17
   arc.visible=site===0&&Math.sin(t*14)>.16
   bolts.forEach((o,j)=>{o.rotation.z=Math.sin(t*29+j*2)*.92})
   const b=finished?[bx,1.55,bz]:site===0?[-3.57,2.64,2.23]:site===1?[4.85,3,-.33]:[-2.8,2.5,-3.65]
   debris.forEach((o,j)=>{
     const u=(t*1.46+j/24)%1
     o.visible=site<3||finished
     o.position.set(b[0]+Math.sin(j*82)*u,b[1]+u*1.51-u*u*2,b[2]+Math.cos(j*53)*u)
     o.rotation.z=t*6+j
   })
   rescue.visible=site===3;ray.visible=finished;neon.material.opacity=finished?.95:.22+.55*(.5+.5*Math.sin(4.8*t))
   rescue.children.slice(1,5).forEach((o,j)=>{
     const u=(t*.82+j/4)%1;o.position.y=.7+u*(finished?6:1.49);o.scale.setScalar(.35+u)
   })
 }
 return tick
}
