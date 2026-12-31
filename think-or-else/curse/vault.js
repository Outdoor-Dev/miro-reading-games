import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {tools,sides,sat} from './foundry.js'
import {lapis,turq,clay} from './treasury.js'
export function vault(scene,stat,shop,garden,block){
 const {au,ink,jade,relief,stone,plate,band,rand,mesh,own}=shop
 const {wheel,arch,tower,beacon}=tools(shop)
 const hall=group(stat,0,0,-18),orbits=[],wheels=[],planets=[]
 drum(hall,ink,0,-1.2,0,20,2.4,1,64)
 for(let i=0;i<48;i++){
  const a=group(hall);a.rotation.y=tau*i/48
  for(let k=0;k<4;k++){
   const r=k*4+3
   const g=shop.geometry('sector'+k,()=>new T.RingGeometry(r,r+3.94,5,1,pi/2-.064,.128))
   mesh(a,g,(i+k)%4?shop.ink:shop.jade,0,.018,0).rotation.x=-pi/2
  }
  shard(a,i%3?au:gem,0,.069,16.91,.131,.28).rotation.x=pi/2
  if(i%3===0){
   const x=sin(a.rotation.y)*17.61,d=18-cos(a.rotation.y)*17.61
   if(i!==0){
    shop.column(a,0,17.61,11+i%2*3);block(x,d,1.63)
    if(i%2)garden.bush(a,0,17.61,1.82)
   }
   const r=group(a,0,0,22)
   arch(r,0,-4,0,7.7,11)
   tower(r,0,-9,12,3,21+i%5*4)
   if(i%2){
    const w=wheel(scene,20.3*sin(a.rotation.y),10,-18+20.3*cos(a.rotation.y),3.9)
    w.rotation.y=a.rotation.y;wheels.push(w)
   }
   if(i<24){const rib=mesh(hall,shop.geometry('vaultRib',()=>new T.TorusGeometry(20,.16,7,48,pi)),au,0,11,0);rib.rotation.y=a.rotation.y}
   bar(a,au,[0,16,12],[0,27,0],.092)
  }
 }
 for(let j=0;j<7;j++){
  const r=2.8+j*2.65
  hoop(hall,j%2?au:jade,0,.077,0,r,.029/r).rotation.x=pi/2
  hoop(hall,j%2?jade:au,0,24-j*1.44,0,r,.23/r).rotation.x=pi/2
 }
 const stars=own(new T.BufferGeometry()),xyz=[]
 for(let j=0;j<1250;j++){
  const t=rand()*tau,r=22+rand()*31
  xyz.push(sin(t)*r,rand()*43-3,-18+cos(t)*r)
 }
 stars.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 scene.add(new T.Points(stars,own(new T.PointsMaterial({color:0xfff3b9,size:.17}))))
 for(let j=0;j<6;j++){
  const a=group(scene,0,6,-18),r=3.06+.37*j
  hoop(a,j%2?au:jade,0,0,0,r,.023)
  for(let k=0;k<18;k++){
   const b=group(a);b.rotation.z=k*tau/18
   box(b,k%3?jade:au,0,r,0,.08,k%3?.24:.5,.13)
  }
  ball(a,j%2?gem:light,0,r,0,.24);batch(a);orbits.push(a)
  const p=group(scene,0,13+j*.93,-18)
  ball(p,[au,0x8270da,jade][j%3],0,0,9+j,1+.24*(j%4));hoop(p,au,0,0,9+j,1.85+j*.103,.034).rotation.x=1.3
  planets.push(p)
 }
 const heart=group(scene,0,6,-18),spread=shop.scarab(heart,0,0,0,1.05)
 const shaft=own(new T.MeshBasicMaterial({color:0x24ddff,opacity:.15,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 drum(hall,shaft,0,13,0,1.6,26,.64,32)
 for(let i=0;i<4;i++)drum(hall,i%2?au:ink,0,.15+i*.22,0,2.35-i*.19,.22,1,12)
 for(const s of sides){
  const a=group(hall,s*12,0,-10)
  a.rotation.y=-s*.78
  garden.watcher(a,a,0,0,0)(1)
  block(s*12,28,3.74)
 }
 return {exit:18,allowed(x,d,q){const r=Math.hypot(x,d-18);return r<19.24&&r>(q[5]>.9?1.83:3.15)},
 update(t,q){
  const power=q.reduce((n,v)=>n+v,0)/6
  spread(t,.11+.89*power);heart.rotation.y=.39*sin(t*.67)+power*1.13;heart.position.y=6+.25*sin(t*2)+power
  wheels.forEach((w,j)=>w.rotation.z=t*.13*(j%2?1:-1))
  planets.forEach((p,j)=>p.rotation.y=j*2.44+t*(.047+q[j]*.12))
  orbits.forEach((a,j)=>{a.rotation.x=.28+j*.41+q[j]*(1.29-j*.41);a.rotation.y=(1-q[j])*(.8*j+t*.18);a.rotation.z=t*(j%2?.23:-.16);a.position.y=6+q[j]*(3.3+j*.48)})
  shaft.opacity=.08+power*.22
 }}
}
