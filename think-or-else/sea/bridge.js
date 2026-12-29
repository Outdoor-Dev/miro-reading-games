import {bridgeWork} from './operations.js'
import {T,pi,tau,group,sin,cos,gold,lemon,coral,teal,navy,cyan} from './art.js'
export const brass=0xc06818
export function hatch(A,p,x,y,z,rot=0){
 const {ring,box,drum,rod,sign,animate}=A,g=group(p,x,y,z)
 g.rotation.y=rot
 const rotor=group(g)
 for(let i=0;i<3;i++)ring(g,[navy,gold,cyan][i],0,0,i*.12,1.85-i*.11,[.34,.24,.054][i],i===2?'lit':'metal')
 for(let i=0;i<16;i++){
  const a=i*tau/16
  box(g,i%2?brass:teal,1.94*sin(a),1.94*cos(a),.19,.29,.27,.24,'metal').rotation.z=-a
 }
 const door=drum(rotor,teal,0,0,0,1.64,.23,'metal')
 door.rotation.x=pi/2
 ring(rotor,navy,0,0,.13,.79,.16);ring(rotor,coral,0,0,.22,.72,.096)
 for(let j=0;j<6;j++)rod(rotor,gold,[0,0,.2],[.8*sin(j*pi/3),.8*cos(j*pi/3),.21],.07,'metal')
 drum(rotor,gold,0,0,.25,.27,.25,'metal').rotation.x=pi/2
 sign(g,'DIVE LOCK',0,1.57,.49,1.65,.34)
 let raise=0
 animate(rotor,(t,dt)=>{if(g.open)raise=Math.min(1,raise+dt*.75);rotor.rotation.z=raise*2.6;rotor.position.y=raise**2*3.7})
 return g
}
export function bridge(A){
 const {scene,box,drum,ring,rod,oval,plane,texture,sign,tube,animate}=A
 const deck=texture(1536,1536,(c,w,h)=>{
  c.translate(w/2,h/2);c.fillStyle='#101635';c.fillRect(-768,-768,w,h)
  function band(r,s,color){c.strokeStyle=color;c.lineWidth=s;c.beginPath();c.arc(0,0,r,0,tau);c.stroke()}
  for(let i=0;i<40;i++){
   c.rotate(tau/40)
   for(const [r,r2] of [[170,380],[384,552],[556,754]]){
    c.beginPath();c.arc(0,0,r,.003,.153);c.arc(0,0,r2,.153,.003,true);c.closePath()
    const grad=c.createLinearGradient(r,0,r2,0)
    grad.addColorStop(0,'#124062');grad.addColorStop(.7,i%2?'#247e8d':'#216b86');grad.addColorStop(1,'#132347')
    c.fillStyle=grad;c.fill();c.strokeStyle='#101438';c.lineWidth=2;c.stroke()
    c.fillStyle='#56a4b8';c.fillRect(r+12,r*.028,5,5)
    for(let j=0;j<7;j++){c.fillStyle='#09223b';c.fillRect(r+25+j*8,r*.041,4,19)}
   }
   c.fillStyle='#ffe47b';c.fillRect(500,-2,i%5?14:32,4)
   c.fillStyle='#30faff';c.fillRect(595,-5,38,10)
  }
  for(const r of [175,379,546,721]){band(r,16,'#08112e');band(r,8,'#df7621');band(r-3,2,'#ffe367')}
  band(142,2,'#2ed6e7');band(68,6,'#356b92')
  for(let i=0;i<8;i++){
   c.rotate(pi/4);c.beginPath();c.moveTo(0,-(i%2?148:112));c.lineTo(-27,-24);c.lineTo(0,-38);c.lineTo(27,-24)
   c.closePath();c.fillStyle=i%2?'#ffb522':'#34daca';c.fill()
  }
 })
 plane(scene,deck,0,.003,0,16.65,16.65,true).rotation.x=-pi/2
 drum(scene,navy,0,-.21,0,8.58,.4,'',1,72)
 const horizontal=(c,r,y,d,k='metal')=>{let o=ring(scene,c,0,y,0,r,d,k);o.rotation.x=pi/2;return o}
 for(const [h,s,c] of [[.02,.27,brass],[.33,.25,teal],[.57,.16,gold],[.71,.057,lemon],[5.48,.16,lemon],[5.72,.33,gold],[6.04,.36,coral],[6.3,.33,navy]]){
  horizontal(c,8.08,h,s,c===lemon?'lit':'metal')
 }
 for(const [r,h,c,d] of [[7.64,.72,navy,.051],[7.64,.83,gold,.051],[6.88,6.27,cyan,.07],[6.9,6.51,teal,.31],[5.17,6.98,brass,.32],[4.9,6.89,lemon,.105],[3,7.34,teal,.25],[2.7,7.21,cyan,.083],[2.3,7.24,gold,.18]])horizontal(c,r,h,d,c===cyan||c===lemon?'lit':'metal')
 for(let i=0;i<10;i++){
  const a=(i+.5)*tau/10,g=group(scene)
  g.rotation.y=a
  // Porthole ribs arch overhead. The ceiling skylight stays open to the sun.
  for(const [c,d,r] of [[navy,-8.23,.365],[gold,-8.01,.306],[brass,-7.84,.205],[teal,-7.74,.139]]){
   tube(g,c,[[0,.04,d+.52],[0,.97,d],[0,3.24,d-.25],[0,4.94,d],[0,5.81,d+.51],[0,6.49,d+1.68],[0,7.29,d+5.6]],r)
  }
  for(let k=0;k<9;k++){
   const y=1+k*.5,z=-7.57-.27*sin(pi*k/8)
   oval(g,k===5?cyan:gold,0,y,z,.067,.07,.057,'metal')
  }
  for(const h of [.81,4.99,5.34]){
   box(g,navy,0,h,-7.93,.63,.15,.69)
   box(g,gold,0,h+.075,-7.92,.69,.086,.73,'metal')
  }
  const f=group(g);f.rotation.y=pi/10
  const panel=drum(f,teal,0,6.98,-6.45,.48,.48,'metal')
  for(const [r,c,h] of [[.55,navy,6.57],[.48,coral,6.42],[.41,gold,6.3],[.34,lemon,6.24]])drum(f,c,0,h,-6.32,r,.14,c===lemon?'lit':'metal')
  for(let j=0;j<5;j++){
   const b=group(f);b.rotation.y=(j-2)*.119
   box(b,j%2?0x14a6ab:teal,0,.35,-8.06,.88,.46,.32,'metal')
   box(b,navy,0,.35,-7.88,.62,.29,.06)
   for(let u=-2;u<=2;u++)box(b,cyan,u*.107,.35,-7.84,.042,.16,.02,'lit')
   box(b,0x16345e,0,6.74,-6.08,.69,.13,2.52).rotation.x=.16
  }
 }
 // Twin aft equipment racks, pressure tanks and an actual exit wheel.
 for(const s of [-1,1]){
  const g=group(scene,s*3.6,0,5.87);g.rotation.y=pi+s*.46
  for(let j=-1;j<=1;j++){
   const x=j*.66,c=[coral,cyan,0xffaf14][j+1]
   drum(g,c,x,1.25,0,.29,1.97,'metal')
   oval(g,c,x,2.21,0,.29,.26,.29)
   for(const y of [.48,1.68,2.19])drum(g,navy,x,y,0,.31,.095)
   tube(g,gold,[[x,2.36,0],[x,2.78,0],[x+.27,3.16,0],[x+.6,3.45,-.5]],.065)
  }
  sign(g,s===1?'O₂   /   01':'AUX   /   02',0,1.26,.34,1.79,.33)
 }
 return hatch(A,scene,0,1.36,7.27,pi)
}
export function machine(A,root,i,title,color){
 const {box,rod,ring,tube,drum,oval,sign,texture,plane,animate}=A
 const g=group(root),screen=group(g,0,1.27,0),lamp=group(g,0,0,0)
 const metal='metal',lit='lit'
 const dial=(p,c,x,y,z,r,h,k=metal)=>{const m=drum(p,c,x,y,z,r,h,k,1,32);m.rotation.x=pi/2;return m}
 screen.rotation.x=-.26
 for(const [h,r,d,c] of [[.07,1.16,.14,navy],[.17,1.08,.1,brass],[.26,1,.11,gold],[.41,.87,.23,teal],[.68,.75,.46,0x16375a],[.85,.92,.12,coral]]){
  drum(g,c,0,h,0,r,d,metal).scale.z*=.72
 }
 for(let j=-4;j<=4;j++)box(g,j%2?gold:cyan,j*.16,.59,.52-j*j*.014,.055,.28,.06,j%2?metal:lit)
 for(let s of [-1,1]){
  tube(g,s>0?gold:coral,[[s*.53,.2,.26],[s*.94,.55,.28],[s*.96,1.14,.12],[s*.71,1.54,.02]],.108)
  for(let y of [.94,1.32])drum(g,navy,s*.91,y,.12,.131,.093)
  box(screen,brass,s*.61,0,0,.5,.78,.44,metal)
  box(screen,color,s*.62,0,.18,.4,.68,.17,metal)
  for(let j=0;j<3;j++){
   dial(screen,navy,s*.701,.21-.2*j,.26,.093,.07)
   dial(screen,[lemon,cyan,coral][j],s*.701,.21-.2*j,.31,.067,.07,lit)
  }
  box(g,teal,s*.74,.95,.36,.45,.13,.67,metal)
  rod(g,navy,[s*.73,1,.5],[s*.73,1.21,.42],.036)
  oval(g,coral,s*.73,1.22,.42,.088,.082,.088,metal)
 }
 for(const [r,z,c] of [[.66,0,navy],[.616,.076,gold],[.55,.12,brass],[.5,.18,navy]])dial(screen,c,0,0,z,r,.19)
 for(let j=0;j<16;j++)oval(screen,j%4?navy:lemon,.57*sin(j*pi/8),.57*cos(j*pi/8),.207,.029)
 const glass=texture(256,256,(c,w,h)=>{
  c.translate(128,128);c.fillStyle='#04213c';c.fillRect(-128,-128,256,256)
  c.strokeStyle='#127568';c.lineWidth=1
  for(let j=-5;j<=5;j++){c.strokeRect(-128,j*24,256,1);c.strokeRect(j*24,-128,1,256)}
  c.strokeStyle='#53ffc1';c.lineWidth=3
  for(let j=1;j<=4;j++){c.beginPath();c.arc(0,0,j*30,0,tau);c.stroke()}
  c.fillStyle='#00896b';c.beginPath();c.moveTo(0,0);c.arc(0,0,117,-1,0);c.fill()
  c.fillStyle='#bcff69';c.fillRect(0,-2,120,4)
  for(const [x,y] of [[27,-61],[-71,0],[64,44]]){c.beginPath();c.arc(x,y,7,0,tau);c.fill()}
 })
 const face=group(screen,0,0,.282)
 let part=group(face)
 if(!i){
  const m=new T.Mesh(new T.CircleGeometry(.484,48),new T.MeshBasicMaterial({map:glass}));part.add(m)
 }else{
  for(let j=0;j<24;j++)box(face,j%3?teal:lemon,.43*sin(j*pi/12),.43*cos(j*pi/12),0,.022,.058,.04,lit).rotation.z=-j*pi/12
  if(i===1){
   ring(part,i===1?coral:gold,0,0,.12,.335,.065,metal)
   for(let j=0;j<6;j++)rod(part,gold,[0,0,.12],[.32*sin(j*pi/3),.32*cos(j*pi/3),.12],.034)
   dial(part,teal,0,0,.14,.125,.13)
  }else if(i===4){
   for(let j=0;j<3;j++)box(face,[cyan,lemon,coral][j],-.27+j*.27,.263,.02,.19,.09,.039,lit)
   rod(part,lemon,[0,-.13,.131],[0,.377,.131],.082,metal,.12)
   dial(part,coral,0,0,.126,.089,.11)
  }else if(i===2){
   for(let j=0;j<5;j++){
    const b=group(part);b.rotation.z=j*tau/5
    oval(b,cyan,.11,.18,.07,.104,.212,.049,metal).rotation.z=.52
   }
   dial(part,coral,0,0,.13,.096,.11)
  }else{
   box(part,coral,0,.13,.08,.044,.51,.05,lit)
   dial(part,gold,0,0,.095,.094,.12)
   if(i===3)for(let j=0;j<4;j++)box(face,cyan,0,0,.02,.73,.021,.01,lit).rotation.z=j*pi/4
  }
 }
 sign(g,String(i+1).padStart(2,'0')+'  /  '+title,0,.84,.735,1.37,.264)
 if(i===1||i===4){
  for(let side of [-1,1]){
   const reservoir=group(g,side*1.06,0,-.18)
   drum(reservoir,navy,0,.92,0,.207,1.69,metal)
   for(let j=0;j<8;j++){
    const gauge=drum(reservoir,teal,0,.41+.155*j,0,.214,.116,lit)
    animate(gauge,t=>gauge.material=A.paint(j<(g.powered?8:g.dial==null?1:g.dial*8)?cyan:teal,lit))
   }
   for(let y of [.235,1.68])drum(reservoir,gold,0,y,0,.235,.12,metal)
  }
 }
 if(i===2){
  for(let side of [-1,1]){
   const piston=group(g,side*.95,0,-.19)
   drum(piston,gold,0,1.25,0,.137,1.08,metal)
   drum(piston,navy,0,1.75,0,.19,.19,metal)
   animate(piston,t=>piston.position.y=g.powered?.21*side*sin(t*8):0)
  }
 }
 const arc=ring(screen,lemon,0,0,.236,.635,.023,lit)
 arc.userData.moving=true
 bridgeWork(A,g,i)
 let spin=0
 animate(part,(t,dt)=>{
  const speed=g.powered?[3,1.2,5,.8,1.6,.32][i]:!i?.51:.06
  spin+=speed*dt
  part.rotation.z=g.dial!=null&&!g.powered?1.3-2.6*g.dial:i===5?(g.powered?-1.06:1.2)+.04*sin(t*3) :i===4?g.powered?0:1.23:i===3&&g.powered?0:-spin
  arc.material=A.paint(g.powered?cyan:g.active?lemon:0x533154,lit)
  if(g.active)arc.scale.setScalar(.64+.018*sin(t*4))
 })
 return g
}
