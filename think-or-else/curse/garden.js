import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {lapis,obsidian,turq,clay} from './treasury.js'
export function gardens(shop){
 const {au,ink,jade,mesh,own,lathe,plate,stone,relief,rand,geometry,pigment}=shop
 const leaves=[0x007759,0x14b879,0x80bd21,0x07564d].map(c=>{const m=pigment(c);m.side=T.DoubleSide;return m})
 // Creased, arching fronds with individual cut leaflets.
 function frond(a,k,long){
  const shape=geometry('leaf'+long,()=>{
   const v=[],ix=[]
   const point=(t,s)=>[t,1.67*t-1.93*t*t-.44*Math.abs(s),s]
   const add=(...pts)=>{const i=v.length/3;v.push(...pts.flat());ix.push(i,i+1,i+2,i+2,i+3,i)}
   for(let i=0;i<13;i++){
    const t=i/13,u=(i+1)/13,w=.017+.115*sin(t*pi)
    for(const s of [-1,1]){
     add(point(t,0),point(t,s*.018),point(u,s*.018),point(u,0))
     const end=long?t+.055:t
     add(point(t,0),point(end,w*s),point(Math.min(1.02,end+.062),w*s*.91),point(u,0))
    }
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g
  })
  return mesh(a,shape,leaves[k%4])
 }
 function palm(p,x,y,z,h){
  const a=group(p,x,y,z);a.rotation.y=rand()*tau
  let last=[0,0,0]
  for(let j=1;j<=13;j++){
   const next=[.065*h*sin(j*.159),j*h/13,0]
   bar(a,j%2?0xa04d25:0xbd6e2e,last,next,.043*h)
   drum(a,0x693828,...next,.049*h,.065,.84);last=next
  }
  const crown=group(a,...last)
  for(let j=0;j<20;j++){
   const b=group(crown);b.rotation.y=2.4*j;b.rotation.z=(j%5)*.205-.27
   frond(b,j,true).scale.setScalar(h*(.44+.19*rand()))
   if(j<6)ball(crown,0xd56e0f,.32*sin(j),-.16,.34*cos(j),.18,.315,.19)
  }
 }
 function lotus(p,x,y,z,size){
  const a=group(p,x,y,z);a.scale.setScalar(size)
  for(let j=0;j<12;j++){
   const b=group(a);b.rotation.y=j*2.4
   ball(b,j%2?0xff76a2:0xffefdb,0,.16,.22,.105,.29,.095).rotation.x=j<6?1.06:.54
  }
  ball(a,light,0,.31,0,.14)
 }
 function bush(p,x,y,z,size){
  const a=group(p,x,y,z);a.scale.setScalar(size)
  for(let j=0;j<12;j++){
   const b=group(a);b.rotation.y=j*2.4;b.rotation.z=.35+j*.071
   frond(b,j,false).scale.set(1+rand(),.78,1.5)
  }
  for(let j=0;j<3;j++){
   const end=[.49*sin(2*j),.76+rand(),.44*cos(2*j)]
   bar(a,0x328432,[0,0,0],end,.031);lotus(a,...end,.56)
  }
 }
 // Monumental seated desert cats. Paired eyelids lift as the light reaches the court.
 function watcher(p,moving,x,z,turn){
  const g=group(p,x,0,z);g.rotation.y=turn
  for(let j=0;j<4;j++)box(g,[stone,lapis,au,ink][j],0,.2+.38*j,0,4.7-j*.19,.4,5.4-j*.19)
  const a=group(g,0,1.43,0)
  ball(a,ink,0,2,-.41,1.4,2.29,1.63)
  ball(a,ink,0,3.57,0,1.25,1.92,1.1)
  for(const s of [-1,1]){
   ball(a,ink,s*.99,1.07,-.22,.81,1.14,1.39)
   ball(a,ink,s*.73,1.75,1,.47,1.82,.53).rotation.x=-.21
   ball(a,ink,s*.76,.31,1.52,.56,.35,.75)
   for(let k=-1;k<2;k++)ball(a,au,s*.76+k*.26,.25,2.06,.14,.15,.24)
   for(let i=0;i<3;i++)drum(a,i===1?jade:au,s*.74,.61+i*.16,1.21,.54,.143,1,24)
  }
  for(let j=0;j<9;j++){
   const b=hoop(a,[au,jade,au,lapis,au,clay][j%6],0,3.59+j*.126,0,1.56-j*.052,.065)
   b.rotation.x=1.07
  }
  shard(a,au,0,3.06,1.44,.43,.63);shard(a,jade,0,3.06,1.61,.35,.45)
  const head=group(a,0,5.45,.43);head.rotation.x=.155
  ball(head,ink,0,0,0,1.63,1.45,1.42)
  const eyes=group(moving,x,6.88,z);eyes.rotation.y=turn
  const face=group(eyes,0,0,.43);face.rotation.x=.155
  const lids=[]
  for(const s of [-1,1]){
   const b=group(head);b.scale.x=s
   plate(b,au,[[.43,.8],[1.68,2.57],[1.6,.03]],0,0,-.27,.49)
   plate(b,ink,[[.59,.89],[1.57,2.29],[1.46,.16]],0,0,.24)
   plate(b,clay,[[.84,1.07],[1.48,1.95],[1.32,.52]],0,0,.31)
   ball(b,ink,.42,-.54,1.16,.57,.436,.55)
   ball(b,au,.71,.15,1.22,.68,.32,.215).rotation.z=.33
   bar(b,au,[.73,.14,1.37],[1.64,.53,.76],.089)
   const lid=group(face,s*.69,.15,1.37);lid.rotation.z=.33*s
   ball(lid,gem,0,0,0,.49,.225,.12);ball(lid,obsidian,0,0,.105,.066,.219,.045);lids.push(lid)
   for(let j=0;j<3;j++)bar(b,au,[.62,-.51-j*.11,1.59],[1.46,-.43-j*.21,1.04],.027)
  }
  plate(head,au,[[-.29,-.28],[.29,-.28],[0,-.59]],0,0,1.7)
  shard(head,au,0,.78,1.24,.28,.55);shard(head,jade,0,.78,1.37,.19,.39)
  return q=>lids.forEach(l=>l.scale.y=.025+.975*q)
 }
 return {palm,lotus,bush,watcher}
}
