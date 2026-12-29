import * as T from './assets/three.js'
import {mesh,group,box,cyl,lump,glow,tube,pi,tau} from './model.js'
import {horizon} from './frontier.js'
import {ring,enamelBatch as batch} from './scenery.js'
import {wings} from './ship.js'
const rim='#6355be',ink='!#211445',ice='!#61ffff',gold='!#ffb132'
export function saucer(root){
 horizon(root,130,false,true)
 const animateEngineering=engineering(root)
 const shell=group(root),core=group(root,-3,3.7,-113)
 for(const [i,[s,x,r]] of wings.entries()){
   const g=group(shell,x,0,-s),c=[gold,ice,'!#fc71db'][i]
   cyl(g,ink,0,.42,0,r+.45,1.1,r-.4,48)
   for(let j=0;j<32;j++){
     const a=tau*j/32,w=group(g);w.rotation.y=a
     const z=s-r*Math.cos(a),v=x+r*Math.sin(a)
     const h=mesh(w,new T.RingGeometry(.12,r+.14,3,1,pi/2,tau/32-.011),j%2?'!#393378':'!#43397c',0,.996+.002*i,0)
     h.rotation.x=-pi/2
     if(z<[105,122,134][i]||z>[122,134,153][i]||Math.abs(v)<3.4)continue
     box(w,rim,0,1.33,r+.21,r*.205,.83,.51)
     box(w,c,0,1.72,r+.21,r*.203,.09,.56)
     if(!(j%3)){
       cyl(w,rim,0,4,r+.13,.19,6,.5,6)
       lump(w,c,0,6.92,r,.34,.43,.34)
     }
   }
   // Lifted glass shells, radial spars and luminous rings form the hull.
   const cap=mesh(g,new T.SphereGeometry(r+.4,32,14,0,tau,0,pi/2),new T.MeshBasicMaterial({color:'#a4d5ff',transparent:true,opacity:.085,depthWrite:false,side:T.DoubleSide}),0,1.5,0)
   cap.scale.y=i===1?1.46:1.05
   for(let k=0;k<4;k++){
     const arch=mesh(g,new T.TorusGeometry(r+.4,.17,5,30,pi),rim,0,1.5,0)
     arch.rotation.y=k*pi/4;arch.scale.y=cap.scale.y
   }
   for(const size of [.29,.61,.93])ring(g,c,0,1.018,size*.02,r*size,.038,48).rotation.x=pi/2
   for(const y of [7.6,8.2])ring(g,c,0,y,0,r*.77,.105,44).rotation.x=pi/2
   cyl(g,ink,0,1,0,1,.1,1,12)
 }
 for(const k of [-1,1]){
   cyl(shell,ink,-3,3.9+k*2.41,-113,1.84,.69,1.64,10)
   cyl(shell,gold,-3,3.9+k*2.1,-113,1.57,.12,1.57,12)
 }
 cyl(shell,rim,-3,1.34,-113,1.62,.7,1.93,10)
 for(let j=0;j<5;j++){
   const band=group(core);band.rotation.y=j*tau/5
   ring(band,ice,0,0,0,1.42,.042,12).rotation.z=.22
 }
 mesh(core,new T.OctahedronGeometry(.96),gold)
 batch(core);batch(shell)
 const aura=glow(root,'#ff7744',-3,3.7,-113,6,.38)
 return ({clock:t,phase,float})=>{
   core.rotation.y=t*(phase?1.44:.22);core.position.y=3.86+.2*Math.sin(t*3)
   aura.material.opacity=phase?.58+.11*Math.sin(t*3):.16
   animateEngineering(t,phase,float)
 }
}

// Service hardware lives beyond the rim. Keep the window centres and the
// approach to the control panels clear, even on the raised gravity deck.
function engineering(root){
 const frame=group(root),pumps=[],gyros=[]
 const alloy='#a7cdf9',plasma='!#fc78fc'
 for(const [x,z,h] of [[-11.5,-109,3.45],[-11.8,-116.75,4.3],[6.5,-116,2.75]]){
   const rack=group(frame,x,1,z)
   for(const y of [0,h]){
     cyl(rack,ink,0,y,0,.96,.55,.87,8)
     cyl(rack,gold,0,y+.19,0,.98,.1,.98,8)
   }
   for(let j=0;j<4;j++){
     const fin=group(rack);fin.rotation.y=j*pi/2+.58
     box(fin,alloy,0,h/2,.79,.17,h,.19)
     box(fin,ink,0,h/2,.89,.1,h*.74,.06)
   }
   cyl(rack,plasma,0,h/2,0,.19,h,.19,8)
   tube(rack,alloy,[[0,h,0],[0,h+.75,0],[0,h+.99,Math.sign(-113-z)],[0,h+.52,(-113-z)*.76]],.14)
   const rotor=group(root,x,1+h/2,z)
   for(let i=-1;i<2;i++)ring(rotor,i?ice:gold,0,i*.25,0,.58,.083,16).rotation.x=pi/2
   pumps.push([batch(rotor),h])
 }
 for(const [x,z,y] of [[-9,-124,4.8],[-10,-130,5.9],[10.1,-126,5],[9.7,-130.6,3.8]]){
   const g=group(root,x,y,z)
   cyl(frame,rim,x,1.33,z,.86,.63,1,8)
   cyl(frame,ice,x,1.67,z,.75,.08,.75,8)
   ring(g,alloy,0,0,0,.77,.084,20)
   ring(g,ice,0,0,0,.68,.066,20).rotation.y=pi/2
   mesh(g,new T.OctahedronGeometry(.46),plasma)
   for(const d of [-1,1])lump(g,gold,d*.77,0,0,.18,.18,.18)
   gyros.push([batch(g),y])
 }
 batch(frame)
 return (t,phase,lift)=>{
   pumps.forEach(([g,h],i)=>{
     g.position.y=1+h*.5+Math.sin(t*(phase?3:.65)+i*2)*(h*.5-.72)
   })
   gyros.forEach(([g,y],i)=>{
     g.position.y=2.56+lift*(y-2.56+.42*Math.sin(t+i*2))
     g.rotation.set(pi/2+lift*Math.cos(t+i),i+t*.45*lift,lift*Math.sin(t+i))
   })
 }
}
