// Reef colonies share geometry and paint across sites. Soft forms bend on the GPU.
import {T,group,pi,tau,sin,cos,random,cyan,navy,lemon,gold,coral} from './art.js'
const pink=0xff2668,mango=0xff8326,blue=0x2576fb,green=0x0ec996
export function colony(A,p,kind,seed){
 const {oval,rod,drum,ring}=A,r=random(seed*17+39)
 const g=group(p,0,.04,0)
 g.rotation.y=r()*pi
 if(kind===0){
  // Gorgonian fan with joined, bifurcating ribs and dotted growing edges.
  const fan=group(g);fan.rotation.z=.25-r()*.5
  for(let j=-6;j<=6;j++){
   let prev=[0,0,0]
   for(let k=1;k<6;k++){
    const a=j*.193+.034*sin(k*2+j),l=k*.38*(1+.07*sin(j*2))
    const q=[sin(a)*l,.2+cos(a)*l,.13*sin(a*6+k*.4)]
    rod(fan,k===1?0xc61468:k===5?mango:pink,prev,q,.061-.006*k,'reef',.78)
    if(k>1&&j<6)rod(fan,k%2?pink:coral,q,[sin(a+.17)*l,.2+cos(a+.17)*l,q[2]],.019,'reef')
    if(k===5)oval(fan,lemon,...q,.053,.096,.053,'lit')
    prev=q
   }
  }
  A.batch(fan);A.animate(fan,t=>fan.rotation.x=.15*sin(t*.82+seed))
 }else if(kind===1){
  // Brain coral with closely folded sinuous parallel ridges.
  oval(g,0xbc3b47,0,.11,0,1,.91,1,'reef')
  for(let j=0;j<14;j++){
   let last
   for(let k=0;k<=12;k++){
    const a=.15+k*.119,b=tau*j/14+.123*sin(a*16+j*.53),u=sin(a)*.98
    const v=[u*cos(b),.11+.91*cos(a),u*sin(b)]
    if(last)rod(g,j%3?mango:gold,last,v,.067,'reef')
    last=v
   }
  }
 }else if(kind===2){
  for(let j=0;j<14;j++){
   const a=j*2.4,h=.53+.82*r(),w=.11+r()*.14,b=group(g,sin(a)*.74,.03,cos(a)*.74)
   b.rotation.set(.34*cos(a),0,-.34*sin(a))
   drum(b,seed%2?0x8434fe:0xf34992,0,h*.5,0,w,h,'reef',1.22,12)
   drum(b,0x421663,0,h,0,w*1.2,.012)
   ring(b,seed%2?0xff91ee:lemon,0,h,0,w*1.16,.038).rotation.x=pi/2
  }
 }else if(kind===3){
  for(let j=0;j<11;j++){
   const a=j*2.4,b=group(g,.54*cos(a),.1+.106*j,.54*sin(a))
   b.rotation.set(-sin(a)*.2,a,.17*cos(a))
   oval(b,0xffbf6a,0,0,0,.78,.081,.66,'reef')
   oval(b,j%3?coral:pink,0,.039,0,.724,.088,.601,'reef')
   oval(b,mango,0,.092,0,.33,.052,.29,'reef')
  }
 }else{
  oval(g,0xb3208d,0,.19,0,.76,.28,.77,'reef')
  for(let j=0;j<34;j++){
   const a=j*2.4,u=.16+j*.016,h=.29+r()*.36
   const b=group(g,u*sin(a),.21,u*cos(a));b.rotation.set(.42*cos(a),0,-.42*sin(a))
   oval(b,j%3?0xff37ab:0xa537ff,0,h*.67,0,.062,h,.068,'leaf')
   oval(b,0xffdb61,0,h*1.53,0,.089,.114,.089,'leaf')
  }
 }
}
export function gardens(A,inside,s,racing){
 const {scene,rock,rod,oval,ring,animate}=A,r=random(387+s)
 // Stepped limestone escarpments. Leave the central navigation channels clear.
 for(let j=0;j<(inside?11:racing?12:16);j++){
  const d=j%2?-1:1,a=j*2.4+.35,x=inside?20*sin(a):d*(14+r()*6),z=inside?-20*cos(a):5-Math.floor(j/2)*(racing&&s<2?20:5)
  const n=3+j%4
  for(let k=0;k<n;k++){
   const h=2.13*k-(inside?3:0),w=4-.29*k
   rock(scene,[0x275b9a,0x06668b,0x653c89][(k+j)%3],x+.7*sin(k),h,z,w,1.82,w*.93)
   rock(scene,0x138e99,x,h+.92,z,w+.24,.83,w*.96)
  }
  if(!racing||j%2)colony(A,group(scene,x-d*1.2,n*2.13-(inside?3.6:.55),z),j%5,j)
 }
 if(!racing){
  const grotto=group(scene,inside?-6:4,inside?-1:0,inside?-23:-37)
  for(let j=-7;j<=7;j++){
   const a=j*pi/14
   rock(grotto,j%2?0x0f6788:0x394b99,10*sin(a),2+11*cos(a),sin(j),2.9,3.3,3)
   if(j%3===0)colony(A,group(grotto,10*sin(a),4.7+11*cos(a),2),2,11+j)
  }
  // A barnacled fluke anchor.
  const anchor=group(scene,inside?8:-7.6,inside?-.65:.18,inside?-12:s===1?-5:-1)
  anchor.rotation.z=.36
  ring(anchor,gold,0,3,0,.38,.104,'metal')
  rod(anchor,navy,[0,.18,0],[0,2.78,0],.145,'metal')
  rod(anchor,gold,[-.98,2.32,0],[.98,2.32,0],.11,'metal')
  for(let d of [-1,1]){
   A.tube(anchor,0x214562,[[0,.18,0],[.75*d,.38,0],[1.25*d,.98,0]],.15)
   rod(anchor,gold,[d*1.19,.76,0],[d*1.36,1.52,0],.31,'metal',.03,4)
  }
  colony(A,group(anchor,.58,0,0),3,14)
 }
 // Rising streams can reverse in the time field.
 const count=inside?78:115,pts=new T.BufferGeometry(),xyz=new Float32Array(count*3)
 const map=A.texture(64,64,c=>{
  c.strokeStyle='#baffff';c.lineWidth=3;c.beginPath();c.arc(32,32,27,0,tau);c.stroke()
  c.fillStyle='#fff';c.beginPath();c.arc(21,18,7,0,tau);c.fill()
 })
 pts.setAttribute('position',new T.BufferAttribute(xyz,3))
 const mist=new T.Points(pts,new T.PointsMaterial({map,size:.141,transparent:true,opacity:.8,depthWrite:false}))
 mist.frustumCulled=false;scene.add(mist)
 let flow=0
 animate(mist,(t,dt)=>{
  flow+=dt*(s===3&&A.progress<3?-1:1)
  for(let j=0;j<count;j++){
   const a=(j%10)*2.4,h=(100+j*.37+flow*.1)%1
   xyz[j*3]=(inside?11:7)*sin(a)+.42*sin(j+t)
   xyz[j*3+1]=h*12-(inside?2:0)
   xyz[j*3+2]=(inside?12:10)*cos(a)-(inside?0:11)+.33*cos(t+j)
  }
  pts.attributes.position.needsUpdate=true
 })
}
export function pelagic(A,inside,s,racing){
 const {scene,oval,rod,animate,batch}=A
 function track(g,route,update){
  batch(g)
  animate(g,t=>{
   const a=route(t),b=route(t+.03),x=b[0]-a[0],z=b[2]-a[2]
   g.position.set(...a);g.rotation.set(.11*sin(t),-Math.atan2(z,x),Math.atan2(b[1]-a[1],Math.hypot(x,z)),'YXZ')
   if(A.eye&&!inside)g.scale.setScalar(T.MathUtils.smoothstep(A.eye.distanceTo(g.position),.65,2.15))
   update(t)
  })
 }
 // Turtles with scutes, patterned flippers, beaks and a pale plastron.
 for(let j=0;j<(racing?1:3);j++){
  const g=group(scene),flips=[]
  oval(g,0x215150,0,0,0,1.16,.52,.89)
  oval(g,0xffdd83,0,-.15,0,1.18,.34,.92)
  oval(g,green,1.09,.05,0,.45,.32,.32)
  oval(g,lemon,1.26,-.074,0,.33,.16,.29)
  for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){
   const b=A.drum(g,(i+k)%2?0x30ab59:0x8dca3c,i*.55,.46-.082*(i*i+k*k),k*.44,.394,.14,'reef',.9,6)
   b.rotation.z=-.35*i;b.rotation.x=k*.41
  }
  for(let d of [-1,1]){
   oval(g,navy,1.28,.114,d*.242,.113);oval(g,0xffffff,1.34,.15,d*.312,.045)
   for(let i of [0,1]){
    const f=group(g,i?-.69:.47,-.11,d*.58);flips.push([f,d,i])
    oval(f,green,-.21,0,d*.49,.33,.104,i?.59:1.03).rotation.y=-d*.44
    for(let k=0;k<3;k++)oval(f,0x095b7e,-k*.13,.081,d*(.23+k*.23),.103,.049,.098)
    batch(f);f.userData.moving=true
   }
  }
  const path=t=>{const a=t*.21+j*2.09
   return inside?[11.35*sin(a),3.74+j*.62+.52*sin(t*.61),-11.35*cos(a)]:
    [6.4*sin(a),8.5+j*1.68+.54*cos(t*.71)+(s===1&&!j?1.8:0),
     !j&&s>1?-4-1.74*cos(a*2):-7-7*j-4*cos(a*2)]}
  track(g,path,t=>flips.forEach(([f,d,k])=>f.rotation.x=d*(k?.23:.61)*sin(t*2.3+k+j)))
 }
 for(let j=0;j<6;j++){
  const g=group(scene),h=5.2+j*.8
  oval(g,j%2?0xb682ff:0x59dafa,0,0,0,.45,.33,.45,'reef')
  oval(g,cyan,0,-.1,0,.42,.122,.42,'lit')
  for(let k=0;k<7;k++)rod(g,k%2?cyan:0xd48bff,[.3*cos(k),-.1,.3*sin(k)],[.43*cos(k),-1.04+.2*sin(k),.36*sin(k)],.026,'lit')
  batch(g);animate(g,t=>{g.position.set((j%2?-1:1)*(inside?10:8)+.53*sin(j+t*.42),h+.68*sin(t*.69+j),inside?2*j-6:-4*j)
   g.scale.y=.93+.16*sin(t*3+j);g.rotation.y=t*.41})
 }
 // A distant whale with a rolling peduncle and split flukes.
 const whale=group(scene)
 oval(whale,0x17327f,1,0,0,5.1,1.56,1.61)
 oval(whale,0x94dfe6,1.36,-.61,0,4.46,1.08,1.49)
 const tail=group(whale,-1,0,0)
 rod(tail,0x203887,[0,0,0],[-6,0,0],1.39,'',.18,16)
 for(let d of [-1,1]){
  oval(tail,0x17327f,-6.32,0,d*1.37,1.01,.26,2.06).rotation.y=-d*.51
  oval(whale,0x2453ad,1,-.84,d*2.2,.81,.32,2.14).rotation.y=-d*.72
  oval(whale,navy,4.25,.18,d*1.24,.16)
 }
 batch(tail);tail.userData.moving=true
 track(whale,t=>[22*sin(t*.097-.37),16+sin(t*.36),-21-5*cos(t*.097)],t=>tail.rotation.z=.25*sin(t*1.54))
}
