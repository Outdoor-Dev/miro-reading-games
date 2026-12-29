import * as T from './assets/three.js'
import {group,box,plate,cyl,tube,mesh,glow,lump,canvas,pi,tau} from './model.js'
import {enamelBatch as batch,ring,disc,sides,starfield,sequencer} from './scenery.js'
const ink='!#100e30',pearl='#d1e8ff',jade='#17b5ca',violet='#704bd0',gold='!#ffcc40',hot='!#ff67bb',ice='!#68fffe'
export function orbitDeck(root,panels){
 const g=group(root),spin=[],power=[],progress=sequencer()
 const gradient=canvas(1024,512,(c,w,h)=>{
   const sky=c.createLinearGradient(0,103,0,347)
   ;['#0e103a','#143180','#933dde','#ff9073','#701284'].forEach((x,i)=>sky.addColorStop(i/4,x))
   c.fillStyle=sky;c.fillRect(0,0,w,h)
   for(let i=0;i<700;i++){
     const x=71.37*i%w,y=(1+Math.cos(7.9*i))*134
     c.fillStyle=i%5?'#ffdaa6':'#84fafe';c.fillRect(x,y,1+(i%3)*.5,1.4)
   }
 })
 mesh(root,new T.SphereGeometry(92,36,18),new T.MeshBasicMaterial({side:T.BackSide,map:gradient}),0,0,-133)
 // A deep return hatch looks back down the boarding tunnel.
 for(let i=0;i<5;i++){
   ring(g,i%2?pearl:ice,0,3.25,-104.4+i*.84,2.51,.17,10)
   for(let j=0;j<10;j++){const p=group(g,0,3.25,-103.98+i*.84);p.rotation.z=tau*j/10;box(p,ink,0,2.67,0,1.77,.1,.87)}
 }
 disc(g,ink,0,3.25,-99.8,4,.33)
 for(const d of sides){
   plate(g,violet,d*4.7,4.58,-104,4.45,8.65,.66,.73)
   box(g,ink,d*5.25,4.49,-104.44,1.15,6,.36)
   for(let i=0;i<6;i++)disc(g,ice,5.25*d,1.98+i*.86,-104.72,.22,.11,6)
 }
 // A planetarium canopy above the cockpit, and ribbed engine intakes.
 starfield(g,28,9,-150,6.7,'#fb664b')
 starfield(g,-27,6,-136,4.6,'#39badc')
 for(const d of sides){
   const motor=group(g,d<0?-12.14:5.89,3.97,-113);motor.rotation.y=-d*pi/2
   disc(motor,ink,0,0,0,3.09,.38)
   for(const [r,c] of [[2.96,pearl],[2.53,hot],[1.87,violet],[1.3,ice]])ring(motor,c,0,0,.24,r,.113)
   for(let j=0;j<18;j++){
     const p=group(motor);p.rotation.z=j*tau/18
     plate(p,j%3?jade:pearl,0,2.34,.33,.47,.86,.23,.14).rotation.z=.4
   }
   const hub=group(root,d<0?-11.71:5.46,3.97,-113);hub.rotation.y=-d*pi/2
   for(let i=0;i<3;i++)box(hub,gold,0,0,0,.156,2.63,.1).rotation.z=i*pi/3
   disc(hub,ink,0,0,.072,.8);disc(hub,hot,0,0,.175,.5,.1,6)
   spin.push(batch(hub))
   for(let j=0;j<3;j++){
     const v=-3+d*(7.61-j*.46)
     const path=[[v,7,-105],[v,6.3,-110],[v,6.76,-116],[v,6.44,-119],[d*3.6,5.13,-122]]
     tube(g,j===1?hot:violet,path,.18,28)
   }
   tube(g,pearl,[[4+d*9.8,1.25,-135],[4+d*9.8,2.14,-144],[4+d*9.4,3.86,-151],[d*3,6.29,-153]],.19,28)
   const pod=group(g,4+d*6.61,0,-151.53)
   cyl(pod,ink,0,1.85,0,1.01,1.6,.61,10)
   cyl(pod,ice,0,2.51,0,1.02,.12)
   plate(pod,jade,0,3.31,-.42,2.52,1.14,.49,.33).rotation.x=-.31
   for(let k=0;k<7;k++)box(pod,k%3?gold:hot,k*.29-.87,2.69,0,.16,.09,.31)
   if(d===1)for(let j=0;j<6;j++)for(const side of sides){
     const trace=group(g,side*(3.2+.43*j),.99,-139-1.63*j)
     box(trace,ice,0,.031,0,.056,.036,2.9)
     cyl(trace,ice,0,.04,1.45,.148,.04,.148,6)
   }
 }
 for(const [i,{g:panel}] of panels.entries()){
   const trim=group(panel)
   for(const d of sides){
     tube(trim,i<2?pearl:jade,[[d*.76,.09,.48],[d*1.55,1,.53],[d*1.56,2.51,0],[d*1.19,3.74,-.61]],.123)
     disc(trim,i%2?gold:ice,d*1.46,1.51,.48,.145,.087,6)
   }
   batch(trim)
   const flash=glow(panel,i===1?'#ffc53f':'#54fffc',0,2.35,.37,5)
   power.push(flash)
 }
 const planets=group(root,5,6.02,-144)
 for(let i=0;i<5;i++){
   const r=1.17+i*.76
   ring(planets,i%2?ice:gold,0,0,0,r,.021).rotation.x=pi/2
   const a=i*4.21
   lump(planets,[gold,hot,'#1ae997',jade,'#fc9a41'][i],Math.cos(a)*r,0,Math.sin(a)*r,.32,.33,.32)
 }
 lump(planets,gold,0,0,0,.82,.82,.82)
 glow(planets,'#ffad26',0,0,0,4)
 batch(planets)
 const bearing=group(root,0,6.33,-128)
 for(const r of [1.62,2.13,2.35])ring(bearing,r===2.13?hot:ice,0,0,0,r,.067,12).rotation.x=pi/2
 for(let i=0;i<12;i++)lump(bearing,pearl,2.09*Math.sin(tau*i/12),0,2.09*Math.cos(tau*i/12),.18,.38,.19)
 batch(bearing)
 const field=group(root)
 for(let i=0;i<108;i++)lump(field,i%3?ice:gold,Math.sin(i*4.58)*5.63,i*1.97%5-2.5,Math.cos(i*4.58)*4.4,.032,.082,.032)
 batch(field);field.position.z=-128
 for(const [i,z] of [-122,-134,-153.45].entries()){
   const rib=group(g,0,3.53,z)
   for(const d of sides){
     for(let a=0;a<2;a++){
       const p=group(rib,d*(a?4.25:3.75),0,0)
       plate(p,i===1?jade:violet,0,.54,0,.77,6,.9,.36).rotation.z=d*.17
       for(const j of [-1,0,1])for(const side of sides)disc(p,i===1?gold:ice,0,j*1.07,side*.57,.28,.13,6)
     }
     for(const side of sides)tube(rib,pearl,[[d*2.76,-2.46,side*.64],[d*2.85,.37,side*.64],[d*2.33,2.12,side*.64],[d*1.37,2.56,side*.64],[0,2.56,side*.64]],.14)
   }
 }
 for(let i=0;i<3;i++){
   const z=[-110,-127,-145][i]
   for(const r of [1.26,1.71,1.86])ring(g,i===1?ice:hot,0,1.026,z,r,.021,12).rotation.x=pi/2
   for(let k=0;k<6;k++){
     const rune=group(g,0,1.032,z);rune.rotation.y=k*tau/6
     box(rune,ink,0,0,1.46,.63,.017,.26)
     box(rune,i===2?gold:ice,.06,0,1.46,.4,.022,.054).rotation.y=.31
   }
 }
 // A pressure seal beyond the final hatch keeps the reverse and outward
 // views finished until the continuous transition onto the launch deck.
 for(const z of [-155,-157,-159]){
   ring(g,ice,0,3,z,2.96,.1,12)
   box(g,ink,0,.73,z,7,.5,2)
 }
 disc(g,ink,0,3,-160,3.6,.42);ring(g,gold,0,3,-159.6,1.95)
 for(const d of sides)box(g,ice,d*.57,3,-159.52,.23,1.69,.1).rotation.z=d*.82
 batch(g)
 return ({phase,clock:t,float})=>{
   const step=progress(t,phase)
   spin.forEach(o=>o.rotation.z=t*(.18+step(0)*1.69))
   bearing.rotation.set(float*.42*Math.sin(t),t*.45,float*.39*Math.cos(t))
   field.visible=float>.03;field.position.y=1.74+float*(2.64+.35*Math.sin(t))
   field.rotation.y=-.22*t
   planets.rotation.y=t*.28;planets.rotation.z=.17+.33*(1-step(4))
   planets.position.y=6.43-1.07*step(4)+.12*Math.sin(t)
   power.forEach((o,i)=>{o.visible=i<phase;o.material.opacity=.29+Math.sin(pi*step(i,1.6))*.58})
   return step
 }
}
