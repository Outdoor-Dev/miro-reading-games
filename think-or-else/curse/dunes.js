import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,winged,batch,gem,light} from './art.js'
import {lapis,turq,clay} from './treasury.js'
import {tools,sides,sat} from './foundry.js'
// One landmark for the desert, the two cinematics and the view back from the ridge.
export function horizon(stat,scene,shop,d=43,rising=false){
 const {stone,relief,au,jade,ink,band,scarab}=shop
 const pyramid=group(rising?scene:stat,0,0,-d-23)
 for(let k=0;k<32;k++){
  const r=(32-k)*.91
  drum(pyramid,k%4?stone:0xce8042,0,k+.33,0,r*1.414,1.04,1-.62/r,4).rotation.y=pi/4
  if(k%5===0)drum(pyramid,au,0,k+.89,0,(r-.57)*1.414,.1,1,4).rotation.y=pi/4
 }
 drum(pyramid,au,0,31,0,4.08,4,.002,4).rotation.y=pi/4
 // Cut an open passage by moving the pyramid face behind the portico.
 pyramid.position.z-=10;pyramid.scale.y=1.68
 const gate=group(stat,0,0,-d)
 box(gate,ink,0,6,-3,22,15,1)
 for(const s of sides){
  for(let j=0;j<10;j++){
   box(gate,stone,s*(9.7-j*.17),.72+1.44*j,-1,12.61-j*.34,1.429,5.7-j*.25)
   box(gate,relief,s*4.77,.72+1.44*j,1.9-.125*j,1.94,1.4,.14)
  }
  box(gate,au,s*3.48,5,.8,.23,10,.41)
  for(let i=0;i<3;i++){
   box(gate,[ink,au,stone][i],s*9,14.35+i*.38,-.7,12+i*.74,.41,4+i*.67)
  }
  band(gate,s*9,13.58,1,11)
  shop.column(gate,s*6.9,2.98,11.62)
  const banner=group(gate,s*10,0,2)
  box(banner,clay,0,7,0,1.98,9,.12)
  for(let i=0;i<5;i++)shard(banner,i%2?au:ink,0,5+i*1.15,.12,.63,.59)
 }
 box(gate,ink,0,9.6,-.89,9,4.85,4.35)
 band(gate,0,7.45,1.36,8)
 for(let i=0;i<4;i++)box(gate,[ink,jade,au,stone][i],0,12+i*.36,0,12+.56*i,.39,5+.35*i)
 const key=scarab(scene,0,10,-d+1.88,1.53)
 const doors=sides.map(s=>{
  const a=group(scene,0,0,-d+.12)
  box(a,ink,0,3.49,0,3.49,7,.76)
  for(let i=0;i<4;i++){
   box(a,relief,0,1+i*1.58,.43,2.96,1.47,.12)
   box(a,au,s*1.55,1+i*1.58,.51,.14,1.7,.18)
  }
  batch(a);return a
 })
 const sun=box(scene,light,0,3.46,-d-2.41,7.1,7,.12)
 if(rising)batch(pyramid)
 return (t,u,q,rise=1)=>{
  if(rising)pyramid.position.y=-39*(1-rise)
  key(t,.2+.8*u);doors.forEach((a,i)=>a.position.x=sides[i]*(1.74+q*3.65));sun.scale.x=7.1*q}
}
export function dig(scene,stat,shop,garden,block){
 const {stone,relief,au,jade,ink,rand,band,tile,plate,mesh,own,pigment}=shop
 const {arch,beacon,paving,wheel}=tools(shop),effects=[]
 const entry=horizon(stat,scene,shop)
 const land=own(new T.PlaneGeometry(98,104,132,136)),pos=land.attributes.position,col=[]
 for(let k=0;k<pos.count;k++){
  const x=pos.getX(k),d=pos.getY(k)+21
  const roll=Math.max(0,Math.abs(x)-13,-d-4)
  pos.setZ(k,-.11+.055*sin(x*2+d*4+sin(2*x))+.11*roll*(.9+sin(d*.41+x*.21)))
  col.push(1,.42+.047*sin(x*.9+d*4+cos(x)),.129)
 }
 land.setAttribute('color',new T.Float32BufferAttribute(col,3));land.computeVertexNormals()
 const dune=pigment(0xffffff);dune.vertexColors=true
 mesh(stat,land,dune,0,0,-21).rotation.x=-pi/2
 for(let k=0;k<260;k++){
  const x=rand()*30-15,d=rand()*45
  if(Math.abs(x)<3)continue
  const r=.056+rand()*.155
  ball(stat,k%3?0xc07742:stone,x,-.048,-d,r,r*.82,r*1.31)
 }
 // Survey trail with scattered, half-sunk paving.
 for(let i=0;i<22;i++){
  const d=i*1.86,x=-5.74*sin(d*.18)
  for(let k=-1;k<=1;k++){
   const a=box(stat,tile,x+k*1.37,-.11-rand()*.11,-d,1.29,.37,1.61)
   a.rotation.y=.14*sin(i+k);a.rotation.z=.06*cos(k*i)
  }
 }
 const rope=0x65361c
 function scaffold(x,d,h){
  const g=group(stat,x,0,-d);block(x,d+1.58,2.68,.49)
  for(const s of sides){
   for(const v of sides){
    const a=s*2.3,b=v*1.58
    bar(g,rope,[a,0,b],[a,h,b],.144)
    block(x+a,d-b,.55)
    for(let k=1;k<h;k+=1.4)drum(g,0xf4ba70,a,k,b,.18,.17)
   }
   for(let k=0;k<3;k++)bar(g,rope,[2.3*s,h*k/3,1.58],[2.3*s,h*(k+1)/3,-1.58],.102)
   bar(g,rope,[2.3*s,0,-1.58],[-2.3*s,h,-1.58],.114)
  }
  for(let j=0;j<7;j++)box(g,j%2?0xa45524:0xc77932,0,h-.21,1.52-j*.5,5.23,.19,.47)
  for(const s of sides)bar(g,rope,[s*2.19,h,0],[s*2.19,h+2.4,0],.12)
  for(let k=0;k<12;k++)for(const s of sides){
   box(g,k%2?0xe64c24:0xffefaf,k*.44-2.42,h+1.88,s*1.08,.45,.12,2.5).rotation.x=s*.424
   box(g,k%2?0xbb3524:stone,k*.44-2.42,h+1.11,s*2.21,.44,.6,.1)
  }
 }
 scaffold(10,7,4.35);scaffold(-11,24,5.4)
 for(const s of sides){
  for(let k=0;k<6;k++){
   const x=s*(15+rand()*2),d=k*8-1
   garden.palm(stat,x,0,-d,6+rand()*4)
   for(let l=0;l<3;l++)garden.bush(stat,x,0,-d-l*1.5,1+rand()*.6)
  }
 }
 for(const [x,d,h] of [[-8,3,6],[-12,9,8],[-12,14,4],[7,15,7],[11,15,9],[11,23,3],[-6,32,9],[-10,32,7],[11,33,6]]){
  const a=group(stat,x,h-9,-d);shop.column(a,0,0,9);block(x,d,1.74)
  if(h<7)garden.bush(stat,x,0,-d+1.41,1.25)
 }
 arch(stat,-9,0,-34,6,5);arch(stat,0,0,5.5,9,5)
 for(const x of [-12.53,-5.47])block(x,34,1.02)
 for(let j=0;j<9;j++){
  const a=group(stat,5.6+j%3*2.1,0,-18.8-Math.floor(j/3)*1.85)
  box(a,j%3?stone:relief,0,.54,0,2.04,1.05+rand(),1.81)
 }
 block(7.7,20.65,3.64,3.2)
 for(const [x,d] of [[-4,6],[11,12],[-8,28],[5,12],[-4,29]]){
  const g=group(stat,x,0,-d);g.rotation.y=x*.4
  box(g,0x945328,0,.6,0,1.44,1.2,1.36)
  for(const s of sides){
   box(g,0xe4a64f,s*.58,.6,0,.17,1.3,1.5)
   box(g,0xe4a64f,0,s*.53+.6,0,1.59,.18,1.5)
   box(g,0xe4a64f,0,.6,s*.74,1.43,.15,.1).rotation.z=.61
  }
  block(x,d,1.29)
 }
 // Counterweight crane, buried lintel, rising survey posts and cable basket.
 for(const s of sides){
  const x=s*4.1
  block(x,21,1)
  for(const k of sides)bar(stat,rope,[x+k*.54,0,-21],[x,8,-21],.22)
  for(let i=0;i<8;i++)box(stat,au,x,i+.5,-21,1.28-i*.11,.12,.44)
 }
 bar(stat,rope,[-5,7.7,-21],[5,7.7,-21],.29)
 const pulley=wheel(scene,0,7.58,-20.72,.75)
 const crate=group(scene,0,0,-21)
 box(crate,relief,0,0,0,3.51,1.57,1.22);band(crate,0,.18,.68,3.5)
 for(const s of sides)bar(crate,rope,[s*1.65,.74,0],[0,2,0],.059)
 const cord=bar(scene,rope,[0,0,-21],[0,1,-21],.059)
 for(let j=0;j<8;j++){
  const x=-3.2+.84*j,d=7+j*1.4
  const p=group(scene,x,0,-d);box(p,jade,0,0,0,.51,.28,.87);shard(p,light,0,.19,0,.14,.09)
  effects.push(q=>p.position.y=-.4+.38*sat(q[0]*2-j/8))
 }
 const mast=group(scene,-10,0,-19)
 drum(mast,relief,0,4,0,1.44,8,.48,4).rotation.y=.785
 drum(mast,au,0,9,0,.72,2,.001,4).rotation.y=.785;block(-10,19,1.57)
 const lintel=group(scene,7,0,-28.9)
 box(lintel,relief,0,3,0,5,1.4,1.45);band(lintel,0,3.18,.82,5)
 for(const s of sides){box(lintel,stone,s*2,0,0,.81,7,1.45);block(7+s*2,28.9,.99)}
 for(const s of sides){
  const x=10*s
  garden.watcher(stat,scene,x,-39,-s*.29)(1);block(x,39,3.39,3.51)
  block(6.9*s,40,1.91)
  for(let k=0;k<4;k++){beacon(stat,s*3.8,0,-(29+k*3));block(s*3.8,29+k*3,.95)}
 }
 return {exit:43,allowed(x,d,q){return !(d>40.38&&(Math.abs(x)>2.75||q[5]<.88)||Math.abs(x)<2.2&&Math.abs(d-21)<1.08&&q[3]<.64)},
 update(t,q){
  effects.forEach(f=>f(q));entry(t,q[4],q[5])
  mast.position.y=-6+6*q[1];lintel.position.y=2+1.4*q[2]
  pulley.rotation.z=q[3]*9;crate.position.y=1.04+4.13*q[3]
  cord.scale.y=5.68-crate.position.y;cord.position.y=7.68-cord.scale.y/2
 }}
}
