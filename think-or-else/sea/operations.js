import {T,group,pi,tau,sin,cos,gold,cyan,navy,coral,teal,lemon} from './art.js'
const pink=0xff2986,bronze=0xc05329,green=0x07efa9,wood=0x863044
const clamp=n=>Math.min(1,Math.max(0,n))
function rope(A,p,a,b,color=gold,r=.044){
 const v=new T.Vector3(),up=new T.Vector3(0,1,0)
 const o=A.drum(p,color,0,0,0,r,1,'metal',1,8)
 o.userData.moving=true
 return ()=>{
  v.subVectors(b,a)
  o.position.copy(a).addScaledVector(v,.5)
  o.scale.y=v.length();o.quaternion.setFromUnitVectors(up,v.normalize())
 }
}
export function pulse(A,p,color,delay,span,max,trigger){
 const o=A.ring(p,color,0,0,0,1,.018,'lit')
 o.rotation.x=-pi/2
 let elapsed=-delay
 A.animate(o,(t,dt)=>{
  if(trigger())elapsed+=dt
  const u=elapsed/span
  o.visible=u>0&&u<1
  if(o.visible){o.scale.setScalar(.24+max*u);o.position.y=.42+1.3*u}
 })
}
export function bridgeWork(A,g,i){
 const {box,ring,rod,oval,drum,animate}=A
 let rise=0
 const frame=group(g,0,1.53,-.34)
 const lights=[]
 if(i===0){
  for(let k=0;k<3;k++)pulse(A,g,cyan,k*.39,1.85,19,()=>g.powered)
  for(let j=-1;j<=1;j++){
   const echo=group(frame,j*.76,.45,-3.25)
   oval(echo,gold,0,0,0,.31,.12,.14,'lit')
   box(echo,lemon,0,.135,0,.18,.16,.13,'lit')
   animate(echo,t=>{echo.visible=!!g.powered;echo.position.y=.48+.42*rise+.06*sin(t*2+j)})
  }
 }else if(i===1){
  for(const d of [-1,1]){
   const tank=group(frame,d*.67,0,-.27)
   for(let j=0;j<4;j++)rod(tank,gold,[.36*cos(j*pi/2),-.45,.36*sin(j*pi/2)],[.36*cos(j*pi/2),1.45,.36*sin(j*pi/2)],.044)
   for(const y of [-.44,1.43])drum(tank,teal,0,y,0,.446,.17,'metal')
   const fill=drum(tank,0x0de7ff,0,0,0,.337,.5,'lit')
   const piston=drum(tank,coral,0,0,0,.39,.13,'metal')
   animate(fill,t=>{
    fill.scale.y=.24+1.34*(g.powered?.5:(g.dial??.1)*d+(d<0?1:0))
    fill.position.y=-.36+fill.scale.y*.5;piston.position.y=fill.scale.y-.36
   })
   piston.userData.moving=true
  }
 }else if(i===2){
  for(let j=0;j<9;j++){
   const d=j-4
   const m=box(frame,teal,d*.18,.83,0,.12,.66,.32)
   m.userData.moving=true;lights.push(m)
  }
 }else if(i===3){
  const rose=group(frame,0,.75)
  ring(rose,gold,0,0,0,.69,.071,'metal')
  for(let j=0;j<8;j++){
   const b=group(rose);b.rotation.z=j*pi/4
   rod(b,j%2?lemon:cyan,[0,0,0],[0,j%2?.39:.63,0],.128,'lit',.02,4)
  }
  A.sign(rose,'N',0,.71,.04,.28,.23)
  animate(rose,t=>rose.rotation.z=g.powered?0:g.dial!=null?g.dial*tau:sin(t)*.94)
 }else if(i===4){
  for(const d of [-1,1]){
   A.tube(frame,bronze,[[d*.9,-.52,0],[d*1.02,.76,0],[d*.57,1.06,0],[0,1,0]],.132)
   const lever=group(frame,0,.7,.14)
   rod(lever,lemon,[0,0,0],[d*.58,0,0],.062)
   oval(lever,coral,d*.58,0,0,.14)
   animate(lever,t=>lever.rotation.z=d*(rise*1.36-.53+(g.powered?0:g.dial||0)))
  }
 }else{
  for(let j=0;j<10;j++){
   const lamp=box(frame,teal,-.6+j*.136,.87,0,.106,.4+.1*j,.26)
   lamp.userData.moving=true;lights.push(lamp)
  }
 }
 A.batch(frame)
 animate(frame,(t,dt)=>{
  if(g.powered)rise=clamp(rise+dt*1.26)
  lights.forEach((m,j)=>{
   const v=g.powered?rise:g.dial??0
   m.material=A.paint(v*lights.length>j?(i===2?gold:cyan):navy,'lit')
   m.position.y=.84+(i===2&&g.powered?.19*sin(j+t*7):0)
  })
 })
}
export function instrument(A,g,s,i,accent){
 const {ring,oval,box,drum,rod,animate,tube}=A
 const axis=group(g,0,1.56),bits=[]
 let progress=0
 const hook=p=>tube(p,gold,[[0,.9,0],[0,.21,0],[-.28,-.33,0],[0,-.68,0],[.47,-.52,0],[.55,-.14,0]],.113)
 const disc=(p,color,x,y,z,r,h)=>{const m=drum(p,color,x,y,z,r,h,'metal');m.rotation.x=pi/2;return m}
 if(s===1){
  if(i===0){
   for(let d of [-1,1]){
    const jaw=group(axis,d*.31,0,0)
    drum(jaw,teal,0,0,0,.19,1.13,'metal')
    for(let k=-3;k<=3;k++)drum(jaw,cyan,0,k*.134,0,.207,.04,'lit')
    for(let k of [-1,1])oval(jaw,gold,0,k*.58,0,.216)
    bits.push(jaw)
   }
  }else if(i===1){
   box(axis,navy,0,0,0,1.87,1.21,.16)
   for(let j=-3;j<=3;j++)box(axis,teal,.23*j,0,.09,.018,1.13,.02,'lit')
   for(let j=-2;j<=2;j++)box(axis,teal,0,.23*j,.09,1.78,.018,.02,'lit')
   for(let k=0;k<6;k++)bits.push(oval(axis,gold,-.66+.266*k,.31*sin(k*2),.16,.092))
  }else if(i===2){
   for(let j=0;j<3;j++){
    const vane=group(axis,0,.46*j-.46)
    box(vane,[cyan,green,lemon][j],0,0,0,1.48,.11,.21,'metal')
    rod(vane,gold,[.46,0,0],[.98,0,0],.23,'metal',.01,5);bits.push(vane)
   }
  }else if(i===3){
   for(let j=0;j<3;j++)ring(axis,j===1?gold:cyan,0,0,0,.64+j*.1,.042,'metal').rotation.y=j*1.03
   rod(axis,coral,[0,-.54,0],[0,.59,0],.23,'metal',.015,5)
  }else if(i===4){
   for(let d of [-1,1])drum(axis,gold,0,.58*d,0,.52,.19,'metal')
   for(let k=0;k<8;k++)rod(axis,bronze,[.45*cos(k*pi/4),-.49,.45*sin(k*pi/4)],[.45*cos(k*pi/4),.49,.45*sin(k*pi/4)],.04)
   bits.push(oval(axis,cyan,0,0,0,.39,.44,.39,'lit'))
  }else{
   for(let j=-2;j<3;j++){
    drum(axis,navy,j*.34,0,0,.143,1.49,'metal')
    bits.push(drum(axis,green,j*.34,.12*j,0,.169,.185,'lit'))
   }
  }
  pulse(A,g,green,0,1,7,()=>g.powered)
 }else if(s===2){
  if(!i){hook(axis);ring(axis,bronze,0,.9,0,.18,.063)}
  if(i===1||i===4){
   for(let j of [-1,1])disc(axis,bronze,0,0,j*.22,.685,.17)
   for(let k=0;k<10;k++){
    const a=k*tau/10,b=group(axis);b.rotation.z=a
    box(b,gold,0,.7,.12,.18,.26,.46)
    oval(b,navy,0,.42,.32,.095)
   }
   disc(axis,teal,0,0,.3,.25,.22)
   if(i===4)rod(g,gold,[0,.76,.53],[.69,2.17,.53],.107)
  }
  if(i===2)for(let j of [-1,1]){
   drum(axis,bronze,j*.39,-.32,0,.31,.76,'metal')
   bits.push(drum(axis,cyan,j*.39,.18,0,.15,.89,'metal'))
  }
  if(i===3)for(let j=0;j<7;j++){
   const b=ring(axis,j%2?gold:bronze,0,j*.32-.81,0,.22,.068,'metal')
   b.rotation.y=j%2?1.15:0
  }
  if(i===5){
   for(let d of [-1,1])tube(axis,bronze,[[0,-.85,0],[d*.54,-.5,0],[d*.56,.33,0]],.062)
   bits.push(oval(axis,coral,0,.31,0,.62,.75,.62))
  }
 }else{
  if(i===0)for(let j=0;j<4;j++)bits.push(ring(axis,j%2?pink:cyan,0,0,0,.22+.164*j,.04,'lit'))
  if(i===1)for(let k=0;k<3;k++){
   const orbit=group(axis);orbit.rotation.z=k*pi/3
   ring(orbit,gold,0,0,0,.74,.031).scale.x=.46
   oval(orbit,[cyan,pink,lemon][k],0,.74,0,.14,.14,.14,'lit')
  }
  if(i===2)for(let k=0;k<12;k++){
   const arc=group(axis);arc.rotation.z=k*pi/6
   box(arc,k%2?cyan:pink,0,.45,0,.11,.51,.13,'lit').rotation.z=.58
  }
  if(i===3)for(let d of [-1,1]){
   drum(axis,gold,0,.73*d,0,.57,.1,'metal')
   const m=drum(axis,d<0?cyan:pink,0,d*.34,0,.45,.63,'lit',.1,18)
   if(d>0)m.rotation.z=pi
  }
  if(i===4)for(let j=0;j<8;j++){
   const a=j*pi/4
   const b=box(axis,j%2?lemon:cyan,.59*sin(a),.59*cos(a),0,.32,.31,.26,'metal')
   b.rotation.z=-a;bits.push(b)
  }
  if(i===5)for(let k=0;k<3;k++){
   const b=group(axis);b.rotation.z=k*tau/3
   rod(b,cyan,[-.81,-.47,0],[.81,-.47,0],.056,'lit')
   oval(b,gold,0,.94,0,.176)
  }
 }
 for(const b of bits)b.userData.moving=true
 A.batch(axis)
 animate(axis,(t,dt)=>{
  if(g.powered)progress=clamp(progress+dt*.88)
  const v=g.dial??progress
  if(s===1){
   if(!i)bits.forEach((b,j)=>b.rotation.z=(j?1:-1)*(.09+.45*v))
   if(i===1)bits.forEach((b,j)=>b.material=A.paint(j<6*v?lemon:teal,'lit'))
   if(i===2)bits.forEach((b,j)=>b.position.x=.22*sin(t*(1+v*5)+j))
   if(i===3)axis.rotation.y=t*.36+v*pi
   if(i===4)bits[0].scale.setScalar(.21+.28*v+.041*sin(t*4))
   if(i===5)bits.forEach((b,j)=>b.position.y=-.59+1.16*v+.05*cos(t*2+j))
  }else if(s===2){
   if(!i||i===3)axis.position.y=1.56+v*.84
   if(i===1||i===4)axis.rotation.z=v*(i===1?10:-2.6)
   if(i===2)bits.forEach((b,j)=>b.position.y=.18+.32*sin(j*pi+t*(1+v*7)))
   if(i===5)bits[0].scale.setScalar(.35+.68*v)
  }else{
   if(i===0)bits.forEach((b,j)=>b.position.z=.25*sin(2*t+j)*(1-v))
   if(i===1||i===5)axis.rotation.y=t*(1-progress)+v*pi
   if(i===2)axis.rotation.z+=dt*(v*5-2)
   if(i===3)axis.rotation.z=v*pi
   if(i===4)bits.forEach((b,j)=>b.position.y=.59*cos(j*pi/4)+.37*(1-v)*sin(t*2+j))
  }
 })
}
export function chart(A,route){
 const {scene,animate,ring,rod,oval}=A
 const chart=group(scene,0,5.65,-30)
 const map=A.texture(512,320,c=>{
  c.fillStyle='#072446';c.fillRect(0,0,512,320)
  c.lineWidth=3;c.strokeStyle='#158592'
  for(let i=0;i<12;i++){c.strokeRect(0,i*32,512,32);c.strokeRect(i*48,0,48,320)}
  c.strokeStyle='#42d8c6'
  for(const [x,y] of [[40,90],[399,252],[188,29],[483,86]])for(let i=0;i<4;i++){
   c.beginPath();c.ellipse(x,y,27+i*16,14+i*9,.41,0,tau);c.stroke()
  }
 })
 A.plane(chart,map,0,0,0,6,3)
 A.sign(chart,'CORAL PASS',0,1.54,.03,2.2,.42)
 if(A.scanner){
  // Each of the six pearls powers one scan and lights one point on the map.
  const array=group(scene,0,4.36,-8)
  const scan=ring(array,cyan,0,0,0,1,.015,'lit')
  for(let j=0;j<6;j++){
   const a=(j-2.5)*.46
   const x=2.45*sin(a),y=2.42*cos(a)
   A.oval(array,navy,x,y,0,.239)
   ring(array,gold,x,y,.166,.184,.032,'metal')
   const bead=oval(array,0xd7fbff,x,y,.203,.15,.15,.115,'lit')
   animate(bead,t=>{
    bead.material=A.paint(j<A.progress?green:j===A.progress?0xffec91:0xd7fbff,'lit')
    bead.scale.setScalar(.145+(j===A.progress?.035*sin(t*4):0))
   })
  }
  animate(scan,t=>{
   const phase=(t*.54)%1
   scan.visible=A.progress<6&&phase<.78
   scan.scale.setScalar(.17+3*phase);scan.position.z=.1-8*phase
  })
 }
 let prev
 route.points.forEach(([x,z],i)=>{
  const g=group(chart),p=[(-z-15)*.21,x*.144,.08]
  oval(g,gold,...p,.106,.106,.08,'lit')
  if(prev)rod(g,cyan,prev,p,.037,'lit')
  prev=p
  animate(g,t=>g.visible=A.progress>i)
  const buoy=group(scene,x,route.heights[i]+2.7,z)
  ring(buoy,green,0,0,0,.48,.047,'lit').rotation.x=pi/2
  oval(buoy,gold,0,0,0,.218,.34,.218,'lit')
  animate(buoy,t=>{buoy.visible=A.progress>i;buoy.position.y=route.heights[i]+3.18+.18*sin(t*2+i)})
 })
}
export function salvageRig(A){
 const {scene,rod,ring,box,drum,oval,animate,tube}=A
 // Broken forecastle straddles the swim-through hold. A lifting beam spans the breach.
 const x=0,z=-12,rig=group(scene,x,0,z)
 for(let j=0;j<3;j++)for(let d of [-1,1]){
  const side=group(rig,d*2.04,0,1-j*1.62)
  for(let k=0;k<6;k++)box(side,k%2?wood:bronze,d*k*.048,.35+.58*k,0,.29,.52,1.59,'reef')
  rod(side,navy,[0,.05,.58],[d*.44,3.71,.58],.143)
  ring(side,gold,.31*d,2.18,0,.44,.084).rotation.y=pi/2
  if(j===1)rod(side,bronze,[.33*d,2.6,0],[.85*d,8.51,0],.18)
  if(!j)A.sign(side,'✦',0,3.12,.86,.67,.68)
 }
 box(rig,wood,0,8.31,-.62,6.62,.45,.59)
 for(let j=-5;j<=5;j++)box(rig,j%2?bronze:wood,j*.434,3.62,-.63,.418,.19,4.85)
 for(const d of [-1,1]){
  tube(rig,navy,[[d*2.89,8.42,-.5],[d*4.2,6.21,-3.5],[d*5,5,-11]],.051)
  rod(rig,gold,[d*2.71,8.31,-.45],[d*1.52,7.1,-.45],.106)
 }
 const wheel=group(rig,0,8,-.48)
 ring(wheel,gold,0,0,0,.57,.115,'metal')
 for(let k=0;k<4;k++)box(wheel,coral,0,0,0,1.14,.092,.103).rotation.z=k*pi/4
 const beam=group(rig,0,4,-.38)
 for(let k=-3;k<=3;k++)box(beam,k%2?bronze:wood,k*.584,0,0,.568,.72,1.27,'reef')
 for(const d of [-1,1]){
  box(beam,gold,d*1.49,0,0,.21,.85,1.39)
  rod(beam,navy,[d*1.51,.47,0],[0,1.33,0],.069)
 }
 const hook=group(rig,0,6.65,-.38);hook.userData.moving=true
 tube(hook,gold,[[0,.32,0],[0,0,0],[-.31,-.42,0],[0,-.68,0],[.39,-.44,0]],.102)
 const line=rope(A,rig,wheel.position,hook.position)
 const chain=group(rig,0,0,1.73)
 for(let j=0;j<14;j++)ring(chain,j%2?gold:bronze,-1.9+j*.29,1.86+.047*(j-6)**2,0,.18,.048).rotation.x=j%2?1.13:0
 const lift=group(beam)
 for(const d of [-1,1]){
  oval(lift,d>0?coral:gold,2*d,2.24,0,.796,1.12,.796)
  ring(lift,lemon,2*d,2.24,0,.79,.065).rotation.x=pi/2
  rod(lift,navy,[2*d,.28,0],[2*d,1.3,0],.052)
 }
 for(const o of [wheel,beam,chain,lift]){o.userData.moving=true}
 A.batch(rig)
 let phase=0
 for(let j=0;j<4;j++)pulse(A,rig,j%2?gold:cyan,.38*j,1.9,12,()=>A.progress===6)
 animate(rig,(t,dt)=>{
  const k=A.progress
  phase=Math.min(k,phase+dt*1.32)
  const step=j=>clamp(phase-j)
  wheel.rotation.z=step(1)*6+step(4)*2+step(5)*9
  beam.position.y=4+.18*step(2)+step(5)*1.44
  beam.rotation.z=.09*(1-step(4))*sin(t)
  hook.position.y=6.65-.73*step(0)+beam.position.y-4
  line()
  chain.position.y=1.83*step(3);chain.position.x=4*step(5)
  lift.visible=phase>5;lift.scale.setScalar(step(5))
 })
}
export function clockwork(A,column){
 const {scene,box,rod,ring,animate,oval}=A
 const frame=group(scene,0,10,-8.9),gears=[]
 // Separated sections of an astronomical clock return to their own pivots.
 for(let j=0;j<12;j++){
  const g=group(frame);g.rotation.z=j*pi/6
  const part=group(g)
  box(part,navy,0,0,0,2.15,.82,.4)
  box(part,j%3?cyan:gold,0,.36,.22,2.14,.091,.1,'lit')
  box(part,gold,0,0,.24,.142,.46,.091,'lit')
  if(j%3===0)A.sign(part,['XII','IX','VI','III'][j/3],0,0,.31,.84,.49)
  gears.push(part)
 }
 const hands=group(frame)
 rod(hands,gold,[0,0,.3],[0,3.65,.3],.14,'lit',.36)
 rod(hands,pink,[0,0,.27],[2,1.1,.27],.18,'lit',.24)
 oval(hands,lemon,0,0,.4,.28)
 const petals=[]
 for(let j=0;j<6;j++){
  const a=tau*j/6,g=group(scene,10.5*sin(a+.46),6,-12+10.5*cos(a+.46))
  for(let k=0;k<7;k++){
   const part=group(g)
   box(part,k%2?pink:navy,0,0,0,.54,.37,.54,'metal')
   ring(part,cyan,0,0,0,.33,.042,'lit')
   petals.push([part,j,k])
  }
 }
 for(let j=0;j<5;j++)pulse(A,group(scene,0,2,-12),j%2?cyan:gold,j*.34,1.83,20,()=>A.progress===6)
 let progress=0
 animate(frame,(t,dt)=>{
  progress=Math.min(A.progress,progress+dt*1.29)
  for(const [j,b] of gears.entries()){
   const scatter=1-clamp(progress-Math.floor(j/2))
   b.position.set(scatter*sin(t+j),4.5+scatter*(1.32+.89*sin(t*1.2+j)),scatter*1.69*cos(t+j))
   b.rotation.y=scatter*sin(t+j)
  }
  hands.rotation.z+=dt*(progress<5?1.42:-.43)
  frame.rotation.y=.23*sin(t*.4)*(1-progress/6)
  for(const [o,j,k] of petals){
   const lock=clamp(progress-j),a=k*tau/7+t*(1-lock)
   o.position.set(sin(a)*(1.11+lock),cos(a)*(1.11+lock)+lock*3.6,(1-lock)*2*sin(t+k))
   o.rotation.z=a
  }
  const final=clamp(progress-5)
  column.scale.set(1-.72*final,1+.4*final,1-.72*final)
  column.position.y=final*9
 })
}
