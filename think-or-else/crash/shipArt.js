import {saucer} from './saucer.js'
import {orbitDeck} from './orrery.js'
import {enamelBatch} from './scenery.js'
import * as T from './assets/three.js'
import {box,cyl,plate,lump,mesh,group,glow,pool,label,tube,bake,mat,pi,tau} from './model.js'
import {alien} from './alien.js'
import {chamber,treasure} from './labArt.js'
import {origin} from './expedition.js'
import {systems,ledges,relic} from './ship.js'

const dark='!#120e29',shell='#605186',metal='!#464271',ice='!#52ffff',hot='!#ff4477',gold='!#ffbc36',go='!#7dff95'
const ring=(p,c,x,y,z,r,w=.06)=>mesh(p,new T.TorusGeometry(r,w,7,40),c,x,y,z)
export function shipArt(){
 const {scene,root}=chamber(origin,'#250e51'),hull=group(root)
 const prize=treasure(root,relic,4.24),panels=[],locks=[]
 const glass=new T.MeshBasicMaterial({color:'#6bfaff',transparent:true,opacity:.16,depthWrite:false})
 const sky=group(hull,0,0,-144)
 for(let i=0;i<115;i++){
   const a=i*2.41
   lump(sky,i%4?'!#eeeaff':ice,35*Math.sin(a),4+(i*7.27)%19,35*Math.cos(a),.13,.12,.12)
 }
 const animateHull=saucer(root)
 box(hull,dark,0,.68,-130,5.38,.63,52)
 for(const [i,s] of [122,134,153.45].entries()){
   const gate=group(root,0,1,-s)
   for(const d of [-1,1]){
     box(hull,shell,d*5.23,2.08,-s,4.69,2.48,.49)
     box(hull,ice,d*2.86,3.6,-s,.12,5.2,.68)
     for(const k of [0,1,2])box(hull,metal,d*(3.54+k),2.1,-s,.39,2.5,.55)
   }
   box(hull,dark,0,7.9,-s,6,3.44,.54)
   label(hull,['G • ZERO','FLIGHT BRIDGE','LAUNCH DECK'][i],0,6.89,-s+.34,5,.83)
   for(let j=0;j<5;j++)box(gate,j%2?metal:dark,0,.53+j*1.06,0,5.69,1.05,.31)
   ring(gate,hot,0,2.21,.22,1.24)
   for(const d of [-1,1]){
     for(let j=0;j<4;j++)plate(gate,j%2?shell:metal,d*1.39,.74+j*1.21,-.237,2.59,1.09,.146,.14)
     box(gate,i===2?gold:ice,d*.16,2.68,-.35,.081,4.41,.07)
     for(let j=0;j<4;j++)box(gate,ice,d*(.64+j*.39),2.55,-.35,.16,1.62,.06).rotation.z=-d*.31
   }
   label(gate,'LOCKED',0,2.21,.23,2.1,.55,'#ff5577')
   enamelBatch(gate);locks.push(gate)
 }
 const pads=ledges.map(([s,v])=>{
   const g=group(root,v,0,-s)
   box(g,dark,0,-.23,0,3.1,.46,3.1)
   box(g,ice,0,-.12,0,3.12,.13,3.12)
   for(let j=-3;j<=3;j++)box(g,gold,j*.38,-.25,1.58,.18,.35,.02).rotation.z=.51
   bake(g);return g
 })
 const drift=Array.from({length:15},(_,i)=>{
   const g=group(root,(i%2?1:-1)*(3.5+(i%5)*.71),0,-123.4-i*.65)
   const r=.18+(i%3)*.15
   if(i%3===1){
     box(g,gold,0,0,0,.14,r*2,.16)
     for(const d of [-1,1])box(g,metal,.161*d,r,0,.15,.31,.15).rotation.z=-d*.39
     ring(g,ice,0,-r,0,.15)
   }else if(i%3===2){
     cyl(g,shell,0,0,0,r*.68,r*1.62,r*.68,8)
     for(const d of [-1,1])cyl(g,d<0?hot:gold,0,d*.73*r,0,r*.72,.12)
   }else{
     box(g,shell,0,0,0,r*2,r*2,r*2)
     for(const k of [-1,1])box(g,ice,0,k*r*.65,0,r*2.1,.064,r*2.1)
   }
   enamelBatch(g)
   return {g,r}
 })
 const pilot=alien();root.add(pilot.root);pilot.root.position.set(-2.28,1.08,-150)
 for(const [i,p] of systems.slice(0,6).entries()){
   const d=Math.sign(p.v),c=['!#bf80ff',gold,ice,'!#ff84de',ice,go][i]
   const g=group(root,p.v,1,-p.s),base=group(g),m=group(g,0,2.47,0)
   g.rotation.y=-d*pi/2
   plate(base,shell,0,.67,0,2.78,1.4,1.41,.34)
   plate(base,dark,0,1.33,0,3,.44,1.73)
   label(base,'0'+(i+1)+' / '+p.name.toUpperCase(),0,1.34,.88,2.68,.42,c.slice(1))
   const led=box(g,c,0,1.01,.75,2.28,.135,.1)
   const highlight=glow(g,c.slice(1),0,2,.64,4)
   const light=pool(g,c.slice(1),0,.039,1,4,4,.65,true)
   const tick=group(g,0,3.93,0)
   label(tick,'0'+(i+1),0,0,0,1.12,.7,'#111024','#ffcf37')
   const flow=group(g)
   for(let j=0;j<7;j++)box(flow,c,0,.038,1+j*.36,.22,.03,.17)
   if(!i){
     for(let j=-1;j<=1;j++){
       const x=j*1.02
       cyl(base,glass,x,3.04,0,.43,3)
       cyl(base,metal,x,4.49,0,.5,.42)
       cyl(m,c,x,.56,0,.28,2.86)
       tube(base,metal,[[x,4.66,0],[x,4.88,-.85],[x,5.13,-1.68]],.15)
     }
   }else if(i===1){
     for(let j=-2;j<=2;j++){
       const x=j*.56
       cyl(base,dark,x,2.44,0,.24,1.96)
       cyl(m,gold,x,0,0,.27,1.55)
       cyl(base,ice,x,3.41,0,.27,.1)
     }
   }else if(i===2){
     for(let j=0;j<4;j++)ring(m,c,0,.29,0,1.06-j*.17).rotation.y=j*.66
     lump(base,'#fa5ac1',0,2.65,0,.44,.44,.44)
   }else if(i===3){
     cyl(base,metal,0,2.18,0,.15,1.56)
     cyl(m,shell,0,.3,0,1.26,.59,.29,20).rotation.x=.62
     cyl(m,c,0,.57,.17,1.24,.06).rotation.x=.62
     cyl(m,dark,0,.85,.54,.072,1.82).rotation.x=.62
     lump(m,gold,0,1.68,1.08,.19,.19,.19)
   }else if(i===4){
     mesh(m,new T.SphereGeometry(.95,18,14),glass)
     for(let k=0;k<3;k++)ring(m,c,0,0,0,.98,.024).rotation.x=k*1.17
     for(let j=0;j<24;j++)lump(m,j%3?ice:gold,.9*Math.sin(j),.54*Math.sin(j*7),.8*Math.cos(j),.065,.065,.065)
   }else{
     ring(base,metal,0,2.81,0,1.08,.19)
     for(let j=0;j<3;j++){
       const a=j*tau/3
       plate(m,hot,.67*Math.sin(a),.34+.67*Math.cos(a),0,.47,.76,.24).rotation.z=-a
     }
     label(base,'GO',0,2.81,-.2,.84,.55,'#68ffc9')
   }
   bake(base);bake(m)
   panels.push({g,m,led,light,highlight,tick,flow})
 }
 const flight=orbitDeck(root,panels)
 bake(hull)
 return {scene,hit(i,ray){return i===9||!!ray.intersectObject(panels[i].g,true).length},animate(state,s,v,travel=0){
   const {phase,clock:t,float}=state
   const step=flight(state);animateHull(state,s,v)
   pilot.root.visible=s>134;pilot.pose(0,true,t+2)
   pilot.root.rotation.y=Math.atan2(v+2.28,150-s)
   prize(t,state.star);prize.setHeight(1.75+2.45*float)
   pads.forEach((pad,i)=>{pad.position.y=1+ledges[i][2]*float})
   drift.forEach(({g,r},j)=>{
     const driftHeight=float*(2-float)
     g.position.y=1+r+driftHeight*(3.1+j%4*.76+.46*Math.sin(t+j))
     g.rotation.set(float*Math.sin(t+j)*2,j,float*Math.sin(j+t))
   })
   locks.forEach((o,i)=>{o.position.y=1+5.6*(i===2?state.opened:step(i+1,.26))})
   panels.forEach(({g,m,led,light,highlight,tick,flow},i)=>{
     const on=i<phase,setting=i===phase?travel:0
     g.position.y=1+(i===2?float*2.3:0)
     led.material=mat(on?go:phase===i?gold:metal)
     light.visible=highlight.visible=tick.visible=i===phase
     tick.position.y=4.66+.13*Math.sin(t*3)
     flow.visible=on;flow.position.z=t*1.36% .36
     if(i<2){m.scale.y=.14+.62*setting+step(i,.89)*(.78+.08*Math.sin(t*7));m.position.y=(i?1.66:1.76)+m.scale.y*(i?.8:.87)}
     if(i===2)m.rotation.y=Math.sin(t*2)*float*2+setting*pi
     if(i===3)m.rotation.y=Math.PI/4+(1-step(i))*(1.56*Math.sin(t*1.54)+setting*3.14)
     if(i===4){m.rotation.y=t*(on?.18:1.4)+setting*5.2;m.rotation.x=on?0:.94*Math.sin(t*3)}
     if(i===5){m.rotation.z=(step(i)+setting*.86)*pi/3;m.scale.setScalar(1-step(i)*.99);m.visible=step(i)<1}
   })
 }}
}
