import {instrument,chart,salvageRig,clockwork} from './operations.js'
import {T,group,random,pi,tau,sin,cos,teal,gold,lemon,navy,cyan,coral} from './art.js'
import {reef} from './ocean.js'
const jade=0x0dc596,bronze=0xd96a32,wood=0x783253,violet=0x732cce,pink=0xff37ab
export const waters=[
 {heights:[1,3.3,5,2.2,4.5,1.4],lift:1,goal:'Chart the reef',clue:'The boats crossed this reef. Light the chart buoys to reveal their channel.',end:'A fin! Quick, take the open arch!',labels:['Hydrophone','Reef map','Current','Bearing','Beacon','Depth'],verbs:['Listen','Mark reef','Chart drift','Rotate map','Light beacon','Raise the arch'],points:[[-2,-4,.42],[-6,-9,1],[1,-12,-.4],[6,-16,-.8],[3,-22,.1],[-3,-25,.75]],exit:[0,-31],stars:[[7,2,'base0'],[-8,-19,'base1',5.2]]},
 {heights:[0,2,3.7,1,2.8,1],goal:'Free the tow cable',clue:'Look under that wreck. Please tell me those tentacles are decorative.',end:'Cable loose! Tow the missing winch parts back to the wreck.',labels:['Hook','Capstan','Pump','Chain','Clutch','Depth'],verbs:['Hook the line','Wind drum','Drain hold','Lift chain','Release brake','Float cable'],points:[[2,-4,-.4],[7,-9,-.95],[4,-16,-.26],[-3,-19,.66],[-8,-14,1.32],[-6,-7,2.6]],exit:[-6,1],stars:[[1,-12,'lab'],[7,-18,'crater',4.7]]},
 {heights:[1,4.1,6,3.8,1.2,3],lift:1.3,goal:'Break the time loop',clue:'Those clocks are running backwards! Sync the six tide clocks to reach the boats.',end:'Time is moving! Dive into the triangle and pull them out.',labels:['Echo','Orbit','Flux','Hourglass','Epoch','Depth'],verbs:['Catch echo','Link orbits','Reverse time','Turn glass','Sync clocks','Break loop'],points:[[-3,-4,.48],[4,-7,-.96],[7,-14,-1.42],[1,-20,-2.8],[-7,-16,2.12],[-6,-10,1.4]],exit:[0,-12],stars:[[8,2,'ship',5.8]]}
]
export function arch(A,x,z,scale=1){
 const {scene,box,drum,oval}=A,g=group(scene,x,0,z)
 g.scale.setScalar(scale)
 for(let s of [-1,1]){
  const p=group(g,s*3,0)
  for(let j=0;j<7;j++)A.rock(p,[0x20777e,0x40608c,0x145c85][j%3],.14*sin(j),.29+j*.55,0,.77+.18*cos(j*3),.54,.79)
  for(let j=0;j<8;j++)box(p,j%2?jade:gold,.65*sin(j*pi/4),3.45,.65*cos(j*pi/4),.18,.75,.2,'metal').rotation.y=j*pi/4
  reef(A,p,0,3.98,0,.75,s>0?3:5)
 }
 for(let i=-8;i<=8;i++){
  const t=i*pi/16,p=group(g,3*sin(t),3.7+3*cos(t))
  p.rotation.z=-t
  A.rock(p,i%2?0x2d7377:0x327687,0,0,0,.57,.63,.82)
  box(p,i%3?jade:gold,0,.28,.71,.52,.23,.07)
  box(p,lemon,0,-.11,.72,.16,.16,.08,'lit').rotation.z=.785
 }
 for(let i=-2;i<=2;i++)reef(A,g,i*1.23,7-.25*i*i,0,.57,11+i)
 return g
}
export function trench(A,level,length=32,width=12){
 const {scene,rock,oval}=A,r=random(level*421+length)
 for(let d=-6;d<=length+6;d+=4.6){
  for(let s of [-1,1]){
   const x=s*(width+r()*2.4),z=-d,h=(2+r()*9)*(level===1?1:.6)
   rock(scene,[0x264797,0x205391,0x146768,0x562897][level],x+s*2,0,z,4,h,4).rotation.z=s*.14
   reef(A,scene,x+s*1.63,h*.85,z,1.5+r(),Math.floor(200+d*9+s))
   reef(A,scene,x-s*1.4,-.08,z,1.1+r()*.7,Math.floor(120+d*11+s))
   for(let j=0;j<9;j++){
    const f=oval(scene,j%2?jade:0xbcf036,x-s*1.72,1,z+j*.18,.18,1+r()*3,.09,'leaf')
    f.rotation.z=-s*r()*.54
   }
   for(let j=0;j<16;j++)oval(scene,j%3?0x7862bf:0xc8967b,x-s*(2+r()*3),-.13,z+r()*4,.09+r()*.4,.24,.33,'reef')
  }
 }
}
export function tentacle(A,p,x,z,s){
 const {oval,animate}=A,g=group(p,x,0,z),limbs=[]
 let a=g
 for(let j=0;j<17;j++){
  const w=.57-j*.028
  a=group(a,0,w*1.33);limbs.push(a)
  oval(a,j%2?0xb32492:0x9c268e,0,0,0,w,w*1.36,w)
  for(let k of [-1,1]){
   oval(a,0xff94bb,k*w*.38,.05,w*.85,w*.31,w*.31,w*.15)
   oval(a,0x6f1358,k*w*.38,.05,w*.99,w*.19,w*.19,w*.05)
  }
 }
 // Articulate small groups of three segments and batch their suction cups.
 for(let i=15;i>=0;i-=3){A.batch(limbs[i]);limbs[i].userData.moving=true}
 animate(g,t=>{for(let i=0;i<limbs.length;i+=3){
  limbs[i].rotation.z=s*((i<5?-.25:i<10?.32:.88)+.088*sin(t*1.5-.32*i))
 }})
 return g
}
export function wreck(A,x,z,heading=0){
 const {scene,box,oval,drum,rod,tube,ring}=A
 const g=group(scene,x,.1,z);g.rotation.y=heading;g.rotation.z=-.12
 // Raked bow and ribbed planking. A missing central strake exposes the hold.
 for(let j=-8;j<=8;j++){
  const t=j/8,h=3.6+1.54*t**4,w=1.2+1.34*(1-t*t)
  box(g,wood,j,1.7,0,.98,3.6,w*1.82)
  for(let d of [-1,1]){
   for(let k=0;k<8;k++){
    if(k>2&&k<6&&Math.abs(j)<2)continue
    box(g,[0xa83f32,0xdb6a30,0x904141][(k+j+9)%3],j,k*h/8,d*(w+k*.073),1.03,h/8-.018,.38,'reef')
   }
   box(g,0x4a2443,j,h*.46,d*(w+.55),.17,h,.23).rotation.x=d*.13
   box(g,gold,j,h,d*(w+.59),1.02,.16,.25,'metal')
   if(j%2===0){
    ring(g,bronze,j,2.33,d*(w+.72),.42,.12,'metal')
    oval(g,lemon,j,2.33,d*(w+.74),.35,.35,.042,'lit')
   }
  }
  box(g,bronze,j,h-.1,0,1,.18,2*w+1.04)
  if(j%3===0)reef(A,g,j,h,w-.3,.74,10+j)
 }
 for(let j of [-5,1,6]){
  let h=j===1?14:10
  rod(g,bronze,[j,3,0],[j,h,0],.26,'reef',.6)
  for(let y of [6.5,h-1]){
   rod(g,wood,[j-2.8,y,0],[j+2.8,y,0],.129)
   for(let d of [-1,1])tube(g,navy,[[j+d*2.8,y,0],[j+d*2.26,y*.75,1.4],[j+d*2.3,3.94,2.53]],.044)
   for(let b=-4;b<=4;b++)if(b!==2&&y!==6.5)box(g,0x219ea5,j+b*.48,y-.92,.2*cos(b),.49,1.31+sin(j*b)*1.1,.11,'reef').rotation.z=.13
  }
  drum(g,bronze,j,h-.26,0,.8,.78,'metal',1.36,10)
 }
 for(let s of [-1,1])tentacle(A,g,s*8.4,2.2,s)
 return g
}
export function vortex(A,x,z){
 const {scene,ring,tube,box,animate,oval}=A
 const column=group(scene,x,0,z)
 // Accelerating logarithmic ribbons widen to a whirlpool at the surface.
 for(let n=0;n<18;n++){
  const path=[]
  for(let j=0;j<55;j++){
   const u=j/54,a=n*2.4+u*8,r=1.45+u**3*17+n%4*.37
   path.push([r*sin(a),3+u*15+n%3*.22,r*cos(a)])
  }
  tube(column,[cyan,0x2278ed,0x10efd2,0x364ad9,0x00cddb,0xa1f3ff][n%6],path,.047+n%4*.068,n%3===1?'metal':'lit')
 }
 animate(column,(t,dt)=>column.rotation.y+=dt*(.64-(A.progress||0)*.09))
 const p=group(scene,x,3,z)
 for(let j=0;j<3;j++){
  const g=group(p);g.rotation.z=j*tau/3
  tube(g,cyan,[[-3.46,-2,0],[0,-2,0],[3.46,-2,0]],.072,'lit')
  ring(g,gold,0,4,0,.56,.11,'metal');oval(g,cyan,0,4,0,.34,.34,.34,'lit')
 }
 for(let j=0;j<12;j++){
  const a=j*pi/6,orb=group(scene)
  box(orb,gold,0,0,0,.43,.43,.43,'metal')
  ring(orb,pink,0,0,0,.55,.035,'lit')
  animate(orb,t=>{orb.position.set(x+14*sin(a-t*.23),9+2*cos(2*a+t),z+14*cos(a-t*.23));orb.rotation.y=a+2*t})
 }
 return column
}
export function habitat(A,s,d){
 const {scene,animate,rod,ring,oval,box}=A
 trench(A,s)
 const [x,z]=d.exit,gate=group(scene,x,0,z)
 if(s===1){
  chart(A,d)
  arch(A,0,-8,1.04);arch(A,0,z,1.35)
  for(const [a,b] of [[-5,2],[5,-4],[-5,-15],[7,-23],[-7,-28]]){
   reef(A,scene,a,0,b,1.32,35+b)
   reef(A,scene,a+1,.04,b-1,.91,38+b)
  }
  for(let i=0;i<12;i++){
   const lantern=group(scene)
   oval(lantern,lemon,0,0,0,.17,.21,.17,'lit')
   ring(lantern,coral,0,0,0,.27,.04)
   animate(lantern,t=>{lantern.position.set(3*sin(i),4.5+1.2*sin(t+i),-i*2.7);lantern.rotation.y=t+i})
  }
 }else if(s===2){
  salvageRig(A)
  wreck(A,-1,-26,.12)
  wreck(A,-16,-7,pi/2)
  const crate=group(scene,1,-.25,-14)
  for(let j=-2;j<=2;j++)box(crate,bronze,j*.37,.58,0,.35,1.12,1)
  for(let d of [-1,1])box(crate,gold,.65*d,.58,0,.15,1.16,1.04)
  for(let j=0;j<24;j++)oval(crate,lemon,sin(j)*.79,1.21+.2*cos(j*.5),cos(j)*.42,.15,.09,.15,'metal')
  tentacle(A,scene,5,-22,1);gate.rotation.y=pi
 }else{
  clockwork(A,vortex(A,0,-12))
  for(let j=0;j<15;j++){
   const b=(j+.5)*tau/15,p=group(scene,17*sin(b),0,-12+17*cos(b))
   const h=2+3*cos(j)**2
   A.rock(p,0x55207c,0,0,0,1.48,h,1.61)
   reef(A,p,0,h*.9,0,1,j+33)
   for(let k=0;k<4;k++)A.drum(p,k%2?0x346ace:0xc738ff,.8*sin(k),h+.8,.77*cos(k),.36,1.75+k*.65,'metal',.03,5).rotation.z=sin(k)*.4
  }
 }
 const iris=group(gate,0,1.9)
 for(let j=0;j<3;j++)ring(gate,[gold,teal,cyan][j],0,1.9,0,2.15-j*.15,.1,j===2?'lit':'metal')
 for(let j=-4;j<=4;j++)rod(iris,j%2?pink:gold,[j*.39,-1.71,0],[j*.39,1.71,0],.064,'lit')
 let lift=0
 animate(iris,(t,dt)=>{lift=Math.min(1,lift+dt*(gate.open?1.12:0));iris.position.y=1.9+lift*4})
 return gate
}
export function apparatus(A,parent,s,i,label){
 const {scene,animate,oval,drum,ring,box,sign,rod,tube}=A,g=group(parent)
 const accent=[teal,jade,bronze,violet][s]
 for(let j=0;j<4;j++)drum(g,[navy,gold,accent,navy][j],0,j*.17,0,1.04-.13*j,.18,'metal',j===2?.65:1,12)
 sign(g,'0'+(i+1)+'  /  '+label.toUpperCase(),0,.57,.86,1.43,.296)
 const rim=ring(g,lemon,0,1.51,-.23,.9,.037,'lit')
 rim.userData.moving=true
 instrument(A,g,s,i,accent)
 animate(rim,t=>{
  rim.material=A.paint(g.powered?cyan:g.active?lemon:navy,'lit')
  rim.scale.setScalar(1.14+Number(!!g.active)*.05*sin(t*4))
 })
 return g
}
