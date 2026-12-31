import {silver} from './silver.js'
import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,pyramid,panorama,batch,gem,light} from './art.js'
import {workshop,lapis,obsidian,turq,clay} from './treasury.js'
import {gardens} from './garden.js'
import {pools} from './basin.js'
import {star,pickups} from './pickup.js'
import {daylight} from './sunInk.js'
const both=[-1,1]
export function temple(scene,route,renderer,mobile,fx){
 const shop=workshop(),garden=gardens(shop)
 const {au,ink,jade,lathe,plate,tile,stone,relief,column,band,scarab,rand,own,pigment}=shop
 const stat=group(scene),atmo=panorama(scene,stat,1,49),solids=[]
 const block=(x,d,w,l=w)=>solids.push([x,d,w+.43,l+.43])
 const basin=pools(scene,stat,shop,garden,fx)
 const exit=45,eyes=[]
 box(stat,0xe69848,0,-4.42,-19,200,1.6,200)
 function pave(x,d,w,l){
  const nx=Math.max(1,Math.round(w/2)),nz=Math.round(l/2)
  box(stat,0x167c85,x,-1.76,-d,w,3.4,l)
  for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)
   box(stat,tile,x-w/2+w*(a+.5)/nx,-.062,-d+l/2-l*(b+.5)/nz,w/nx,.124,l/nz)
 }
 pave(0,-1.25,32,5.5);pave(0,9,4,15);pave(0,25,4,13);pave(0,17.5,18,2);pave(0,34,32,5)
 pave(0,46,32,9)
 for(const s of both){
  pave(s*12.5,16.5,7,30);pave(s*9.5,39,13,5)
  for(const d of [1,7,13,19,25,31,37,43]){
   const x=s*14
   column(stat,x,-d,10);block(x,d,1.3)
   if(d!==43){
    const a=group(stat,x,0,-d-3);a.rotation.y=-s*pi/2
    box(a,stone,0,10.9,0,6,1.84,2.8)
    box(a,relief,0,11.16,1.43,5.84,.87,.08)
    band(a,0,10.33,1.47,6)
    box(a,clay,0,11.9,0,6,.27,3.3)
    for(let j=0;j<3;j++)garden.bush(stat,s*(14+rand()),0,-d-1-j*1.45,1.27)
   }
  }
  for(const d of [3,12,22,33,40]){
   garden.palm(stat,s*12.9,0,-d,6.5+rand()*3.4);block(s*12.9,d,1.04)
  }
  for(const d of [1.12,16.99,32.1]){
   for(const x of [3.2,5.3,7.4])garden.bush(stat,x*s,0,-d,x===5.3?1.24:.74)
   if(d===1.12||d>30){garden.palm(stat,s*7.6,0,-d,6.7);block(s*7.6,d,1.04)}
  }
  for(const d of [17.5,33.95]){
   const x=s*5.95
   eyes.push(garden.watcher(stat,scene,x,-d,-s*.27))
   block(x,d,2.76,2.98)
  }
  // Sloping twin pylons framing the sun engine.
  const b=group(stat,s*10,0,-45)
  for(let j=0;j<8;j++){
   const w=14-j*.33
   box(b,stone,0,1+j*2,0,w,1.977,6-j*.14)
   for(const side of both)box(b,relief,side*(w/2-.82),1+j*2,3.05-j*.07,1.48,1.96,.13)
  }
  for(let j=0;j<4;j++){
   box(b,[lapis,clay,stone,au][j],0,15.92+j*.39,0,12+j*.48,.4,5.4+j*.32)
  }
  band(b,0,14.5,2.6,11)
  column(stat,s*10.2,-40.3,13);block(s*10.2,40.3,1.36)
  for(const k of [-1,1]){
   const a=group(stat,s*11.5,0,-(k===1?6:28))
   a.rotation.y=-s*.79
   drum(a,ink,0,1.1,0,.55,2.25,.64,4)
   drum(a,au,0,2.35,0,.6,.42,1.31,4)
   for(let j=0;j<5;j++)shard(a,j%2?light:'!#ff8621',.24*sin(j*3),2.65+.13*j,.23*cos(j),.19,.63).rotation.z=.26*cos(j)
   block(s*11.5,k===1?6:28,.6)
  }
 }
 // Back arch and returning prospect.
 for(const s of both){column(stat,s*4.6,3.92,11);block(s*4.6,-3.92,1.34)}
 box(stat,stone,0,11.65,4,14,1.4,3)
 band(stat,0,11.4,2.42,14).rotation.y=pi
 pyramid(stat,0,-4,29,17)
 box(stat,ink,0,7.69,-44,11,3.8,3.3);band(stat,0,6.1,-42.23,11)
 box(stat,lapis,0,2.92,-49,9,6,1)
 for(let j=0;j<5;j++)box(stat,j%2?au:stone,0,9.29+j*.28,-44,12+j*.66,.31,4+j*.37)
 const doors=both.map(s=>{
  const a=group(scene,s*1.56,0,-43.6)
  box(a,ink,0,3,0,3.12,6,1)
  box(a,relief,0,3,.53,2.46,5.48,.09)
  for(const j of both)box(a,au,j*1.39,3,.59,.19,6,.25)
  batch(a);return a
 })
 const stairs=Array.from({length:10},(_,j)=>{
  const a=group(scene,0,-4,-36.75-j*.5)
  box(a,ink,0,-.39,0,5,.78,.5);box(a,au,0,-.04,.22,5,.065,.09)
  return a
 })
 const spread=scarab(scene,0,9.32,-41.5,1.84)
 const stars=[{mesh:star(scene,-5.5,-1.96,-11.45),key:'base1'},{mesh:star(scene,11,1.32,-36.75),key:'lab'}]
 batch(stat)
 const shade=daylight(scene,renderer,mobile)
 shop.capture(scene,renderer);basin.init()
 const glass=silver(scene,renderer,shop,mobile),mirror=glass.distant
 const sunstone=pigment(0x51fffa,.44,.13)
 sunstone.envMap=au.envMap;sunstone.envMapIntensity=1.72
 const lamp=new T.PointLight(0x52fcff,0,4);scene.add(lamp)
 const heights=[1.72,1.9,1.56,2,1.83,1.65]
 const seals=route.map(([x,d],j)=>{
  const base=group(scene,x,0,-d),gear=group(base,0,heights[j],0),frame=group(base)
  block(x,d,[.94,1.31,1.06,.96,1.28,1.61][j])
  let animate
  if(j===0){
   for(let k=0;k<4;k++)drum(frame,[ink,au,lapis,jade][k],0,.11+k*.21,0,1.04-k*.083,.224,1,3).rotation.y=pi
   for(let k=0;k<3;k++){
    const a=group(frame);a.rotation.y=tau*k/3+pi
    drum(a,au,0,.96,.72,.125,.92,.54,8);shard(a,gem,0,1.5,.72,.09,.19)
   }
   drum(gear,sunstone,0,0,0,.81,1.53,.015,3)
   drum(gear,jade,0,-.06,0,.82,.63,.014,3).rotation.z=pi
   for(let k=0;k<3;k++)bar(gear,au,[.81*sin(tau*k/3),-.76,.81*cos(tau*k/3)],[0,.79,0],.048)
   hoop(gear,au,0,-.81,0,.83,.056).rotation.x=pi/2
   animate=(t,u)=>{gear.rotation.y=t*.32+pi*u;gear.position.y=1.72+.13*u+.052*sin(t*3)}
  }
  if(j===1||j===4){
   base.rotation.y=j===1?-1.14:1.14
   for(const s of both){
    const a=group(frame,s*1.15,0,0)
    lathe(a,ink,[[.36,0],[.34,.22],[.15,.49],[.13,1.92],[0,2.06]])
    for(const y of [.26,1.4,1.68])drum(a,au,0,y,0,.224,.146)
    ball(a,au,0,heights[j],0,.25);shard(a,jade,0,heights[j],.21,.12,.17)
   }
   box(frame,ink,0,.12,0,2.81,.24,.95);box(frame,au,0,.23,0,2.85,.065,1.01)
   const faces=[]
   if(j===1){
    const pts=[[-1,0],[-.67,-.86],[0,-1.21],[.67,-.86],[1,0],[.67,.86],[0,1.21],[-.67,.86]]
    plate(gear,au,pts,0,0,-.12,.24)
    for(const s of both){
     const m=plate(gear,mirror,pts,0,0,s*.151,.016);m.scale.set(.86,.86,1);m.rotation.y=s<0?pi:0
     for(const [x,y] of pts)shard(gear,jade,x*.926,y*.926,.142*s,.078,.08)
    }
   }else{
    for(let n=-2;n<=2;n++){
     const a=group(gear,.411*n,0,0);faces.push(a)
     const h=1.26-.11*n*n
     box(a,au,0,0,0,.409,2*h,.16)
     box(a,mirror,0,0,0,.336,2*h-.15,.19)
     shard(a,jade,0,h,0,.13,.19)
    }
   }
   animate=(t,u)=>{gear.rotation.x=-.035+.19*u+.027*sin(t);faces.forEach((a,n)=>a.rotation.y=(n-2)*(.49-.44*u))}
  }
  if(j===2){
   lathe(frame,jade,[[.98,0],[.98,.21],[.56,.37],[.28,.87],[.54,1.05],[0,1.08]])
   const petals=[]
   for(let k=0;k<12;k++){
    const a=group(frame,0,.74,0);a.rotation.y=k*tau/12
    const b=group(a,0,0,.19);petals.push(b)
    ball(b,k%2?au:jade,0,.54,0,.16,.67,.16)
    shard(b,k%2?lapis:au,0,.96,.04,.154,.49)
   }
   ball(gear,sunstone,0,0,0,.56)
   hoop(gear,au,0,0,0,.59,.067)
   animate=(t,u)=>{gear.rotation.y=t;gear.position.y=1.56+.44*u;petals.forEach((a,n)=>a.rotation.x=.31+.89*u+.18*(n%2))}
  }
  if(j===3){
   for(let k=0;k<4;k++){
    const a=group(gear,0,k*.77-1.54,0)
    const w=1.49-.16*k
    box(a,ink,0,0,0,w,.77,w)
    box(a,au,0,-.32,0,w+.061,.099,w+.061)
    for(let n=0;n<4;n++){
     const b=group(a);b.rotation.y=n*pi/2
     shard(b,jade,0,.04,w/2,.18,.27)
     for(const s of both)box(b,au,s*w*.36,.04,w/2,.083,.58,.05)
    }
    batch(a)
   }
   drum(frame,ink,0,.14,0,1.4,.28,1,4).rotation.y=pi/4
   drum(frame,au,0,3.68,0,.75,1.01,.001,4).rotation.y=pi/4
   animate=(t,u)=>{gear.children.forEach((a,n)=>a.rotation.y=(n%2?1:-1)*(1-u)*(.47+.05*sin(t+n)+n*pi/2))}
  }
  if(j===5){
   box(frame,ink,0,.27,0,2.2,.54,1.47)
   band(frame,0,.4,.78,2)
   drum(frame,au,0,.84,0,.58,.64,.64,6)
   const open=scarab(gear,0,0,0,.46)
   animate=(t,u)=>{open(t,u);gear.position.y=1.74+.24*u}
  }
  if(j!==2)batch(frame)
  return {base,gear,progress:0,animate}
 })
 const target=i=>i>=6?new T.Vector3(0,1.68,-exit):new T.Vector3(route[i][0],heights[i],-route[i][1])
 const beams=seals.map((a,j)=>{
  const start=target(j),end=j===5?new T.Vector3(0,9,-41.45):target(j+1)
  const ray=group(scene,...start.toArray()),v=end.clone().sub(start)
  ray.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize())
  const core=own(new T.MeshBasicMaterial({color:0xfff69e,transparent:true,depthWrite:false}))
  drum(ray,core,0,v.length()/2,0,.016,v.length())
  const glow=own(new T.MeshBasicMaterial({color:0xffb32e,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.27}))
  drum(ray,glow,0,v.length()/2,0,.093,v.length())
  const path=new T.Line3(start,end),point=new T.Vector3()
  return (u,cam)=>{
   const fade=Math.min(1,path.closestPointToPoint(cam.position,true,point).distanceTo(cam.position)*1.8)
   ray.visible=u>.01;ray.scale.y=u;core.opacity=.83*fade;glow.opacity=.21*fade
  }
 })

 function allowed(x,z,i){
  const d=-z
  if(Math.abs(x)>13.3||d< -2.8||d>46||d>41.57&&(Math.abs(x)>2.4||seals[5].progress<.89))return false
  if(solids.some(([a,b,w,l])=>Math.abs(x-a)<w&&Math.abs(d-b)<l))return false
  return basin.allowed(x,d)
 }
 function update(t,dt,cam,i,collect,working){
  atmo(t,cam);lamp.intensity=i<6?5+1.6*cos(t*4):0
  seals.forEach((a,j)=>{
   if(i>j)a.progress=Math.min(1,a.progress+dt*.78)
   const u=a.progress**2*(3-2*a.progress)
   a.animate(t,u)
   if(j===i)lamp.position.copy(a.base.position).y=2.7
   beams[j](u,cam)
  })
  eyes.forEach((f,j)=>f(seals[j<2?1:4].progress))
  const q=seals[5].progress
  spread(t,q)
  stairs.forEach((a,k)=>a.position.y=-4*(1-Math.min(1,Math.max(0,q*1.72-.072*k)))**2)
  doors.forEach((a,j)=>a.position.x=both[j]*(1.56+3.3*q*q))
  pickups(stars,t,cam,collect,working)
  glass.update(cam,seals,t)
 }
 return {allowed,floor:()=>0,seals,exit,target,update,jump:basin.jump,dive:basin.dive,get wet(){return basin.wet},
 move(pos,dt,t){
  const step=stairs[Math.floor((-pos.z-36.5)*2)]
  basin.move(pos,dt,t,step&&Math.abs(pos.x)<2.5?step.position.y:-4)
 },
 dispose(){shade();shop.dispose()}}
}
