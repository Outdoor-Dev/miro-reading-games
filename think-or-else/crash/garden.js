import * as T from './assets/three.js'
import {group,box,cyl,lump,mesh,glow,label,tau,pi} from './model.js'
import {horizon,grove} from './frontier.js'
import {ring,enamelBatch as batch,sides} from './scenery.js'
import {islands,center,radius} from './expedition.js'
const teal='!#53ffdd',jade='#119586',ink='!#153661',gold='!#ffbf54'
export function garden(root){
 horizon(root,center,true)
 const deck=group(root,0,0,-center),plants=[],streams=[],irises=[]
 cyl(deck,'!#204772',0,.54,0,radius+.4,.88,radius+1,56)
 for(let j=0;j<32;j++){
   const a=tau*j/32,petal=group(deck);petal.rotation.y=a
   const cap=mesh(petal,new T.RingGeometry(3.23,radius+.25,3,1,pi/2, tau/32-.006),j%2?'!#265978':'!#286381',0,.991,0)
   cap.rotation.x=-pi/2
   if(Math.abs(Math.sin(a))>.22){
     box(petal,ink,0,1.4,radius+.16,2.95,.79,.4)
     box(petal,teal,0,1.85,radius+.16,2.97,.08,.23)
     const x=Math.sin(a),z=Math.cos(a)
     plants.push([x*21,center-z*21,1.25+(j*7%9)*.17])
     if(j%3===0)plants.push([x*32,center-z*32,3.48])
   }
 }
 for(const r of [3.2,3.6,7.9,8.3,13.3]){
   ring(deck,r===7.9?gold:teal,0,1.012,0,r,.044,56).rotation.x=pi/2
 }
 for(const [s,v,r] of islands){
   const island=group(deck,v,0,center-s)
   cyl(island,ink,0,1.1,0,r,.26,r,16)
   cyl(island,jade,0,1.33,0,r*.91,.27,r,16)
   plants.push([v,s,.84])
   for(let i=0;i<7;i++)lump(island,i%2?'#52ea85':'#4a9787',Math.sin(i)*r*.72,1.42,Math.cos(i)*r*.72,.5,.36,.5)
 }
 for(const d of sides){
   for(let i=0;i<3;i++){
     const x=d*(3.86+2.5*i)
     const z=(i-1)*2.55
     const canal=group(deck,x,0,z)
     box(canal,ink,0,.998,0,.94,.025,7)
     const water=group(root,x,1.02,z-center)
     box(water,teal,0,0,0,.72,.02,6.93)
     for(let j=0;j<6;j++)box(water,'!#ccfff2',0,.027,-3+j,.55,.025,.14)
     batch(water);streams.push(water)
   }
   for(const s of [4,13,20]){
     const x=d*(s===13?13:10)
     cyl(deck,jade,x,4.3,center-s,.31,7,.61,8)
     box(deck,ink,x*.81,7.43,center-s,5.7,.72,.62)
     cyl(deck,teal,x,7.45,center-s,.84,.27)
   }
   // Half domes shade the nurseries and leave the central sky open.
   const shell=mesh(deck,new T.SphereGeometry(8,22,10,0,tau,0,1.19),new T.MeshBasicMaterial({color:'#78fbff',side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.12}),d*12,3,0)
   for(let i=0;i<3;i++){
     const arch=mesh(deck,new T.TorusGeometry(8,.09,5,26,pi),'#a2ffd9',d*12,3,0)
     arch.rotation.y=i*pi/3
   }
   box(deck,ink,d*1.65,.78,center-24,3.3,.42,5.5)
 }
 for(let j=0;j<6;j++){
   const a=tau*j/6
   const halo=group(root,0,6.58,-center);halo.rotation.y=a
   box(halo,ink,0,0,2.37,2.37,.34,.43)
   box(halo,teal,0,.1,2.59,2.1,.09,.12)
   irises.push(batch(halo))
 }
 batch(deck)
 const bloom=grove(root,plants),peek=sprout(root)
 return (state,s,v)=>{
   const t=state.clock
   bloom(s,v,t,state.phase);peek(s,v,t)
   streams.forEach((o,i)=>{o.visible=state.phase>i;o.position.z=center*-1+(i%3-1)*2.55+.34*Math.sin(t*3+i)})
   irises.forEach((o,i)=>{o.position.y=6.6+.22*Math.cos(i+t);o.rotation.y=tau*i/6+t*.29;o.visible=state.phase>i})
 }
}

// A curious seedling plays peekaboo from the nearest island. It ducks
// back into the bed when the observer steps away. No pickup or collision.
function sprout(root){
 const stalk=group(root,-2.82,1.35,-7),bud=group(stalk),eyes=group(stalk)
 lump(bud,'#239e85',0,.52,0,.19,.77,.19)
 lump(bud,'#d9ff54',0,1.14,0,.61,.56,.51)
 for(const d of sides){
   lump(bud,'#ff68af',d*.37,1.64,0,.17,.45,.12).rotation.z=-d*.58
   lump(bud,'#55c59f',d*.32,.61,0,.17,.49,.14).rotation.z=-d*1.08
   lump(eyes,ink,d*.24,0,.45,.15,.23,.09)
   lump(eyes,'!#ffffff',d*.24-.04,.08,.54,.05,.07,.04)
 }
 lump(bud,ink,0,.93,.46,.085,.085,.035)
 batch(bud);batch(eyes);eyes.position.y=1.19
 return (s,v,t)=>{
   const a=-s+7,b=v+2.82
   const near=Math.min(1,Math.max(0,(6.5-Math.hypot(a,b))/3.2))
   stalk.scale.y=.11+near*near*(3-2*near)*(.92+.07*Math.sin(4*t))
   stalk.rotation.y=Math.atan2(b,a)
   stalk.rotation.z=.17*Math.sin(2*t)
   eyes.scale.y=1-.93*Math.max(0,Math.sin(t*2.3))**30
 }
}
