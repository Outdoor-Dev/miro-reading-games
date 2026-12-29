import {horizon,cactus} from './frontier.js'
import {group,cyl,lump,box,plate,glow,pi,tau,label} from './model.js'
import {ring,enamelBatch as batch,sides} from './scenery.js'
import {portals,doors,level,limits} from './facility.js'

const steel='#385796',ink='!#112251',sky='!#45efff',sun='!#ffb544'
export function compound(root){
 horizon(root,64)
 const g=group(root),dishes=[]
 for(let i=0;i<4;i++){
   const a=doors[i-1]||42,b=doors[i],[lo,hi]=limits(b-1),w=hi-lo
   const x=(lo+hi)/2
   for(let s=a;s<b;s++){
     const y=level(s+.5),angle=Math.atan(level(s+1)-level(s))
     const tile=group(g,x,y,-s-.5);tile.rotation.x=angle
     const length=1/Math.cos(angle)
     box(tile,i===1?'!#42578c':i===2?'!#82436a':'!#614879',0,-.29,0,w+1,.58,length+.04)
     for(const d of sides){
       box(tile,ink,d*(w*.5+.25),.48,0,.45,1,length+.02)
       box(tile,sky,d*(w*.5+.25),1,0,.34,.08,length+.01)
       for(let k=1;k<=3;k++)box(tile,ink,d*k*2,0,0,.045,.018,length)
       if(s%2)box(tile,sun,portals[i]-x+d*1.48,.024,0,.12,.035,.68)
     }
   }
   for(const d of sides){
     const edge=d===1?Math.max(hi,limits(b+.1)[1]):Math.min(lo,limits(b+.1)[0])
     const length=Math.abs(edge-portals[i])-2.4
     if(length>0){
       const panel=group(g,portals[i]+d*(2.4+length/2),0,-b)
       for(const y of [1.34,2.94])box(panel,steel,0,y,0,length,.22,.24)
       for(let k=0;k<length;k++)box(panel,k%3?ink:sun,d*(k-length/2+.4),2.12,0,.09,1.86,.12)
     }
   }
 }
 box(g,ink,0,.77,-85,6,.46,7)
 for(const d of sides){
   box(g,steel,d*5.65,1.73,-42.34,6.5,1.77,.34)
   for(let i=0;i<13;i++){
     const s=41+i*3.76,x=d*(13+Math.cos(i*5)*1.4)
     cactus(g,x,-s,3+(i*5)%6)
     lump(g,i%2?'#d87576':'#9f4579',x,.51,-s-2,2.11,1.1,2.6)
   }
   for(const s of [46,68,85]){
     const mast=group(g,d*16,0,-s)
     for(const side of sides)box(mast,steel,side*.89,6,0,.24,12,.36)
     for(let j=0;j<7;j++)box(mast,j%2?sun:ink,0,j*1.69+.91,0,.21,2.44,.21).rotation.z=j%2?.78:-.78
     cyl(mast,steel,0,12,0,1.86,1.08,1.63,8)
     cyl(mast,sky,0,12.55,0,1.91,.2,1.91,8)
     cyl(mast,ink,0,14,0,.11,3.2)
     glow(root,'#ff6341',d*16,15.58,-s,2)
   }
   const turn=group(root,d*14,6.8,-56)
   cyl(g,steel,d*14,3.3,-56,1,6.6,2.3,8)
   const dish=group(turn);dish.rotation.z=d*.9
   cyl(dish,'#87a7cc',0,1,0,4.34,2,1,18)
   cyl(dish,ink,0,2,0,4.32,.13,4.32,18)
   for(let j=1;j<=4;j++)ring(dish,sky,0,2.13,0,j,.045,24).rotation.x=pi/2
   for(let j=0;j<6;j++)box(dish,steel,0,2.2,0,8.4,.11,.09).rotation.y=j*pi/6
   cyl(dish,sun,0,3,0,.13,3.6)
   lump(dish,sun,0,4.93,0,.4,.4,.4)
   dishes.push(batch(turn))
 }
 // Wind-carved shelves beside the outdoor decks. Keep every silhouette
 // outside the playable lip, especially along the sloping radar path.
 for(const [s,d] of [[48,-1],[55,-1],[59,-1],[64,1],[71,1],[75,1],[79,1]]){
   const x=limits(s)[d>0?1:0]+d*1.95
   const y=level(s)
   cyl(g,'#ca6861',x,y*.51,-s,1.32,y,1.92,7)
   cyl(g,'#ffad60',x,y,-s,1.54,.18,1.61,7)
   for(let j=0;j<8;j++){
     const leaf=group(g,x,y,-s);leaf.rotation.y=j*2.4
     lump(leaf,j%3?'#68ce95':'#91ebb1',0,.49,.46,.18,.79,.21).rotation.x=.46+j%3*.26
     lump(leaf,'!#ff5977',0,.95,.37,.09,.23,.13).rotation.x=.46
   }
 }
 const tower=group(g,12,0,-77)
 for(let i=0;i<5;i++)cyl(tower,[steel,sun,ink,sky,steel][i],0,[3,6.14,7.35,7.48,8.75][i],0,[2.45,3.36,4.2,4.27,4.86][i],[6,.34,2.1,1.57,.86][i],i===4?4.43:2.97,10)
 for(let j=0;j<10;j++){
   const rib=group(tower);rib.rotation.y=j*tau/10
   box(rib,ink,0,7.6,3.83,.39,2.35,.38).rotation.x=.42
 }
 label(tower,'COMMAND',0,5.06,3.2,4.4,.89,'#ffbb56')
 for(let j=0;j<3;j++)cyl(tower,steel,j-.5,10,0,.14,4+j*2)
 batch(g)
 // A patrol blimp loses its red running lights when radar goes down.
 const scout=group(root),hull=group(scout)
 lump(hull,steel,0,0,0,2.7,1.54,5.4)
 lump(hull,ink,0,-.43,.14,2.69,1.36,5.31)
 plate(hull,sun,0,-1.28,.7,2.31,.9,3.6,.34)
 for(const d of sides){
   plate(hull,steel,d*1.81,.81,-3.42,.26,2.57,2.86,.39).rotation.z=-d*.54
   for(let j=0;j<4;j++)box(hull,sky,d*1.18,-1.36,2.2-j*.88,.08,.41,.61)
   lump(hull,sun,d*2.34,0,-.8,.62,.56,2.42)
 }
 batch(hull)
 const lamp=glow(scout,'#ff5044',0,-1.89,.1,6,.88)
 return f=>{
   const a=f.time*.095+.34
   scout.position.set(23*Math.sin(a),13+.83*Math.sin(a*3),-64-25*Math.cos(a))
   scout.rotation.y=pi/2-a;scout.rotation.z=.13*Math.cos(a*2)
   lamp.visible=f.armed;lamp.material.opacity=.51+.38*Math.sin(f.time*3)
   dishes.forEach((turn,j)=>{
     if(f.armed)turn.rotation.y=Math.sin(f.time*.7+j)*.85
     else turn.rotation.y*=.9
   })
 }
}
