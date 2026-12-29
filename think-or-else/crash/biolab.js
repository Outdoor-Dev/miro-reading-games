import * as T from './assets/three.js'
import {group,box,plate,cyl,tube,lump,glow,pi,tau,mat} from './model.js'
import {enamelBatch as batch,iris,ring,disc,sides,smooth,sequencer} from './scenery.js'

const grape='#7554ca',shell='#c9b6ff',ink='!#1a123e',lime='!#b1ff36',ice='!#35fffa',orange='!#ffac28'
export function biolab(root,pod,systems){
 const staticArt=group(root),arms=[],pets=[],valves=[],steps=sequencer()
 iris(staticArt,2.39,2.36,'LAB','#88ff55')
 const serum=new T.MeshBasicMaterial({color:'#8fff07',transparent:true,opacity:.38,depthWrite:false})
 // The perimeter is an aquarium with its own depth beyond the inner railing.
 for(const d of sides){
   for(let i=0;i<3;i++){
     const x=i*5-5
     const wall=group(staticArt,d*(i===1?17:15),0,-11);wall.rotation.y=-d*pi/2
     const vat=group(wall,x,4,0)
     cyl(vat,serum,0,0,0,1.94,4.98,1.94,28)
     for(const a of sides){
       cyl(vat,ink,0,a*2.56,0,2.22,.71)
       cyl(vat,i%2?ice:lime,0,a*2.24,0,2.12,.1)
       box(wall,shell,x+a*2.91,3.83,-.2,.17,5.48,.32).rotation.z=.093
     }
     const pet=group(root,d*(i===1?17:15),3.67,-11+d*x)
     const shellPet=group(pet),tone=['#fc78ba','#ffc346','#b481ff','#18eeac'][i]
     lump(shellPet,tone,0,0,0,1.13,.84,1)
     for(let k=0;k<6;k++){
       const a=k*tau/6
       tube(shellPet,tone,[[.46*Math.sin(a),-.16,.44*Math.cos(a)],[.72*Math.sin(a),-1.12,.72*Math.cos(a)],[1.21*Math.sin(a),-.72,1.16*Math.cos(a)]],.13,8)
     }
     for(const a of sides)lump(shellPet,orange,a*.71,.64,0,.25,.61,.2).rotation.z=-a*.52
     const eyes=group(pet,0,.06,.84)
     for(const a of sides){
       lump(eyes,'!#ffffff',a*.35,0,0,.36,.41,.19)
       lump(eyes,ink,a*.31,0,.16,.2,.28,.09)
       lump(eyes,ice,a*.32,.08,.24,.046,.1,.025)
     }
     batch(shellPet);batch(eyes)
     pets.push({pet,eyes})
     glow(root,'#82ff53',d*14,4,-11+d*x,6,.26)
   }
   for(const s of [4,13,20]){
     const bridge=group(staticArt,d*(s===13?12:9),6.9,-s)
     plate(bridge,grape,0,0,0,3.1,1.12,4.99,.28)
     box(bridge,lime,-d*1.5,0,0,.1,.16,4.28)
     const arm=group(root,d*(s===13?10.4:7.6),7.28,-s+1.59)
     cyl(arm,shell,0,-.84,0,.22,1.61)
     disc(arm,ink,0,-1.65,0,.4,.51)
     disc(arm,orange,0,-1.65,.29,.27)
     const fore=group(arm,0,-1.65,0)
     cyl(fore,grape,0,-.76,0,.14,1.44)
     cyl(fore,ice,0,-1.51,0,.29,.24,.18)
     for(const k of sides)box(fore,shell,k*.27,-1.85,0,.11,.61,.14).rotation.z=-k*.48
     arm.remove(fore);batch(arm);arm.add(batch(fore))
     arms.push({arm,fore,d})
   }
 }
 const paths=[]
 systems.slice(0,5).forEach(({g},i)=>{
   const d=Math.sign(g.position.x),z=g.position.z,c=[ice,'!#ffa4ff',orange,'!#ff77db',lime][i]
   const pts=[[g.position.x,3.1,z],[g.position.x,5,z],[d*4.3,6.4,z],[d*2.41,6.5,-11],[d*1.06,5.91,-11.6]]
   tube(staticArt,new T.MeshBasicMaterial({color:'#89e9fc',transparent:true,opacity:.26,depthWrite:false}),pts,.208,24)
   const pipe=tube(root,ink,pts,.091,24)
   const bubble=lump(root,c,0,0,0,.2,.2,.2)
   glow(bubble,c.slice(1),0,0,0,6,.85)
   paths.push({pipe,c,bubble})
   const cap=group(g)
   for(const k of sides){
     plate(cap,grape,k*1.29,1.12,.09,.29,2.14,1,.13)
     tube(cap,shell,[[1.33*k,1.71,0],[1.58*k,2.32,-.3],[1.53*k,3.66,-.46],[.51*k,4.21,-.52]],.106)
   }
   batch(cap)
 })
 const wheel=group(systems[1].g,0,.64,.83)
 ring(wheel,orange,0,0,0,.49,.071)
 for(let i=0;i<3;i++)box(wheel,orange,0,0,0,.076,.94,.09).rotation.z=pi*i/3
 batch(wheel)
 const shield=group(pod,0,3.83,0)
 for(let j=0;j<3;j++){
   ring(shield,'!#bc72ff',0,0,0,2.04,.037,12).rotation.set(pi/2,.52,j*pi/3,'ZXY')
 }
 batch(shield)
 for(const k of sides){
   const clamp=group(pod,k*1.55,3.84,0)
   cyl(clamp,grape,0,0,0,.19,5.3)
   for(const y of [-2,0,2])cyl(clamp,orange,0,y,0,.27,.41)
   valves.push(batch(clamp))
 }
 const heart=group(systems[4].g,0,3.23,.62)
 for(const d of sides)lump(heart,'!#ff4388',d*.14,0,0,.22,.34,.16).rotation.z=-d*.65
 batch(heart)
 const lane=group(root)
 for(let i=0;i<7;i++)for(const d of sides)box(lane,lime,d*.29,1.036,-15-i*1.24,.66,.04,.099).rotation.y=-d*.53
 batch(lane)
 batch(staticArt)
 return (state,s,v,travel)=>{
   const {phase,clock:t,free}=state,step=steps(t,phase)
   for(const [i,{pet,eyes}] of pets.entries()){
     const dz=-s-pet.position.z,dx=v-pet.position.x
     const close=Math.hypot(dx,dz)<4.45
     pet.rotation.y=Math.atan2(dx,dz);pet.rotation.z=.18*Math.sin(t*2+i)
     pet.position.y=3.78+.27*Math.sin(t*1.27+i)
     eyes.scale.y=close?1.37:1-.95*Math.max(0,Math.sin(2*t+i))**30
     eyes.position.z=close?1.27:.83
   }
   arms.forEach(({arm,fore,d},j)=>{
     arm.rotation.z=d*(.42+.32*Math.sin(t*1.2+j))
     fore.rotation.z=-d*(1.03+.48*Math.cos(t*1.2+j))
   })
   paths.forEach(({pipe,c,bubble},i)=>{
     const f=step(i,1.35)
     pipe.material=mat(i<phase?c:ink);bubble.visible=i<phase
     if(bubble.visible)pipe.path.getPoint(f<1?f:(t*.34+i*.21)%1,bubble.position)
   })
   wheel.rotation.z=step(1,1.2)*pi*1.55+(phase===1?travel*pi:0)
   shield.rotation.y=t*.74;shield.visible=phase<5;shield.scale.y=1-step(3)*.94
   shield.position.y=3.83-step(3)*2.28
   heart.visible=phase>=5;heart.scale.setScalar(step(4)*(.81+Math.pow(Math.max(0,Math.sin(t*6)),6)*.49))
   valves.forEach((o,i)=>{o.position.x=sides[i]*(1.55+.87*smooth(free*1.7));o.rotation.z=sides[i]*(smooth(free)*.58+(phase===5?travel*.39:0))})
   lane.visible=phase>=7;lane.position.z=-(t*1.63%1.24)
 }
}
