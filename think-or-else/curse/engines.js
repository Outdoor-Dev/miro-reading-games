import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {gardens} from './garden.js'
import {lapis,clay,turq} from './treasury.js'
import {sides,tools,sat} from './foundry.js'
import {pools} from './basin.js'

export function raceArt(scene,stat,shop,gaunt,blocks,spans,traps,gate,rotor,fx){
 const {wheel,arch,tower,beacon,falls}=tools(shop)
 const {stone,au,jade,ink,relief,band,rand,column}=shop
 const anim=[],plants=gardens(shop)
 if(gaunt){
  for(const [d,h] of [[4,6],[17,8],[28,9],[40,8],[53,8],[63,5]]){
   arch(stat,0,-4,-d,12,h+4)
   for(const s of sides){
    box(stat,ink,s*6.38,h,-d,1.55,.66,2)
    const cog=wheel(scene,6.31*s,h,-d+1.24,2.24)
    anim.push(t=>cog.rotation.z=t*s*.66)
    if(d<20){
     column(stat,s*9,-d-4,14)
     plants.bush(stat,s*8,-1,-d+3,2)
    }else if(d>=40){
     tower(stat,s*14,-7,-d,3,10+d%11)
     anim.push(falls(scene,s*12,-4,-d,4,10))
    }
   }
   if(h===8)bar(stat,au,[-6,h,-d],[6,h,-d],.21)
  }
  for(const {pivot} of traps){
   for(const s of sides)bar(pivot,au,[s*.16,0,0],[s*.39,-6.68,0],.065)
   const cog=wheel(pivot,0,-7,.64,1.1)
   for(let i=0;i<8;i++){
    const a=group(cog);a.rotation.z=i*pi/4;shard(a,'!#ff422a',0,1.21,0,.16,.27)
   }
   anim.push(t=>cog.rotation.z=1.7*t)
  }
  for(const s of sides){
   box(stat,relief,5.2*s,5,-28,1.47,16,2)
   box(stat,ink,s*10,6,-29,1,20,14)
   for(let i=0;i<5;i++){
    const g=wheel(scene,s*9,2+6*(i%2),-23-i*3,3.18)
    g.rotation.y=pi/2;anim.push(t=>g.rotation.z=t*(i%2?1:-1))
   }
  }
  for(let k=-4;k<=4;k++){
   box(gate,k%2?jade:au,k,3.63,.52,.4,4.28,.3)
   shard(gate,au,k,.51,.34,.28,.47)
  }
  wheel(rotor,0,0,.37,1.72)
  for(let k=0;k<8;k++){
   const a=group(rotor);a.rotation.z=k*pi/4;box(a,au,0,2.87,.28,.19,3.47,.11)
   shard(a,'!#ff662d',0,4.77,.22,.34,.71)
  }
  for(const [j,b] of blocks.entries()){
   const length=spans[j][1]-spans[j][0]
   box(b,au,0,.02,-length*.5+.14,8,.08,.28)
   for(let k=-6;k<=6;k++){
    box(b,ink,k*.56,.076,-length*.5+.16,.29,.039,.29).rotation.y=.58
    box(b,jade,k*.56,.051,length*.5-.17,.51,.04,.29)
   }
   for(let k=0;k<6;k++)for(const s of sides){
    const a=group(b,s*2.84,0,length*((k+.5)/6-.5))
    box(a,ink,0,.003,0,1.26,.031,length/6-.046)
    box(a,au,0,.028,0,.48,.041,.48).rotation.y=pi/4
    box(a,jade,0,.051,0,.34,.017,.34).rotation.y=pi/4
   }
   batch(b)
   for(const s of sides){
    box(b,au,s*3.68,.049,0,.19,.08,spans[j][1]-spans[j][0])
    if([2,4].includes(j))for(let k=-1;k<=1;k++)bar(stat,ink,[-8,-1.12,-spans[j][0]-5+k*3],[8,-1.12,-spans[j][0]-5+k*3],.39)
   }
  }
 }else{
  for(const [d,s] of [[10,1],[19,-1],[34,1],[45,-1],[55,1]]){
   const foundation=group(scene,s*8,-4,-d)
   const a=group(foundation);column(a,0,0,10);batch(a)
   const lumps=Array.from({length:11},(_,i)=>box(scene,i%2?stone:relief,0,0,0,1.36,.62,1.19))
   let start
   anim.push((t,z)=>{
    if(z>d-6&&start==null){start=t;fx.air(129,.76,.2,33)}
    const u=start==null?0:Math.min(2.1,t-start)
    foundation.rotation.z=s*(.11+1.28*sat(u/1.48)**2)
    foundation.position.y=-4-Math.max(0,u-1)*6
    lumps.forEach((g,i)=>{
     g.visible=u>0&&u<1.92
     g.position.set(s*(8+sin(i*6.9)*u*2.4),5+i*.11+u*(i%4)-5*u*u,-d+u*3*cos(i*7))
     g.rotation.set(u*i,u,i*.21)
    })
   })
  }
  for(const [x,d] of [[-8.8,14],[10,30],[-10,41],[8,60]]){
   const a=group(stat,x,-2,-d);a.rotation.z=x*.047
   box(a,relief,0,3,0,4,7,3)
   band(a,0,4.93,1.53,4)
   plants.palm(a,0,6,0,6.8)
  }
 }
 const grit=group(scene)
 for(let j=0;j<27;j++)shard(grit,j%2?light:0xffa435,0,0,0,.047,.082)
 let landing=-2
 return {land(t,x,z){landing=t;grit.position.set(x,0,-z);fx.air(135,.24,.27,45);fx.air(1200,.27,.11,260)},
 update(t,z){
  for(const f of anim)f(t,gaunt?1:z)
  const k=t-landing
  grit.visible=k<.45
  if(grit.visible)grit.children.forEach((m,i)=>m.position.set((.35+4*k)*sin(i*15),k*(4+sin(i)-10*k),-1.35+cos(i)*k*2))
  return .119*Math.max(0,1-k*3.15)*sin(k*12)
 }}
}

export function glider(scene,stat,shop){
 const {tower,arch,cavern,falls,wheel}=tools(shop)
 const {au,jade,ink,plate,band,relief}=shop
 const garden=gardens(shop),streams=[],loops=[]
 cavern(stat,169)
 // The aqueduct's sky scarab. Hinge axes run down the thorax.
 const body=group(scene),wings=[],jets=[]
 ball(body,ink,0,0,0,.64,.38,1.01)
 ball(body,au,0,.04,-.79,.59,.35,.42)
 for(const s of sides){
  ball(body,jade,s*.296,.217,.19,.316,.19,.83).rotation.z=-s*.24
  for(let i=0;i<4;i++){
   bar(body,au,[s*.038,.397,.15+i*.19],[s*.566,.244,-.23+i*.23],.026)
   bar(body,au,[s*.55,.05,-.6+.38*i],[s*.92,-.28,-.62+.46*i],.061)
  }
  ball(body,light,s*.28,.17,-1.08,.125)
  const hinge=group(body,s*.39,.11,-.34);wings.push(hinge)
  const wing=group(hinge);wing.rotation.x=-pi/2;wing.scale.x=s
  const feather=[[0,0],[.82,.11],[1.62,.11],[2.31,.45],[2.06,.12],[1.19,-.15],[.35,-.18]]
  for(let j=0;j<7;j++){
   const a=group(wing,0,-.069*j,0);a.rotation.z=.09-j*.185;a.scale.x=1-j*.079
   plate(a,au,feather)
   plate(a,[jade,lapis,gem][j%3],feather,.12,0,.073,.012).scale.set(.834,.56,1)
  }
  batch(wing)
  drum(body,au,s*.33,-.024,.79,.16,.47,1,12).rotation.x=pi/2
  jets.push(ball(body,gem,s*.33,-.025,1.19,.12,.093,.39))
 }
 shard(body,light,0,.48,.05,.158,.159)
 const drive=wheel(body,0,.46,.07,.311);drive.rotation.x=pi/2
 const river=pools(scene,stat,shop,garden,{},[[0,77,90,210]])
 for(let i=0;i<17;i++){
  const s=i%2?1:-1,d=i*10
  tower(stat,s*(15+i%3),-5,-d,3.7,12+i%4*4)
  garden.palm(stat,s*12,-1,-d,8+i%4)
  garden.bush(stat,s*13,0,-d+2,2)
  if(i%3===1){
   box(stat,relief,s*15,15,-d,8,4,10);band(stat,s*15,16,-d+5.1,8)
   streams.push(falls(scene,s*14,0,-d+5,6,16.4))
  }
 }
 for(const d of [23,59,92,125,148]){
  arch(stat,0,-2,-d,21,14,3)
  for(const s of sides){
   const a=wheel(scene,s*11.37,10,-d+2,2.37);loops.push(a)
   for(let k=0;k<7;k++)shard(stat,k%2?0x886aff:0x17b2c9,s*(11.55+k*.42),0,-d+6-k,1.25,3+k)
  }
 }
 return {body,init:river.init,animate(t,boost){
  river.move({x:0,z:0},0,t,0)
  for(const f of streams)f(t)
  for(const w of loops)w.rotation.z=t*.51
  wings.forEach((a,j)=>{a.rotation.z=(j?1:-1)*(.18+.54*sin(t*13));a.rotation.y=(j?1:-1)*.13*sin(t*13-.64)})
  jets.forEach(j=>j.scale.z=(boost?.65:.29)+.09*sin(34*t))
  drive.rotation.z=-t*4.31
 }}
}
