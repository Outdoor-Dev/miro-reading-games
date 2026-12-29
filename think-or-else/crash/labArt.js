import {garden} from './garden.js'
import {biolab} from './biolab.js'
import {smooth} from './scenery.js'
import * as T from './assets/three.js'
import {group,plate,label,box,cyl,mesh,lump,pool,tube,bake,glow,pi,tau,mat} from './model.js'
import {alien} from './alien.js'
import {pass} from './canyon.js'
import {star} from './figures.js'
import {labStations,cache,cargo,origin} from './expedition.js'
const ink='!#111326',rim='!#485079',deck='!#342061',ice='!#28faff',lime='!#74ffa9',pink='!#ff4682',gold='!#ffbd43'
export function chamber(offset,sky){
 const scene=new T.Scene(),root=group(scene,pass[0]+offset,0,pass[1])
 scene.background=new T.Color(sky);root.rotation.y=-pi/2
 return {scene,root}
}
export function treasure(root,[s,v],h){
 const prize=group(root,v,h,-s)
 star(prize,'#ffce22',0,0,0,.45);glow(prize,'#ff8b21',0,0,0,2)
 const update=(clock,found)=>{
   prize.visible=!found;prize.rotation.y=clock*2;prize.position.y=h+.08*Math.sin(clock*3)
 }
 update.setHeight=y=>{h=y};return update
}
export function laboratoryArt(){
 const {scene,root}=chamber(origin,'#160c38'),fixed=group(root)
 const prize=treasure(root,cache,1.75)
 const glass=new T.MeshBasicMaterial({color:'#43feff',transparent:true,opacity:.16,depthWrite:false})
 const ring=(p,c,x,y,z,r,w=.06)=>mesh(p,new T.TorusGeometry(r,w,7,32),c,x,y,z)
 const pod=group(root,0,0,-11.6),pilot=alien()
 pod.add(pilot.root)
 const bubbles=[],systems=[]
 const fluid=(p,h,r)=>{
   cyl(p,glass,0,0,0,r,h,r,32)
   for(let j=0;j<10;j++){
     const o=lump(p,ice,.75*r*Math.sin(j*4),0,.75*r*Math.cos(j*4),.04,.055,.04)
     bubbles.push({o,j,h})
   }
 }
 const bloom=garden(root)
 for(const d of [-1,1]){
   box(fixed,deck,d*5.58,3.45,-24,6.32,6.4,.57)
   box(fixed,lime,d*2.48,3.64,-23.66,.1,5.4,.12)
   for(const j of [0,1,2]){
     const x=d*(3.35+j*1.68)
     const vat=group(root,x,4.35,-22.9)
     fluid(vat,3.9,.67)
     for(const h of [-2,2])cyl(fixed,rim,x,4.35+h,-22.9,.76,.4)
     lump(fixed,j===1?'#60f3c8':'#ce64ff',x,4.1,-22.9,.36,.85,.36).rotation.z=d*.24
   }
 }
 for(const [s,v,h] of cargo){
   box(fixed,rim,v,1+h/2,-s,1.48,h,1.48)
   for(const d of [-1,1])box(fixed,ink,v+d*.55,1+h/2,-s,.14,h+.03,1.5)
 }
 for(const d of [-1,1]){
   box(fixed,rim,d*2.38,3.88,-25.63,.4,6.54,3.5)
   for(const z of [-24.6,-25.6,-26.6])box(fixed,ice,d*2.17,3.35,z,.09,4.5,.12)
 }
 box(fixed,ink,0,3.4,-27.21,5.14,7,.3)
 ring(fixed,lime,0,3.4,-27.02,1.81,.14)
 label(fixed,'EXIT   •   CRATER',0,3.5,-26.83,3.26,.76,'#71ffba')
 const shutter=group(root,0,1,-24)
 for(let j=0;j<9;j++)box(shutter,j%2?rim:deck,0,j*.62+.31,0,4.9,.6,.46)
 box(fixed,ink,0,7.44,-24,5,2.41,.53)
 label(fixed,'CRATER  //  AIRLOCK',0,6.98,-23.65,4.68,.78,'#69ffcb')
 // Pod silhouette matches the view from Radar Rush.
 const shell=group(pod,0,3.75,0),pack=group(pod,0,2.44,0)
 fluid(shell,4.44,1.69)
 for(const d of [-1,1]){
   cyl(pod,deck,0,3.75+d*2.44,0,1.8,.51)
   cyl(pod,ice,0,3.75+d*2.21,0,1.79,.13)
   tube(fixed,ink,[[d*.65,6,-11.6],[d*.98,7,-11],[d*4,7.1,-11],[d*6,5,-10]],.17)
   cyl(pack,gold,d*.42,0,0,.19,1.07)
 }
 box(pack,'#6374e3',0,0,0,.77,1.1,.6)
 for(const z of [-.31,.31])box(pack,ice,0,0,z,.45,.57,.04)
 glow(pack,'#66ffff',0,0,0,3)
 const halo=ring(pod,lime,0,2,0,1.92);halo.rotation.x=pi/2
 pool(fixed,'#36eeff',0,1.018,-11.6,7,7,.6,true)
 const colors=[ice,'!#f899ff',gold,'!#b689ff',lime,pink]
 for(const [i,{s,v,name}] of labStations.slice(0,6).entries()){
   const c=colors[i],d=Math.sign(v),g=group(root,v,1,-s)
   g.rotation.y=d?-d*pi/2:pi
   const rig=group(g),top=i===5?1.04:1.32,rotor=group(g,0,2.8,0)
   plate(rig,deck,0,top/2,0,2.57,top,1.19,.24)
   plate(rig,rim,0,top-.13,.21,2.71,.33,1.26)
   const screen=group(g,0,top+.34,.62)
   label(screen,'0'+(i+1)+' / '+name.toUpperCase(),0,0,.01,2.51,.51,c.slice(1))
   const lamp=box(g,c,0,top-.05,.86,2.43,.12,.07)
   const spot=glow(g,c.slice(1),0,top,.95,3)
   const beam=pool(g,c.slice(1),0,.021,.94,4,3,.84,true)
   const beacon=group(g,0,4.6,0)
   if(d){
     ring(beacon,c,0,0,0,.55)
     label(beacon,'0'+(i+1),0,0,.01,.74,.56,'#ffffff')
     tube(fixed,ink,[[v,2,-s],[v,1.13,-s],[d*4,1.08,-s],[d*2.3,1.08,-6],[d*1.4,1.1,-5]],.085)
     tube(fixed,c,[[v,1.23,-s],[d*4,1.18,-s],[d*2.3,1.17,-6],[d*1.4,1.19,-5]],.027)
   }
   const fill=[]
   if(!i){
     for(let j=-1;j<=1;j++){
       const bottle=group(g,j*.76,2.82,0)
       fluid(bottle,2.2,.34)
       cyl(rig,rim,j*.76,3.99,0,.4,.19)
       fill.push(cyl(g,c,j*.76,1.7,0,.27,1))
     }
   }else if(i===1){
     cyl(rig,ink,0,2.84,0,1,.32).rotation.x=pi/2
     ring(rig,c,0,2.84,.22,.97)
     for(let j=-5;j<=5;j++)box(rig,j>2?pink:lime,Math.sin(j*.4)*.78,2.84+Math.cos(j*.4)*.78,.23,.06,.21,.08).rotation.z=-j*.4
     box(rotor,gold,0,.33,.36,.11,.82,.1)
   }else if(i===2){
     for(let j=-2;j<=2;j++){
       cyl(rig,rim,j*.49,2.68,0,.2,2.55)
       fill.push(cyl(g,gold,j*.49,1.7,0,.218,1))
     }
   }else if(i===3){
     for(let j=0;j<3;j++)ring(rotor,c,0,0,0,.98-j*.18).rotation.x=j*1.1
     lump(rig,pink,0,2.81,0,.36,.46,.36)
   }else if(i===4){
     plate(rig,ink,0,2.86,0,2.97,1.75,.33)
     tube(rotor,lime,[[-1.33,0,.22],[-.62,0,.22],[-.35,.65,.22],[0,-.48,.22],[.32,.21,.22],[.63,0,.22],[1.34,0,.22]],.058,26)
   }
   bake(rig)
   systems.push({g,lamp,spot,beam,beacon,rotor,fill,level:0})
 }
 const animateLab=biolab(root,pod,systems)
 bake(fixed)
 return {scene,hit(i,ray){const target=i===9?null:i===6?pack:i===7?shutter:systems[i]?.g;return !target||i===7||ray.intersectObject(target,true).length>0},animate(state,s,v,travel=0){
   const {clock:t,phase,free}=state
   prize(t,state.star);bloom(state,s,v);animateLab(state,s,v,travel)
   const q=smooth(free/1.45)
   shell.scale.y=1-q;shell.position.y=3.75+2.21*q;shell.visible=q<1
   shutter.position.y=1+state.opened*5.6
   pack.visible=phase===6&&q===1;pack.rotation.y=t*2
   halo.position.y=1.67+((t*.3)%1)*4;halo.visible=phase<6&&s>2
   pilot.pose(0,true,free||2+t)
   pilot.root.position.set(.32+q*2.58,1.66+.12*Math.sin(t*2)+.65*Math.sin(q*pi),-q*1.84)
   pilot.root.rotation.y=Math.atan2(v-pilot.root.position.x,11.6-s-pilot.root.position.z)
   bubbles.forEach(({o,j,h})=>o.position.y=h*((t*.24+j*.31)%1-.5))
   systems.forEach(({lamp,spot,beam,beacon,rotor,fill},i)=>{
     const on=i<phase,active=i===phase,setting=active?travel:0
     lamp.material=mat(active?gold:on?lime:rim)
     spot.visible=beam.visible=active;beacon.visible=active;beacon.position.y=4.56+.12*Math.sin(t*3)
     spot.material.opacity=.34+.13*Math.sin(t*5)
     const a=systems[i],f=a.level=on?Math.min(1,t-(a.start??=t)):0
     if(!on)a.start=null
     fill.forEach((o,j)=>{o.scale.y=.41+.19*Math.sin(j+t*3)+1.49*f+1.26*setting;o.position.y=1.65+o.scale.y/2})
     if(i===1)rotor.rotation.z=(1-f)*(-1.67+.1*Math.sin(t*6)+setting*3.34)
     if(i===3)rotor.rotation.y=t*(1-.91*f)+setting*4
     if(i===4)rotor.scale.y=.04+.61*setting+f*(.67+.36*Math.sin(t*6))
   })
 }}
}
