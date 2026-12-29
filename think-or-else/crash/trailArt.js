import * as T from './assets/three.js'
import {box,plate,cyl,group,tube,mesh,lump,glow,pool,mat,bake,label,face,canvas,range,pi,tau} from './model.js'
import {cactus} from './desert.js'
import {parts,plants,shelves,beams,hot,floor} from './trail.js'
import {projection} from './beams.js'
import {pass} from './canyon.js'

const ink='#24153f',iron='#57456e',ice='!#65fffd',rose='!#ff3275',gold='!#ffc847'
const ring=(p,c,r,w)=>mesh(p,new T.TorusGeometry(r,w,6,26),c)
function sign(p,x,y,z,text,w,color='#ffe655',angle=0){
 const g=group(p,x,y,z);g.rotation.y=angle
 plate(g,ink,0,0,0,w+.25,1,.18,.18)
 plate(g,'!'+color,0,0,.11,w+.1,.86,.04,.13)
 label(g,text,0,0,.14,w,.76,color,'#190f34','italic 900 73px sans-serif')
 return g
}
function mesa(p,x,z,r,h){
 const base=group(p,x,-4,z)
 base.rotation.y=range(-.28,.28)
 let last=0,radius=1.25
 for(const [t,k,color] of [[.34,1,'#53204f'],[.39,1.03,'#ef5455'],[.6,.85,'#9e324e'],[.63,.82,'#44104f'],[.78,.75,'#bd3950'],[.81,.77,'#ff9245'],[.97,.69,'#952c55'],[1,.72,'#ff744f']]){
   const y=(t+last)*h/2
   cyl(base,color,0,y,0,r*k,(t-last)*h,r*radius,7)
   last=t;radius=k
 }
 for(let i=0;i<6;i++){
   const a=i*tau/6,b=h*range(.28,.74)
   lump(base,'#98304a',Math.sin(a)*r*.8,b*.36,Math.cos(a)*r*.8,r*.53,b*.65,r*.48)
 }
}
function relic(p,i){
 const color='!'+parts[i].color
 if(!i){
   ring(p,color,.36,.122)
   for(let j=0;j<10;j++){
     const arm=group(p);arm.rotation.z=j*tau/10
     box(arm,'#ee7711',0,.5,0,.18,.19,.18)
     box(arm,gold,0,.5,.1,.145,.15,.03)
   }
   ring(p,ink,.216,.046)
 }else if(i===1){
   mesh(p,new T.OctahedronGeometry(.56),'#ff2474').scale.y=1.38
   mesh(p,new T.OctahedronGeometry(.575),new T.MeshBasicMaterial({color:'#ffcec8',wireframe:true})).scale.y=1.38
   ring(p,color,.61,.029).rotation.x=1.18
 }else{
   cyl(p,iron,0,0,0,.23,1)
   for(let k=-2;k<=2;k++)ring(p,color,.324,.068).position.y=k*.157
   for(const o of p.children.slice(1))o.rotation.x=1.45
   for(const d of [-1,1])cyl(p,'#ffa938',0,d*.48,0,.36,.09)
 }
 glow(p,parts[i].color,0,0,0,2.55,.55)
}
export function landscape(sky){
 const scene=new T.Scene(),root=group(scene,pass[0],0,pass[1])
 root.rotation.y=-pi/2
 const dome=sky.clone();root.add(dome);dome.position.set(7,0,-16)
 const rocks=group(root),gear=group(root)
 for(const d of [-1,1]){
   for(let i=0;i<17;i++)mesa(rocks,d*range(23,33),12-i*4,range(3,7),range(10,24))
   for(const s of [-3,2,7,12,17,22,27,32,37,42,47]){
     const far=s>=12&&s<=27
     const x=d*(far?20:10)
     mesa(rocks,x,-s,range(3.4,5),range(9,16))
     const foot=d*(far?16.3:5.9)
     cyl(rocks,'#853256',foot,-1.56,-s,1.24,3.2,2.15,8)
     cyl(rocks,'#ed724d',foot,.015,-s,1.12,.18,1.29,8)
     cactus(rocks,foot,-s,range(4.5,9),[])
   }
 }
 for(const d of [-1,1])for(let k=0;k<6;k++)mesa(rocks,10*k-24,d<0?-55:10,6,range(11,18))
 // Striated shelves above a luminescent river. Open water between the three banks.
 box(root,'!#03bcd4',0,-.57,-20,54,.11,70)
 const foam=group(root)
 for(let j=0;j<350;j++)box(foam,j%4?'!#35faff':'!#2989d9',range(-19,19),-.5,range(-51,8),range(.31,3),.01,range(.03,.14))
 bake(foam)
 const sand=canvas(512,512,(c,w,h)=>{
   c.fillStyle='#ff9766';c.fillRect(0,0,w,h)
   for(let i=0;i<3400;i++){
    const x=range(0,w),y=range(0,h),r=range(.5,6)
    c.fillStyle=i%2?'#9e305954':'#ffe18690'
    c.beginPath();c.moveTo(x,y);c.lineTo(x+r*2,y-r*.41);c.lineTo(x+r,y+r*.26);c.fill()
   }
   for(let j=0;j<13;j++){
    const x=range(0,w),y=range(0,h)
    c.strokeStyle='#a1314c5c';c.lineWidth=2
    c.beginPath();c.moveTo(x,y);c.lineTo(x+32,y-9);c.lineTo(x+18,y+1);c.lineTo(x+46,y-4);c.stroke()
   }
 })
 for(const [a,b,c,d,y] of shelves){
   const x=(c+d)/2,z=-(a+b)/2,w=d-c,l=b-a
   box(rocks,'#9a3c5f',x,y-1.3,z,w,2.52,l)
   box(rocks,'#f35a37',x,y-.2,z,w+.015,.28,l+.014)
   face(root,sand,x,y,z,w,l).rotation.x=-pi/2
   for(const side of [-1,1]){
    const edge=side<0?c:d
    if(floor((a+b)/2,edge+side*.1)==null){
     box(rocks,ink,edge,y-.055,z,.17,.15,l)
     for(let u=a+.5;u<b;u+=1.15){
      lump(rocks,'#bb4559',edge,y-.65,-u,.41,.62,.74)
      box(rocks,gold,edge,y+.024,-u,.118,.035,.63)
     }
    }
   }
   for(let k=0;k<w*l*.65;k++){
    const u=range(c+.15,d-.15),v=range(a,b)
    lump(rocks,k%2?'#bf4857':'#fc9451',u,y,-v,.082,.053,.13)
   }
 }
 for(const s of [5,9,30,32.15,35,38.95]){
   const y=floor(s,0)
   box(gear,ink,0,y-.1,-s,7,.23,.19)
   box(gear,ice,0,y+.022,-s,6.98,.043,.115)
   for(let k=-3;k<=3;k++)box(gear,ice,k,y-.105,.099-s,.63,.077,.05)
   pool(root,'#1cfaff',0,y+.036,-s,7,1.2,.47,true)
 }
 box(gear,ice,-9,1.54,-20.5,.145,.09,9)
 for(const [s,v,h] of plants){
   const y=floor(s,v),p=group(rocks,v,y,-s)
   cactus(p,0,0,h,[])
   pool(root,'#491543',v,y+.012,-s,2.8,1.62,.76)
   for(let i=0;i<9;i++)lump(p,i%2?'#da6c42':'#682557',range(-.65,.65),.05,range(-.52,.52),.21,.2,.24)
 }
 for(const d of [-1,1]){
   sign(gear,d*4.78,4,-20.5,d<0?'PRISM':'COIL',3.28,d<0?'#ff89c2':'#c4ff60',-d*pi/2)
   // Suspend the branch badges above the path with a cable to each cliff.
   tube(gear,ink,[[0,5,-14],[d*4.78,4.41,-20.5],[d*11,6,-28]],.04)
   for(const s of [3,13.6,28,39.8]){
     box(gear,ink,d*3.47,2.5,-s,.15,6,.15)
     box(gear,ice,d*3.47,4.88,-s,.23,.48,.23)
   }
 }
 for(const s of [3,13.6,39.8]){
   tube(gear,ink,[[-3.5,5,-s],[0,4.38,-s],[3.5,5,-s]],.036)
   for(let k=-6;k<=6;k++)cyl(gear,[rose,gold,ice][(k+6)%3],k*.49,4.18+k*k*.012,-s,.201,.45,.008,3)
 }
 const pickups=parts.map(({s,v,y,color},i)=>{
   const p=group(root,v,y+1.24,-s)
   relic(p,i)
   cyl(gear,ink,v,y+.045,-s,.91,.09)
   cyl(gear,'!'+color,v,y+.1,-s,.79,.04)
   cyl(gear,iron,v,y+.13,-s,.68,.04)
   pool(root,color,v,y+.018,-s,4,4,.94,true)
   return p
 })
 const lasers=beams.map(v=>{
   const beam=group(root,v,1.36,-20.5)
   box(beam,rose,0,0,0,.13,.14,8.98)
   box(beam,'!#fff0b3',0,0,0,.154,.052,8.98)
   for(let i=-4;i<=4;i++)glow(beam,'#ff112c',0,0,i,1.1,.78)
   const lamp=[]
   for(const s of [16.15,24.85]){
     box(gear,ink,v,1.52,-s,.42,1.1,.43)
     lamp.push(cyl(root,rose,v,2.15,-s,.181,.24))
   }
   return {beam,lamp}
 })
 const door=group(root,0,1,-27),dots=[]
 for(const [s,text] of [[27,'GATE  51'],[43,'SECRET BASE']]){
   for(const d of [-1,1]){
     plate(gear,ink,d*3.31,3.65,-s,1,5.6,.94)
     box(gear,'#bf3e4e',d*3.21,3.63,.48-s,.55,5.3,.14)
     box(gear,ice,d*2.97,3.65,.57-s,.073,5,.07)
   }
   sign(gear,0,5.82,.41-s,text,6.5)
 }
 for(let i=0;i<3;i++){
   const x=(i-1)*1.13
   dots.push(cyl(root,iron,x,4.91,-26.41,.29,.17,.29,8))
   dots[i].rotation.x=pi/2
 }
 for(let i=0;i<6;i++){
   box(door,i%2?iron:ink,0,i*.57+.32,0,5.83,.55,.37)
   for(const d of [-1,1])box(door,gold,d*2.36,i*.57+.32,.21,.57,.31,.07).rotation.z=d*.58
 }
 sign(door,0,1.8,.22,'LOCKED',2.67,'#ff507b')
 // A covered security passage joins the shelves to the research wing.
 for(const d of [-1,1]){
   box(gear,iron,3*d,3.6,-46,.55,5.6,6.4)
   for(let i=0;i<4;i++){
     box(gear,ink,2.7*d,3.6,-43-i*1.5,.23,5.4,.43)
     box(gear,ice,2.56*d,3.6,-43-i*1.5,.055,4.6,.14)
   }
 }
 box(gear,ink,0,6.26,-46,6,.32,7)
 box(gear,iron,0,.8,-46,6,.37,7)
 box(gear,ink,0,3,-49,21,7,1)
 sign(gear,0,3.5,-48.42,'SECURITY',4.46,'#7cffff')
 for(const d of [-1,1]){
   box(gear,iron,d*6.7,3,-43,7,6.4,1.12)
   for(let i=0;i<6;i++)box(gear,ice,d*(3.9+i),5,-42.38,.62,.34,.15)
   cyl(gear,iron,d*5,7,-44,.32,6)
   lump(gear,rose,d*5,10,-44,.25,.25,.25)
 }
 for(let s=43;s<47;s++)box(gear,ice,0,1.03,-s,5,.04,.16)
 const thief=group(root)
 cyl(thief,'#5f3581',0,0,0,1.07,.36,.67)
 cyl(thief,ice,0,.18,0,1.05,.09)
 lump(thief,'#c1fa26',0,.42,0,.53,.43,.5)
 for(const d of [-1,1])lump(thief,ink,d*.202,.5,.44,.094,.14,.051)
 for(let i=0;i<10;i++)lump(thief,gold,Math.cos(i*tau/10)*.93,.03,Math.sin(i*tau/10)*.93,.095,.085,.095)
 glow(thief,'#55fffc',0,-.28,0,2,.7)
 bake(thief);bake(door);bake(gear);bake(rocks)
 const strike=projection(root,'#ff29c5')
 const flare=glow(strike.rig,'#ff35cd',0,0,0,2.8)
 const impact=glow(strike.rig,'#ff42ed',0,0,0,4)
 const bolt=group(strike.rig)
 cyl(bolt,'!#ff34e9',0,0,0,.144,1, .144,12)
 cyl(bolt,'!#fff6fb',0,0,0,.095,1.03,.095,12)
 // Put the bright core on the outside of a translucent plasma sheath.
 bolt.children[0].material=new T.MeshBasicMaterial({color:'#ff34e9',opacity:.53,transparent:true,depthWrite:false})
 const delta=new T.Vector3(),up=new T.Vector3(0,1,0)
 return {scene,animate({bag,gate,time:t,shot}){
   foam.position.x=(t*1.5)%4
   door.position.y=1-4.1*gate
   pickups.forEach((p,i)=>{
     p.visible=!bag.has(i);p.position.y=parts[i].y+1.32+.13*Math.sin(t*3+i)
     p.rotation.y=Math.sin(t*1.8)*.61+(i===1?pi/2:i===2?-pi/2:0)
     dots[i].material=mat(bag.has(i)?'!'+parts[i].color:iron)
   })
   lasers.forEach(({beam,lamp},i)=>{
     beam.visible=hot(i,t)
     for(const light of lamp)light.material=mat(beam.visible?rose:'!#9aff55')
   })
   thief.position.set(Math.sin(t*1.1)*2.38,3.46+Math.sin(t*3)*.21,-Math.min(24.6,6+t*2.54)-gate*19)
   thief.rotation.z=Math.cos(t*1.1)*.22
   strike.rig.visible=!!shot
   if(shot){
     const {v,s,r,live}=shot
     const track=Math.min(1,(t-shot.start)*2,( (shot.hit?3.9:2.42)-(t-shot.start))*2)
     thief.position.lerp(new T.Vector3(v,5.46,-s),Math.max(0,track))
     const {x,y,z}=thief.position
     const age=t-shot.start
     const start=y-.26
     strike.show(x,start,z,v,1.04,s,r,age*1.65)
     flare.position.set(x,start,z)
     flare.material.opacity=live?.98:.36+.31*Math.sin(12*t)
     strike.cone.material.opacity=live?.23:.045
     strike.disk.material.opacity=live?.67:.28+.14*Math.sin(12*t)
     strike.pulse.scale.setScalar(live?1:.98-.9*age/1.8)
     bolt.visible=impact.visible=live
     if(live){
       impact.position.set(v,1.23,-s)
       delta.set(x-v,start-1.04,z+s)
       bolt.position.copy(strike.foot.position).addScaledVector(delta,.5)
       bolt.scale.y=delta.length()
       bolt.quaternion.setFromUnitVectors(up,delta.normalize())
     }
   }
 }}
}
