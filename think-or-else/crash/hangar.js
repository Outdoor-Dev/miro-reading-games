import {box,cyl,group,plate,label,glow,tube,pi,tau,mat} from './model.js'
import {enamelBatch as batch,iris,disc,ring,sides,sequencer} from './scenery.js'
const ink='!#091532',alloy='#3762a2',snow='#9fdaf8',amber='#f68122',blue='!#44eaff',sun='!#ffdc56'
export function hangar(root,rigs){
 const shell=group(root),tracks=[],drive=sequencer()
 iris(shell,-41.35,2.3,'51','#ffc842')
 for(const [i,[s,L,tone,number]] of [[46.5,10,alloy,'01'],[56.5,8,'#1996ac','02'],[66.5,10,amber,'03'],[77,9,'#7844bd','04']].entries()){
   const g=group(shell,0,0,-s),band=i===2?sun:blue
   // Open observation galleries at different depths. Beyond glass, an
   // induction hall, a dish array, a missile magazine and a dispatch line.
   for(const d of [i<2?1:-1]){
     const a=group(g,d*[8.5,4.5,5.5,9.5][i],0,0);a.rotation.y=-d*pi/2
     const bay=group(a,0,0,-4)
     box(bay,tone,0,3,0,L+2,7,.2)
     for(const h of [1,5.9])box(a,ink,0,h,-1.9,L+1,.55,4.6)
     for(const h of [1.48,2.06,5.23]){
       box(a,ink,0,h,0,L,.16,.22)
       box(a,h===2.06?band:tone,0,h+.06,.12,L,.065,.032)
     }
     for(const side of sides){
       box(a,ink,side*L/2,3.34,-1.8,.35,5.5,4.68)
       plate(a,tone,side*(L*.5-.45),2.94,0,.84,4.72,.49,.34)
       box(a,snow,side*(L*.5-.52),3.32,.26,.21,3.12,.08).rotation.z=-side*.085
     }
     for(let j=-2;j<=2;j++){
       const x=j*L*.166
       box(a,ink,x,3.25,-.11,.078,4.24,.18)
       box(bay,j%2?blue:sun,x,4.78,.16,L*.127,.52,.05)
       if(!i||i===2){
         cyl(bay,ink,x,3.14,1.46,.58,4.6,.62,10)
         cyl(bay,i===2?amber:snow,x,3.16,1.46,.55,2.41,.55,10)
         cyl(bay,i===2?amber:alloy,x,4.88,1.46,.05,1.16,.58,10)
         for(let n=0;n<4;n++)cyl(bay,band,x,2.63+n*.3,1.46,.603,.1,.603,10)
       }else if(i===3)for(let h=0;h<3;h++){
         plate(bay,(h+j)%2?amber:alloy,x,1.9+h*1.21,1,1.32,1.1,1.2,.11)
         box(bay,sun,x,2.17+h*1.21,1.65,.62,.1,.07)
       }
     }
     if(i===1){
       const wheel=group(root,d*6.41,3.51,-s)
       wheel.rotation.y=-d*pi/2
       disc(wheel,ink,0,0,0,2.06)
       for(let j=0;j<12;j++){
         const blade=group(wheel);blade.rotation.z=tau*j/12
         plate(blade,snow,.09,1.14,.14,.37,1.43,.12,.17).rotation.z=-.31
       }
       ring(wheel,band,0,0,.27,1.95);disc(wheel,amber,0,0,.3,.48)
       tracks.push(batch(wheel))
     }
   }
 }
 const pulses=[]
 rigs.forEach(({g},i)=>{
   const back=group(g)
   for(const d of sides){
     plate(back,i===2?amber:alloy,d*1.48,1.5,0,.34,2.64,.87,.14)
     for(const y of [.64,2.36])disc(back,snow,d*1.51,y,.51,.13,.16,8)
     tube(back,ink,[[d*1.04,2.36,0],[d*1.41,3.27,0],[d*1.2,3.84,-.78],[d*.8,4.42,-1]],.13,10)
   }
   batch(back)
   const lead=group(root),x=g.position.x,z=g.position.z,y=g.position.y+.04
   const u=x-Math.sign(x)*2.3
   const line=tube(lead,'!#177db9',[[x,y,z],[u,y,z],[u,y,z-1],[[ -4,0,5,0][i],y,z-1]],.044)
   const spark=glow(lead,'#fff464',0,0,0,1.33,.9)
   pulses.push({line,spark})
 })
 // Folding scanner, retracting vault dogs and thermal badge rollers.
 const dish=group(rigs[1].g,0,2.88,0)
 cyl(dish,alloy,0,.18,0,.86,.35,.25,16)
 cyl(dish,'!#72ff96',0,.38,0,.84,.05)
 cyl(dish,ink,0,.58,0,.05,.58);disc(dish,sun,0,.88,0,.11)
 batch(dish)
 const dogs=sides.map(d=>{
   const dog=group(rigs[2].g,d,1.43,.81)
   for(let j=-1;j<2;j++)plate(dog,amber,0,j*.36,0,.53,.29,.21)
   return batch(dog)
 })
 batch(shell)
 return (f,checks)=>{
   const step=drive(f.time,checks)
   for(const wheel of tracks)if(f.armed)wheel.rotation.z=f.time*1.5
   dish.rotation.x=.41+step(1,.79)*.93;dish.rotation.y=f.armed?Math.sin(f.time)*.89:0
   dogs.forEach((o,i)=>o.position.x=sides[i]*(.68+step(2,.6)*.69))
   rigs[0].moving.position.y=1.4+(1-step(0,.5))*.39*Math.sin(f.time*4)
   rigs[1].moving.visible=f.armed
   rigs[2].moving.scale.y=.21+step(3,.86)*.71
   rigs[3].moving.position.y=.24-step(4,.6)*.44+step(5,.5)*.44
   pulses.forEach(({line,spark},i)=>{
     const n=[0,1,3,5][i],v=step(n,1.34)
     line.material=mat(checks>n?blue:'!#177db9')
     spark.visible=v>0&&v<1
     if(spark.visible)line.path.getPoint(v,spark.position)
   })
 }
}
