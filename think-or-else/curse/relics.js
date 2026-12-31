import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {lapis,clay,turq} from './treasury.js'
import {sides,tools} from './foundry.js'
// The six solves in each region drive different mechanical outputs. A selection
// preview affects only the moving member. Never advance it until Set succeeds.
export function relic(scene,shop,stage,j,x,y,z){
 const {au,ink,jade,relief,band,plate,stone,scarab}=shop,{wheel}=tools(shop)
 const base=group(scene,x,y,z),mount=group(base),gear=group(base,0,1.42,0)
 if(stage===3)base.rotation.y=Math.atan2(-x,-z-18)
 else if(Math.abs(x)>4)base.rotation.y=-Math.sign(x)*.68
 const move=[]
 const id=stage*6+j
 function beam(p,w,h){box(p,ink,0,0,0,w,h,.41);box(p,au,0,0,.15,w*.87,h*.88,.19)}
 function posts(h=2.4){
  for(const s of sides){
   box(mount,relief,s*1.08,h/2,0,.37,h,.62)
   box(mount,au,s*1.08,h,0,.48,.18,.78)
   shard(mount,jade,s*1.08,h+.19,0,.16,.32)
  }
 }
 if(id===0){
  box(mount,ink,0,.54,0,2.26,1.08,1.3)
  band(mount,0,.6,.67,2)
  const table=group(gear);table.rotation.x=-.88
  box(table,au,0,0,-.14,2.36,1.76,.21)
  for(let k=0;k<12;k++){
   const a=group(table,(k%4-1.5)*.55,(Math.floor(k/4)-1)*.54,.013)
   box(a,ink,0,0,0,.526,.526,.11)
   plate(a,k%2?jade:clay,[[-.21,-.21],[-.21,.21],[.21,.21]],0,0,.06)
   plate(a,k%2?lapis:au,[[-.21,-.21],[.21,-.21],[.21,.21]],0,0,.06)
   move.push((t,u)=>a.rotation.z=(1-u)*(k%3)*pi/2)
  }
 }else if(id===1||id===19){
  drum(mount,relief,0,.63,0,.82,1.26,.64,8)
  gear.rotation.x=id===1?-1.28:-.69
  drum(gear,ink,0,0,0,1.17,.22,1,32).rotation.x=pi/2
  hoop(gear,au,0,0,.14,1.09)
  for(let k=0;k<24;k++){
   const a=group(gear);a.rotation.z=k*pi/12
   box(a,k%3?jade:au,0,.84,.13,.096,k%3?.16:.41,.07)
  }
  if(id===1)plate(gear,au,[[0,0],[0,.88],[-.85,0]],0,0,.18,.06).rotation.y=pi/2
  else for(const s of sides)ball(gear,s>0?light:gem,s*.74,0,.27,.19)
  const needle=group(gear);shard(needle,light,0,.47,.26,.11,.56)
  move.push((t,u)=>needle.rotation.z=.3+u*4.2+t*u*.47)
 }else if(id===2||id===12||id===13||id===16){
  posts()
  box(mount,ink,0,.14,0,2.7,.28,1.45)
  if(id===2){
   for(const s of sides)box(mount,stone,s*.76,1,0,.41,1.76,.62).rotation.z=s*.13
   plate(gear,au,[[-.62,.64],[.62,.64],[.39,-.54],[-.39,-.54]],0,0,-.3,.62)
   shard(gear,jade,0,.02,.34,.25,.46)
   move.push((t,u)=>gear.position.y=2.45-.92*u)
  }else if(id===13){
   for(let k=-2;k<=2;k++){
    const a=group(gear,k*.39,0,0)
    box(a,k%2?jade:ink,0,0,0,.36,2.17,.2)
    shard(a,au,0,0,.14,.16,.6)
    move.push((t,u)=>a.rotation.y=1.38*u)
   }
  }else if(id===12){
   for(let k=-2;k<3;k++){
    box(gear,k%2?jade:ink,0,k*.4,0,1.94,.39,.34)
    box(gear,au,0,k*.4-.17,.19,1.94,.06,.04)
   }
   const crank=wheel(base,0,1.43,.54,.64)
   move.push((t,u)=>{gear.position.y=1.31+1.43*u;crank.rotation.z=u*tau})
  }else{
   for(const s of sides){
    const a=group(gear,s*.95,0,0)
    box(a,jade,-s*.46,0,0,.93,2.12,.2)
    for(let k=-1;k<=1;k++)box(a,au,-s*.46,k*.67,.12,.93,.13,.13)
    move.push((t,u)=>a.rotation.y=-s*u*1.45)
   }
  }
 }else if(id===3||id===14){
  posts(1.59)
  const axle=group(gear);axle.rotation.y=id===3?pi/2:0
  drum(axle,clay,0,0,0,.38,1.81,1,16).rotation.x=pi/2
  for(const s of sides){
   wheel(axle,0,0,s*.73,id===3?.69:1.19)
   for(let k=0;k<5;k++)hoop(axle,au,0,0,s*k*.14,.39,.14)
  }
  if(id===3){bar(axle,ink,[0,0,1],[0,1,1],.098);bar(axle,au,[0,1,1],[0,1,1.39],.112)}
  else for(let k=0;k<12;k++){const v=group(axle);v.rotation.z=k*pi/6;box(v,jade,0,1.27,0,.39,.15,1.66)}
  move.push((t,u)=>axle.rotation.z=-u*(tau+(id===14?t*1.35:0)))
 }else if(id===4||id===17||id===23){
  for(let k=0;k<4;k++)drum(mount,k%2?au:ink,0,.16+k*.28,0,1.14-k*.16,.29,1,6)
  const open=scarab(gear,0,0,0,.43)
  move.push((t,u)=>{open(t,u);gear.position.y=1.82+u*.33+.06*sin(t*3);gear.rotation.y=u*tau})
 }else if(id===5||id===15){
  box(mount,ink,0,.55,0,2,.98,1.24)
  band(mount,0,.58,.69,2)
  if(id===5){
   const fork=group(gear);fork.rotation.x=-.65
   beam(fork,.34,1.97)
   bar(fork,jade,[-.71,.89,0],[.71,.89,0],.16)
   for(const s of sides)ball(fork,au,s*.73,.89,0,.24)
   move.push((t,u)=>fork.rotation.x=-.68+1.95*u)
  }else{
   for(let k=0;k<3;k++){
    const a=group(gear,0,.48*k,0)
    box(a,au,0,0,0,2.34,.4,.71)
    box(a,jade,0,.15,0,2.36,.13,.41)
    move.push((t,u)=>a.rotation.y=(k-1)*(1-u)*1.33)
   }
  }
 }else{
  for(const s of sides)bar(mount,au,[s*1.04,0,0],[0,1.45,0],.12)
  if(id===18){
   for(let k=0;k<3;k++){
    const orbit=hoop(gear,k===1?jade:au,0,0,0,.69+.24*k,.056)
    ball(orbit,k===1?gem:light,0,1,0,.18)
    move.push((t,u)=>{orbit.rotation.y=k*1.1+u*t;orbit.rotation.x=.41*k+u*2})
   }
   ball(gear,light,0,0,0,.36)
  }else if(id===20){
   for(let i=0;i<14;i++){
    const a=group(gear);a.rotation.z=.54+4.96*i/13;ball(a,i%3?jade:au,0,.92,0,.23,.225,.21)
   }
   ball(gear,gem,0,0,0,.43);move.push((t,u)=>gear.rotation.z=.42+u*pi)
  }else if(id===21){
   posts(2.74)
   const coords=[[-.76,.34],[0,1.1],[.88,.1],[.33,-.59],[-.48,-.7]]
   coords.forEach(([x,y],k)=>{
    bar(gear,au,[x,y,0],[...coords[(k+2)%5],0],.046)
    const a=shard(gear,gem,x,y,0,.19,.31)
    move.push((t,u)=>a.rotation.y=t+k)
   })
   move.push((t,u)=>gear.rotation.z=1.62*(1-u))
  }else{
   ball(gear,light,0,0,0,.48)
   for(let k=0;k<12;k++){
    const a=group(gear);a.rotation.z=k*pi/6
    const ray=shard(a,k%2?au:jade,0,.71,0,.198,.42)
    move.push((t,u)=>{ray.position.y=.67+u*.41;ray.rotation.z=.66*(1-u)})
   }
   move.push((t,u)=>gear.rotation.z=.36*t*u)
  }
 }
 batch(mount)
 const marker=shard(base,gem,0,3.21,0,.19,.34)
 return {base,gear,progress:0,update(t,dt,i){
  if(i>j)this.progress=Math.min(1,this.progress+dt*.92)
  const q=this.progress
  for(const f of move)f(t,q*q*(3-2*q))
  marker.visible=i===j;marker.position.y=3.32+.12*sin(t*3);marker.rotation.y=2*t
 }}
}
