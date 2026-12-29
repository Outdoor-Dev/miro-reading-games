import {iris,disc,enamelBatch,smooth} from './scenery.js'
import * as T from './assets/three.js'
import {box,lump,mesh,cyl,plate,group,glow,pool,label,bake,mat,pi,tau,canvas} from './model.js'
import {origin} from './expedition.js'
import {sentry} from './barricade.js'
import {alien} from './alien.js'
import {chamber} from './labArt.js'
const night='!#18132e',steel='!#474977',aqua='!#4affff',red='!#ff3666',gold='!#ffcc25',green='!#80ff89'
const ring=(p,c,x,y,z,r,w=.09)=>mesh(p,new T.TorusGeometry(r,w,7,44),c,x,y,z)
export function launchArt(){
 const {scene,root}=chamber(origin,'#261550'),fixed=group(root)
 const sky=canvas(1024,512,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,h*.56)
   ;['#060827','#140c41','#301664','#b7319f','#ff9450'].forEach((col,i)=>g.addColorStop(i/4,col))
   c.fillStyle=g;c.fillRect(0,0,w,h)
   for(let i=0;i<860;i++){
     c.fillStyle=i%3?'#f2e8ff':'#83fbff';c.fillRect(i*211.3%w,(Math.cos(i*14)+1)*124,1.1,1.1)
   }
 })
 mesh(root,new T.SphereGeometry(103,40,24),new T.MeshBasicMaterial({side:T.BackSide,map:sky}),0,0,-183)
 lump(fixed,'!#fff481',-32,23,-245,12,12,12);glow(fixed,'#f978ff',-32,23,-245,42,.9)
 for(let i=0;i<42;i++){
   const x=Math.cos(i*2.4),z=Math.sin(i*2.4)
   lump(fixed,i%2?'#704c75':'#a44c65',45*x,-2,45*z-183,7,8+i%8,7)
 }
 box(fixed,night,0,-.38,-183,98,1,100)
 box(fixed,steel,0,.52,-162,17.4,.93,17)
 for(let j=-8;j<=8;j++){
   box(fixed,night,j,1,-162,.067,.036,16.8)
   box(fixed,night,0,1,j-162,17,.035,.067)
   box(fixed,gold,j,1.04,-168.4,.54,.026,.43).rotation.y=.54
 }
 for(const d of [-1,1]){
   box(fixed,night,d*8.63,1.31,-162,.31,.55,17)
   box(fixed,aqua,d*8.63,1.6,-162,.23,.09,17)
   for(const z of [158,166,181,198]){
     box(fixed,steel,d*11,3.65,-z,1.3,7.5,1.3)
     for(let j=0;j<5;j++)box(fixed,night,11*d,1+j*1.38,-z,1.58,.36,1.58)
     box(fixed,red,11*d,7.52,-z,1.21,.29,1.21);glow(fixed,'#ff3366',11*d,7.8,-z,3)
   }
   for(let j=0;j<11;j++){
     box(fixed,steel,d*17,1.8,-158-j*5,8,3.6,4.92)
     for(let i=0;i<4;i++)box(fixed,i%3?gold:aqua,d*12.94,2.68,-158-j*5-i,.14,.65,.68)
   }
 }
 box(fixed,night,0,1.3,-154.23,17,.65,.3)
 cyl(fixed,steel,0,.33,-185,10,.48)
 for(const r of [8,9.4])ring(fixed,aqua,0,.6,-185,r).rotation.x=pi/2
 const ship=group(root,0,0,-185),frame=group(ship),pilot=alien()
 ship.add(pilot.root);pilot.root.position.set(.32,5.85,5.27)
 const aura=glow(ship,'#69fcff',0,4.5,0,29,.36)
 cyl(frame,night,0,3.32,0,8.3,1.78,3.91,36)
 cyl(frame,aqua,0,4.34,0,8.28,.26,8.28,36)
 cyl(frame,'#675cbc',0,5.12,0,4.39,1.34,8.27,36)
 lump(frame,'#214087',0,5.42,0,4.72,3.12,4.31)
 for(let j=0;j<22;j++){
   const a=j*tau/22
   cyl(frame,j%3?gold:red,6.14*Math.sin(a),3.26,6.14*Math.cos(a),.49,.35)
 }
 plate(frame,night,0,7.08,4.1,5.51,3.57,.62,.89)
 ring(frame,aqua,0,7.08,4.64,1.84)
 const jets=group(ship)
 for(let j=-2;j<=2;j++){
   cyl(frame,steel,j*1.67,2.43,0,.78,.56)
   cyl(jets,aqua,j*1.67,-1.6,0,.65,3.2,.11)
   glow(jets,'#33cfff',j*1.67,-1,0,4.6)
 }
 jets.position.y=2.27
 bake(frame)
 const powerUp=spaceport(root,ship)
 const animateBoss=sentry(root)
 for(const d of [-1,1])for(let j=0;j<15;j++){
   box(fixed,aqua,d*5,1.04,-154.6-j,.14,.04,.63)
   box(fixed,gold,d*1.9,1.04,-154.6-j,.09,.04,.45)
 }
 bake(fixed)
 return {scene,ship,pilot,jets,aura,root,powerUp,animate(state){
   const {clock:t,lane,phase,fraction:f,burst}=state
   const charge=1.5*(phase+(burst?smooth(1-burst/(state.last?2.5:.78)):0))
   powerUp(t,charge)
   pilot.pose(0,true,t+2)
   ship.position.y=1.25+(1-smooth((charge-7.5)/1.5))*(1.35+.21*Math.sin(t*2)+charge*.73)
   jets.scale.y=.25+charge*.058+.07*Math.sin(t*16)
   aura.material.opacity= .24+.044*charge+.09*Math.sin(t*3)
   animateBoss(state)
 }}
}

// Three banks of boarding clamps release as the shield powers up.
function spaceport(root,ship){
 const fixed=group(root),hull=group(ship),clamps=[],banks=[]
 const violet='#7254cb',shell='#494e92',orange='#fc8239'
 iris(fixed,-151.7,2.78,'DECK','#69faff',3.66)
 box(fixed,night,0,3.24,-151,18,7,.84)
 box(fixed,shell,0,.6,-152.8,17,.7,3)
 for(const d of [-1,1]){
   for(let k=0;k<4;k++){
     const x=d*(3.67+k*1.44)
     box(fixed,shell,x,3.33,-152,1.27,6.51,1.2)
     for(let j=0;j<4;j++)box(fixed,j===3?aqua:violet,x,2+j*.98,-152.66,1,.73,.21)
   }
   for(let i=0;i<6;i++){
     const z=-150-i*12,h=8+(i*7%9)
     cyl(fixed,shell,d*24,h*.5,z,3.4,h,4.3,7)
     cyl(fixed,night,d*24,h,z,4.03,2.6,3.53,7)
     for(let j=0;j<3;j++)cyl(fixed,j===2?gold:violet,d*24,h-.61+j*.65,z,4,.35,4,7)
     cyl(fixed,steel,d*24,h+2,z,.07,4)
     lump(fixed,red,d*24,h+4,z,.2,.23,.2)
   }
   for(const z of [-187,-197]){
     const mast=group(fixed,d*13.5,0,z)
     for(const a of [-1,1])box(mast,orange,a*1.66,9,0,.39,18,.69)
     for(let j=0;j<6;j++){
       box(mast,shell,0,1.5+j*3,0,.51,4.42,.55).rotation.z=j%2?.83:-.83
       box(mast,night,0,j*3,0,4.24,.57,1.23)
       box(mast,aqua,0,j*3,.65,3.77,.13,.13)
     }
     box(mast,orange,0,18,0,4.52,1.05,1.73)
     glow(mast,'#ff9258',0,18,.94,4)
   }
   for(let i=0;i<3;i++){
     const arm=group(root,d*13,0,-181-i*4)
     box(arm,orange,-d*2.42,4,0,7.5,.91,1.16)
     box(arm,night,-d*5.76,4.24,0,1.69,2.94,1.44)
     for(let j=0;j<3;j++)box(arm,gold,-d*5.76,3.45+j*.72,.75,1.1,.38,.09)
     box(arm,shell,-d*1.55,6,0,.67,5.2,.73).rotation.z=d*.79
     enamelBatch(arm);clamps.push({arm,d,i})
   }
   for(let j=0;j<4;j++){
     const nacelle=group(hull,d*(4.8+j*.65),4.89,3.4-j*.78)
     nacelle.rotation.z=-d*.22
     box(nacelle,violet,0,0,0,1.23,.98,2.65)
     box(nacelle,aqua,0,0,1.34,.77,.52,.09)
   }
   for(let j=0;j<3;j++){
     ring(hull,j===1?aqua:shell,d*3.83,6.1,2.47+j*.26,1.14,.16,12)
   }
   disc(hull,night,d*3.83,6.1,2.75,1.14,.42)
   disc(hull,gold,d*3.83,6.1,3.04,.64,.11)
 }
 for(let j=0;j<9;j++){
   const port=group(root,(j-4)*1.63,1.66,-175.2)
   box(fixed,night,port.position.x,1.16,-175.45,1.59,2.18,.96)
   box(port,aqua,0,0,.35,1.26,.59,.16)
   banks.push(port)
 }
 const lift=group(root,0,1,-185)
 for(let i=0;i<27;i++){
   const a=tau*i/27
   lump(lift,i%3?aqua:gold,Math.sin(a)*8,Math.sin(i)*.47,Math.cos(a)*8,.077,.38,.077)
 }
 enamelBatch(fixed);enamelBatch(hull);enamelBatch(lift)
 return (t,power)=>{
   clamps.forEach(({arm,d,i})=>arm.position.x=d*(13+5*smooth((power-2-i*3))))
   banks.forEach((g,i)=>g.visible=power>=i+.48)
   lift.visible=power>0
   lift.position.y=1+power*.15+.34*Math.sin(4*t)
   lift.rotation.y=t*(.33+power*.095)
 }
}
