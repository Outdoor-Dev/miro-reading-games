import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
export const lapis=0x102f68,obsidian=0x201838,turq=0x009ea4,clay=0xac4934
// Local geometry and pigments shared by the two sides of the court.
export function workshop(){
 const owned=new Set(),cache=new Map()
 const own=o=>{owned.add(o);return o}
 function mesh(p,g,m,x=0,y=0,z=0){
  const a=new T.Mesh(g,m);a.position.set(x,y,z);p.add(a);return a
 }
 const pigment=(color,metalness=0,roughness=.67)=>own(new T.MeshStandardMaterial({color,metalness,roughness}))
 const au=pigment(0xffb634,.88,.19),jade=pigment(0x00cec5,.45,.19),ink=pigment(0x182044,.33,.38)
 au.envMapIntensity=1.9
 let probe
 function capture(scene,renderer){
  probe=own(new T.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType}))
  const lens=new T.CubeCamera(.18,150,probe);lens.position.set(1,3,-14)
  lens.update(renderer,scene)
  for(const mat of [au,jade,ink]){mat.envMap=probe.texture;mat.needsUpdate=true}
 }
 let seed=3829
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function painted(mode){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512
  const c=canvas.getContext('2d')
  c.fillStyle=mode===1?'#ffd395':mode===2?'#ffcb82':'#ffe2ac';c.fillRect(0,0,512,512)
  for(let j=0;j<7500;j++){
   c.fillStyle=j%3?'#81291611':'#fffad943'
   c.fillRect(rand()*512,rand()*512,rand()*11,rand()*4)
  }
  function stroke(col,w,...pts){
   c.beginPath();for(let n=0;n<pts.length;n+=2)c.lineTo(pts[n],pts[n+1])
   c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  if(mode===1){
   for(let i=0;i<4;i++)for(let j=0;j<6;j++){
    c.save();c.translate(64+i*128,42+j*85)
    const k='#863d23',h='#ffe5a6'
    stroke(h,5,-43,34,43,34);stroke(k,4,-43,30,43,30)
    switch((i*3+j*j+j)%7){
     case 0:case 2:stroke(k,7,-36,15,-18,-7,0,-14,18,-7,36,15,0,6,-36,15);stroke(k,6,0,-10,0,6);break
     case 3:stroke(k,6,-39,12,-31,-12,-16,3,0,-20,16,3,31,-12,39,12);break
     case 4:case 6:stroke(k,7,-13,17,-13,-14,-26,-14,-3,-24,14,-13,14,5,28,13,1,10,0,18);break
     default:stroke(k,7,0,20,0,-8,-15,-17,0,-29,15,-17,0,-8);stroke(k,6,-29,-4,29,-4)
    }
    c.restore()
   }
  }else if(!mode){
   c.strokeStyle='#ae613e';c.lineWidth=7;c.strokeRect(0,0,512,512)
   c.strokeStyle='#ffefc5';c.lineWidth=4;c.strokeRect(8,8,496,496)
   for(let j=0;j<4;j++){
    stroke('#c9814c',3,18,58,58,18,143,18);stroke('#fff0c1',3,20,61,60,21,143,21)
    c.translate(512,0);c.rotate(pi/2)
   }
  }
  const map=own(new T.CanvasTexture(canvas));map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m= pigment(0xffffff);m.map=map
  if(mode===1){m.bumpMap=map;m.bumpScale=.28}
  return m
 }
 const tile=painted(0),relief=painted(1),stone=painted(2)
 function geometry(key,make){if(!cache.has(key))cache.set(key,own(make()));return cache.get(key)}
 function lathe(p,m,points,y=0){
  const g=geometry('v'+points,()=>new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),36))
  return mesh(p,g,m,0,y)
 }
 function plate(p,m,pts,x=0,y=0,z=0,thick=.06){
  const g=geometry('p'+pts+'/'+thick,()=>{const s=new T.Shape(pts.map(v=>new T.Vector2(...v)));s.closePath()
   return new T.ExtrudeGeometry(s,{depth:thick,bevelSize:.022,bevelThickness:.018,bevelSegments:2})})
  return mesh(p,g,m,x,y,z)
 }
 function column(p,x,z,h=9){
  const a=group(p,x,0,z);a.scale.y=h/9
  lathe(a,stone,[[0,0],[1.28,0],[1.28,.25],[1.18,.35],[1.04,.48],[.84,.69],[.78,5.9],[.94,6.4],[1,7.25],[1.55,8],[1.55,8.22],[0,8.22]])
  drum(a,relief,0,3.52,0,.85,4.1,.95,32)
  for(const [y,r,k,m] of [[.37,1.19,.11,au],[.74,.89,.23,lapis],[1.13,.86,.53,jade],[1.42,.88,.12,au],[5.67,.86,.26,au],[6,.94,.49,lapis],[6.35,1,.23,au],[7.97,1.59,.19,jade],[8.21,1.65,.24,au]])drum(a,m,0,y,0,r,k,1,32)
  for(let j=0;j<16;j++){
   const b=group(a);b.rotation.y=tau*j/16
   const leaf=ball(b,j%2?jade:lapis,0,7.16,1.09,.26,.89,.15);leaf.rotation.x=.38
   bar(b,au,[0,6.43,1.01],[0,7.91,1.52],.043)
   shard(b,j%2?au:turq,0,6,.943,.115,.19)
   shard(b,au,0,1.1,.86,.095,.21)
  }
  box(a,stone,0,8.69,0,2.35,.72,2.35)
 }
 function band(p,x,y,z,w){
  const a=group(p,x,y,z)
  box(a,lapis,0,0,0,w,.64,.12)
  for(const s of [-1,1])box(a,au,0,s*.33,.03,w,.08,.15)
  for(let j=0;j<Math.floor(w);j++){
   const v=j-(Math.floor(w)-1)/2
   for(const s of [-1,1])box(a,j%2?turq:au,v+s*.165,0,.08,.15,.57,.1).rotation.z=-s*.58
  }
  return a
 }
 // Animated escapement, hinged feather plates and jointed legs.
 function scarab(p,x,y,z,size=1){
  const g=group(p,x,y,z);g.scale.setScalar(size)
  const wheels=[],wings=[]
  for(let i=0;i<2;i++){
   const rim=group(g,0,.08,-.29-i*.11);wheels.push(rim)
   const r=1.29+i*.32
   hoop(rim,au,0,0,0,r,.052)
   for(let j=0;j<24;j++){
    const b=group(rim);b.rotation.z=tau*j/24
    box(b,j%3?au:jade,0,r+.055,0,.14,j%3?.17:.36,.1)
   }
   batch(rim)
  }
  const shell=group(g)
  ball(shell,au,0,0,0,.88,1.18,.45)
  ball(shell,ink,0,1,.01,.52,.47,.4)
  for(const s of [-1,1]){
   const b=group(shell);b.scale.x=s
   ball(b,jade,.35,-.17,.22,.395,.85,.32).rotation.z=-.16
   for(let j=0;j<4;j++)bar(b,au,[.09,-.22*j,.55-.039*j],[.69-.05*j,.17-.25*j,.41],.026)
   ball(b,gem,.26,1.12,.31,.09)
   bar(b,au,[.21,1.27,0],[.48,1.71,0],.073)
   for(let j=-1;j<=1;j++){
    bar(b,au,[.62,j*.34,.14],[1.11,j*.79,.19],.083)
    bar(b,au,[1.11,j*.79,.19],[1.29,j*1.23-.14,.2],.054)
   }
   const wing=group(g,s*.78,.24,-.1);wing.scale.x=s;wings.push(wing)
   const feather=[[0,0],[.61,-.13],[2,-.06],[2.55,.14],[2.81,.41],[1,.25],[.2,.26]]
   for(let j=0;j<8;j++){
    const k=group(wing,j*.045,.13-j*.094,-j*.029);k.rotation.z=.47-.167*j;k.scale.x=1.17-j*.075
    plate(k,au,feather)
    const face=plate(k,[jade,lapis,clay,lapis][j%4],feather,.12,.02,.071,.028);face.scale.set(.89,.58,1)
   }
   batch(wing)
  }
  ball(shell,au,0,.53,.25,.716,.37,.33);shard(shell,jade,0,.55,.55,.32,.29)
  ball(shell,au,0,1.96,0,.43,.43,.18)
  batch(shell)
  return (t,q=1)=>{wheels[0].rotation.z=.28*t;wheels[1].rotation.z=-.21*t
   wings.forEach((w,j)=>{w.rotation.z=(j?1:-1)*(.72*(q-1)+.073*sin(2*t));w.rotation.y=(j?1:-1)*.14*cos(2*t)})
  }
 }
 return {au,ink,jade,mesh,own,capture,lathe,plate,tile,stone,relief,column,band,scarab,rand,geometry,pigment,dispose(){owned.forEach(o=>o.dispose())}}
}
