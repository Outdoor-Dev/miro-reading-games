import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {tools,sides,sat} from './foundry.js'
import {pools} from './basin.js'
import {lapis,turq,clay} from './treasury.js'
export function city(scene,stat,shop,garden,block,fx){
 const {au,jade,ink,stone,tile,relief,band,rand}=shop
 const {tower,cavern,falls,arch,paving,wheel,beacon}=tools(shop)
 const flow=[],turn=[],fish=[],lilies=[],bridges=[]
 cavern(stat,57)
 scene.fog.density=.012
 const water=pools(scene,stat,shop,garden,fx,[[0,22,74,78]])
 // A chain of islands on a flooded canyon floor. Entry stairs descend from a high overlook.
 const islands=[[0,0,8,14],[-8,13,10,8],[-8,23,10,8],[6.5,23,13,9],[9,34,9,8],[0,42,10,10]]
 const rect=(x,d,[a,b,w,l])=>Math.max(Math.abs(x-a)-w/2,Math.abs(d-b)-l/2)
 function quay(a,b,w,l){
  paving(stat,a,0,-b,w,l)
  box(stat,0x126777,a,-1.75,-b,w,3,l)
  for(let k=1;k<=6;k++){
   for(const s of sides){
    const m=.32*k
    box(stat,k%2?0x1a7272:0x226394,a+s*(w/2+m-.16),-.48*k-.17,-b,.32,.34,l+2*m)
    box(stat,k%2?0x1a7272:0x226394,a,-.48*k-.17,-b+s*(l/2+m-.16),w+2*m-.64,.34,.32)
   }
  }
  for(const s of sides){
   box(stat,au,a+s*(w/2-.19),.011,-b,.096,.046,l)
   box(stat,au,a,.011,-b+s*(l/2-.19),w,.046,.096)
   for(const v of sides){
    const x=a+s*(w/2-.83),d=b+v*(l/2-.83)
    garden.bush(stat,x,0,-d,.74)
   }
  }
 }
 islands.forEach(r=>quay(...r))
 for(let k=0;k<13;k++){
  const h=3.6-k*.3
  box(stat,tile,0,h/2-.045,3.8-k*.67,7.25,h+.09,.674)
  box(stat,au,0,h,.288+3.8-k*.67,7.24,.06,.07)
 }
 for(const s of sides){
  shop.column(stat,s*3.34,1,8);block(s*3.34,-1,1.63)
  bar(stat,au,[s*3.35,4.52,4],[s*3.35,.93,-4],.11)
 }
 // The water below the two lift bridges stays open from either shore.
 const links=[[-3.86,7.94,5.27,3.96,0],[-8,18,4,2.04,1],[-1.5,23,3.03,4,2],[9,28.75,4,2.57,3],[5.05,37,3.4,3.05,4]]
 for(const [x,d,w,h,j] of links){
  const b=group(scene,x,0,-d)
  for(let k=0;k<6;k++){
   box(b,k%2?ink:lapis,0,-.16,h*((k+.5)/6-.5),w,.32,h/6-.016)
   for(const s of sides)shard(b,gem,s*w*.43,.03,h*((k+.5)/6-.5),.13,.05)
  }
  for(const s of sides)box(b,au,w*s*.47,0,0,.13,.11,h)
  batch(b);bridges.push(b)
 }
 for(const s of sides){
  for(let i=0;i<10;i++){
   const x=s*(20+rand()*9),d=i*6-6
   tower(stat,x,-4,-d,2.1+rand()*2.72,10+rand()*16)
   if(i%2)arch(stat,x-4*s,8,-d,6,3).rotation.y=pi/2
   garden.palm(stat,x-5*s,-1,-d,7+rand()*6)
   garden.bush(stat,x-6*s,0,-d,2.64)
  }
  for(let i=0;i<6;i++)tower(stat,s*(4+i*5),-4,-(55+rand()*4),3.06,14+rand()*21)
 }
 for(const [x,d,h,w] of [[-19,26,18,6],[14,17,12,7],[19,42,19,8],[-12,47,12,7],[-17,9,9,5],[0,53,21,15]]){
  const a=group(stat,x,0,-d)
  block(x,d+1,h*.22+1.38)
  for(let k=0;k<5;k++)drum(a,k%2?0x37275c:0x5a3c88,0,h*(k+.5)/5,-1,h*.22+1,h/5+.3,.95,9)
  box(a,relief,0,h,-.25,w+2.5,1.74,6)
  band(a,0,h,2.81,w+2.5)
  flow.push(falls(scene,x,-.2,-d+3,w,h+1))
  for(const s of sides)garden.bush(a,s*w*.55,h+.84,1,1.97)
 }
 // Cliffside viaduct and buried sunken streets.
 for(let i=0;i<5;i++)arch(stat,-16+i*8,5,-40,6.93,3.85)
 box(stat,ink,0,13.11,-40,40,.67,2.22);band(stat,0,13.13,-38.83,40)
 for(let j=-2;j<=2;j++){
  const p=group(stat,j*7,0,-40)
  for(const s of sides){bar(p,0x493159,[s*2,5,0],[s*2,-3,0],.59);block(j*7+s*2,40,1.02)}
  garden.bush(p,0,13.43,0,1.4)
 }
 for(const [x,d] of [[-12,11],[-4,25],[12,26],[6,36],[-4,43],[3,19]]){
  garden.palm(stat,x,0,-d,6+rand()*3);block(x,d,1.14)
  garden.bush(stat,x,0,-d,1.45)
 }
 for(let i=0;i<18;i++){
  const x=rand()*24-12,d=rand()*37+4
  if(islands.some(r=>rect(x,d,r)<.44))continue
  for(let j=0;j<5;j++){
   const z=-d+.44*cos(j*2)
   drum(stat,0x0c9671,x+.42*sin(j*2),-.186,z,.29,.058)
  }
  garden.lotus(stat,x,-.16,-d,.81)
 }
 for(const [x,d] of [[5,12],[.5,13],[-8,32],[-5,33],[12,8]]){
  const a=group(stat,x,-3.17,-d)
  drum(a,relief,0,1,0,.58,2.05,.89,12);drum(a,au,0,2.06,0,.72,.21);block(x,d,1.06)
  for(let j=0;j<6;j++)shard(a,j%2?gem:turq,.93*sin(j), .24,.93*cos(j),.19,.56)
 }
 for(let j=0;j<17;j++){
  const a=group(scene);ball(a,j%2?0xff864b:gem,0,0,0,.37,.144,.11);shard(a,au,-.37,0,0,.13,.209);ball(a,ink,.21,.052,.09,.04)
  fish.push(a)
 }
 for(const [x,d] of [[-12,21],[3,25],[12,31]]){
  const g=wheel(scene,x,2,-d,1.94);turn.push(g);block(x,d,2.17,.88)
 }
 arch(stat,0,0,-46,7,5);band(stat,0,10.07,-45.23,9)
 for(const s of sides)block(s*4,46,1.2)
 const doors=sides.map(s=>box(scene,relief,0,3.5,-46,3.51,7,1))
 const crest=shop.scarab(scene,0,7,-45,1.1)

 const floor=(x,d)=>{
  let y=-.46*Math.min(7,Math.max(0,Math.ceil(Math.min(...islands.map(r=>rect(x,d,r)))/.32)))
  if(Math.abs(x)<3.62&&d<4.57)y=Math.max(y,.3*(12-Math.max(0,Math.round((d+3.8)/.67))))
  links.forEach((r,i)=>{if(rect(x,d,r)<=0)y=Math.max(y,bridges[i].position.y)})
  return y
 }
 return {exit:46,floor,jump:water.jump,dive:water.dive,get wet(){return water.wet},init:water.init,
 move(p,dt,t){water.move(p,dt,t,floor(p.x,-p.z))},
 allowed(x,d,u){
  if(d>44.55&&(Math.abs(x)>2.85||u[5]<.94))return false
  if(d>40&&Math.abs(x)>4.77||d<5.3&&Math.abs(x)>3.51)return false
  if(d<38&&Math.abs(x)>13.51||d>=38&&Math.abs(x)>5)return false
  if(d>42&&x< -3.57)return false
  return !(d>25&&x< -12.4||d>13&&d<21&&x>9.2||d>29&&x< -8.5)
 },
 update(t,u){
  flow.forEach((f,j)=>f(t,j<2?1:u[j-2]))
  turn.forEach((g,j)=>g.rotation.z=t*u[j+1]*.59)
  bridges.forEach((b,i)=>b.position.y=-3.39*(1-u[i])**2)
  fish.forEach((a,j)=>{const v=.81*t+j*.53;a.position.set(4+3.31*sin(v),-1.18+.41*sin(v*3),-10+.88*cos(v)+sin(42*j));a.rotation.y=pi/2-v;a.rotation.z=.14*sin(v*9)})
  crest(t,u[5]);doors.forEach((o,j)=>o.position.x=sides[j]*(1.76+u[5]*3.71))
 }}
}
