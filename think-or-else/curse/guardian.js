import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {tools,sides} from './foundry.js'
import {lapis,turq,clay} from './treasury.js'
// A falcon automaton. The six shield vanes go dark individually on impact.
export function sentinel(scene,stat,shop){
 const {ink,jade,au,plate,lathe,relief,band,stone,scarab}=shop
 const {tower,arch,wheel}=tools(shop)
 const root=group(scene,0,0,-14),torso=group(root,0,6,0),head=group(torso,0,5.91,.35)
 const arms=[],wings=[],eyes=[],tiles=[],sentries=[],vanes=[]
 const metal=group(torso)
 lathe(metal,ink,[[0,-3.9],[2,-3.9],[2.56,-2.21],[2.09,-1.91],[3.82,2.95],[3.06,3.77],[1.4,4.06],[0,4.06]])
 for(let k=0;k<8;k++){
  const g=hoop(metal,[au,jade,clay,au,lapis][k%5],0,2.68+.19*k,.01,3.84-k*.281,.054)
  g.rotation.x=1.04
 }
 for(let j=0;j<3;j++)drum(root,j===2?au:ink,0,.56+j*.79,0,4.4-.42*j,.85,.89,16)
 ball(head,ink,0,0,0,2.39,2.23,2.02)
 const brow=group(head)
 for(const s of sides){
  const half=group(brow);half.scale.x=s
  for(let k=0;k<9;k++){
   box(half,k%2?jade:au,2.13+k*.072,.99-.42*k,-.14,1.29,.445,2.44).rotation.z=.14
  }
  plate(half,au,[[.12,.14],[1.16,1.1],[2.89,1.32],[1.77,-.13],[.73,-.42]],0,0,1.54,.35)
  plate(half,ink,[[.37,.02],[1.32,.71],[2.25,.81],[1.42,-.12],[.83,-.26]],0,0,1.91)
  const eye=ball(head,gem,s*1.23,.19,2.04,.63,.29,.139);eye.rotation.z=s*.38;eyes.push(eye)
  const arm=group(torso,4.17*s,2.31,0);arms.push(arm)
  ball(arm,ink,0,0,0,1.85,1.7,1.92)
  const joint=wheel(arm,0,0,1.69,1.27);sentries.push(joint)
  drum(arm,jade,0,-2.84,0,.94,4.65,1.19,12)
  for(let j=0;j<6;j++)drum(arm,j%2?au:ink,0,-2.13-j*.51,0,1.23,.34,1.01,12)
  ball(arm,ink,0,-5.68,.41,1.26,1.54,1.47)
  for(let j=-1;j<=1;j++)shard(arm,au,.69*j,-6.91,.91,.39,.97)
  const hinge=group(torso,s*2.86,2.96,-1.72);wings.push(hinge)
  const wing=group(hinge);wing.scale.x=s
  for(let k=0;k<13;k++){
   const b=group(wing,.12*k,-k*.27,-k*.11)
   b.rotation.z=.75-k*.127;b.scale.x=1.17-k*.046
   const points=[[0,.44],[4,.47],[7.9,.24],[10.58,1.17],[8.8,-.09],[3.2,-.61],[0,-.56]]
   plate(b,au,points,0,0,0,.18)
   plate(b,[jade,lapis,jade,clay][k%4],points,.43,0,.21,.05).scale.set(.87,.65,1)
   shard(b,light,7.48,.12,.34,.19,.25)
  }
  batch(wing)
 }
 drum(head,au,0,1.42,0,2.42,.34,1,24)
 drum(head,lapis,0,1.92,0,2.28,.72,.65,24)
 shard(head,jade,0,1.69,2.21,.46,.82)
 const beak=group(head,0,-.42,1.96)
 drum(beak,au,0,0,.64,1,1.95,.22,5).rotation.x=1.92
 shard(beak,au,0,-.53,1.44,.42,.74)
 const crest=wheel(head,0,3.07,-.73,1.74)
 ball(head,light,0,3.07,-.66,1.19,1.19,.34)
 batch(metal);batch(brow)
 const collar=wheel(torso,0,1,3.91,2.11)
 for(let j=0;j<6;j++){
  const a=group(torso,0,1,4.13);a.rotation.z=tau*j/6
  vanes.push(shard(a,gem,0,2.01,0,.23,.42))
 }
 drum(stat,ink,0,-1,-7,23,2,1,64)
 for(let j=0;j<10;j++)hoop(stat,j%2?jade:au,0,.019,-7,2*j+1,.026/(j+1)).rotation.x=pi/2
 for(let j=0;j<16;j++){
  const b=group(stat,0,0,-7);b.rotation.y=j*pi/8
  arch(b,0,-1,22,7.4,8+j%2*3)
  tower(b,0,-4,30,3.7,16+6*(j%3))
  for(let k=0;k<8;k++)shard(b,j%2?jade:au,0,.007,5+2*k,.085,.06)
 }
 const prize=group(scene,0,7,-10),open=scarab(prize,0,0,0,1.05)
 return {root,arms,head,torso,animate(t,phase,hits,rel,weak,impact,defeat){
  prize.visible=defeat>.54;open(t,Math.min(1,defeat));prize.position.y=6.5+defeat*1.3
  wings.forEach((w,j)=>{w.rotation.z=(j?1:-1)*(.09*sin(3*t)+phase*.16-.63*defeat);w.rotation.y=(j?1:-1)*(.2+.18*sin(t*2))})
  eyes.forEach(o=>{o.scale.y=weak?.55:.31+.17*Math.max(0,1-Math.abs(rel)*2);o.scale.x=defeat?.05:.71})
  crest.rotation.z=-t*.36;collar.rotation.z=t*.54
  head.rotation.z=.079*sin(t*2)+impact*.84;head.rotation.x=.053*sin(t*3)+defeat*.38
  beak.rotation.x=.14+.4*Math.max(0,1-Math.abs(rel)*2)
  sentries.forEach(o=>o.rotation.z=-t)
  vanes.forEach((o,i)=>o.visible=i>=hits)
 }}
}
