import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,bar,panorama,batch,gem,light} from './art.js'
import {workshop} from './treasury.js'
import {daylight} from './sunInk.js'
import {gardens} from './garden.js'
import {tools,sides,sat} from './foundry.js'
import {horizon} from './dunes.js'
import {crewFigure} from './figures.js'
export function reel(scene,cam,renderer,mobile,fx,end){
 const shop=workshop(),garden=gardens(shop),stat=group(scene),sky=panorama(scene,stat,0,84)
 const {au,jade,ink,stone,rand}=shop,{wheel,beacon,paving}=tools(shop)
 const gate=horizon(stat,scene,shop,43,!end)
 box(stat,0xe99644,0,-.63,-45,200,1,175)
 paving(stat,0,0,-25,9,38)
 const rim=group(scene,0,3.12,-22)
 const crank=wheel(rim,0,0,-.82,2.4)
 const setting=group(rim),key=shop.scarab(setting,0,0,0,1.03)
 const sparks=Array.from({length:55},(_,j)=>shard(scene,j%2?light:gem,0,0,0,.05,.17))
 const lead=fx.crew??0
 const cast=[0,1,2].map(i=>{
  const actor=crewFigure(i)
  scene.add(actor.root)
  for(const [k,v] of Object.entries(actor.gear))v.visible=i===lead&&!!fx.gear?.().some(o=>o.key===k&&o.on)
  return actor
 })
 const plate=group(stat,0,0,-22)
 shop.lathe(plate,ink,[[0,0],[2.47,0],[2.19,.34],[1.61,.58],[1.23,1.11],[1.69,1.28],[0,1.28]])
 for(const s of sides){
  for(let i=0;i<5;i++){
   garden.palm(stat,s*(8+i%2*5),0,-7-6*i,8+rand()*3)
   garden.bush(stat,s*6,0,-6-6*i,1.83)
   beacon(stat,s*3.94,0,-9-6*i)
  }
  garden.watcher(stat,scene,s*9,-37,-s*.29)(1)
 }
 const sun=ball(scene,light,0,0,0,5.43)
 const flash=new T.PointLight(0xffb13a,0,22);scene.add(flash);flash.position.set(0,4,-18)
 const skyDome=scene.children.find(o=>o.material?.uniforms?.outside)
 skyDome.material.uniforms.outside.value=0
 skyDome.material.uniforms.hi.value.set(end?0x235acc:0x492881)
 skyDome.material.uniforms.lo.value.set(end?0xffcb70:0xff7c4a)
 batch(stat)
 const clear=daylight(scene,renderer,mobile)
 shop.capture(scene,renderer)
 // A separate clock sanctuary shares the courtyard's dais, sun wheel and
 // Scarab. Only the short films use this set.
 const hall=group(scene)
 box(hall,ink,0,5,-27,18,11,.6)
 box(hall,ink,0,9.4,-18,18,.6,19)
 tools(shop).arch(hall,0,0,-25.7,7.7,3.1)
 shop.band(hall,0,8.44,-26,16)
 for(const sign of sides){
  box(hall,shop.relief,sign*7.4,4.5,-18,.48,9,18)
  box(hall,shop.relief,sign*6,4.3,-26.54,2.35,8,.42)
  for(let j=0;j<3;j++)shop.column(hall,sign*5.71,-24+j*5,9.35)
  for(let j=0;j<16;j++){
   const a=sign*(j+.5)*pi/16
   const x=sin(a),y=cos(a)
   bar(hall,j%2?jade:au,[x*2.5,3.35+y*2.5,-26.15],[x*3.75,3.35+y*3.75,-26.15],.084)
   shard(hall,j%2?light:gem,x*3.22,3.35+y*3.22,-25.97,.121,.175)
  }
  box(hall,au,sign*3.5,.01,-18,.092,.025,17)
 }
 hoop(hall,au,0,3.35,-26.2,2.54,.036)
 batch(hall)
 let previous='',tick=-1
 function shoot(shot,u,still,elapsed,speaker){
  if(still)u=.51
  const t=still?2:elapsed,e=u*u*(3-2*u)
  const inside=['treasure','team','find','warn','tap','return','lock'].includes(shot)
  const cheering=shot==='dance'||shot==='joke'
  hall.visible=inside
  if(previous!==shot){
   if(inside||shot==='free'||shot==='reverse')fx.air(shot==='free'?110:740,1.42,.12,inside?170:930)
   if(shot==='free'||shot==='dance')for(let i=0;i<4;i++)fx.tone([392,494,587,784][i],.48,.038,.093*i)
   previous=shot
  }
  if(['lock','reverse','tap'].includes(shot)&&Math.floor(t*2)!==tick){
   tick=Math.floor(t*2);fx.tone(tick%2?690:530,.077,.042)
  }
  const v=end?1:0
  const reach=shot==='tap'?sat(1-Math.abs(u-.22)*4.5):0
  const energy=end?(shot==='return'?e:1):shot==='tap'?sat(u*6-1):shot==='reverse'?1:.24
  sun.position.set(-38+v*26,14+v*22,-109)
  crank.rotation.z=(end?-1:1)*t*(.67+energy*.62)
  const lift=shot==='valley'?.25+.75*e:1
  const opening=shot==='free'?e:shot==='reverse'?1-e:end?+cheering:1
  key(t,energy);gate(t,energy,opening,lift)
  setting.position.z=shot==='return'?2.68*(1-e):0
  setting.rotation.y=shot==='return'?-.74*(1-e):0
  rim.position.y=(shot==='dance'||shot==='team'||shot==='find'?3.72:3.17)+.08*sin(4*t);rim.rotation.z=.048*sin(7*t)*energy
  flash.intensity=energy*58+95*reach+13
  cast.forEach((actor,i)=>{
   const hero=i===lead,speaking=i===speaker
   const x=hero?-1.28:(i===(lead+1)%3?-3.51:2.68)
   // Cutaways frame the mechanism alone. Close-ups leave the adjacent
   // explorer out of frame instead of clipping a face along the edge.
   actor.root.visible=!['treasure','lock','return'].includes(shot)&&
    (!['warn','joke','tap'].includes(shot)||speaking)
   actor.animate(t+i*.48,cheering?Math.max(.35,2.86-u*2.5):0,still)
   const tap=hero&&shot==='tap'
   actor.root.position.set(x+reach*(hero?.48:0),tap?.41*reach:0,-19.55-(hero?.68*reach:0))
   actor.root.rotation.y=tap?2.43-2.14*sat((u-.21)*3.65):speaking||cheering?-.09*x:-.23*x
   if(tap)actor.arms[0].rotation.z=-.21-2.18*reach
   else if(speaking&&!cheering)actor.arms[1].rotation.z=.44+sin(pi*u)*(1.02+.36*sin(9*t))
  })
  sparks.forEach((o,j)=>{
   const r=((j*.635+t*.65)%2)*3.6
   o.position.set(sin(j*9)*r,3.21+cos(j*9)*r,-21+r*.21)
   o.rotation.z=-j*9;o.visible=energy>.28
  })
  const wide=Math.max(1,1.54/cam.aspect)
  if(shot==='valley'||shot==='rise'){
   const h=shot==='valley'?.55*e:.55+.45*e
   cam.position.set(24-17*h,19-4*h,15-h*14)
   cam.lookAt(0,16-h*6,-55)
  }else if(shot==='free'||shot==='reverse'){
   cam.position.set(1.23-2*e,3.26,-24-e*3);cam.lookAt(0,6.5,-43)
  }else if(shot==='treasure'||shot==='lock'||shot==='return'){
   cam.position.set(1.62-e*3.24,3.9-e*.71,-21.35+(shot==='return'?7.6-1.8*e:4.8)*wide);cam.lookAt(0,3.1,-22)
  }else if(shot==='tap'){
   cam.position.set(-3.72+2.75*e,2.72,-20.3+3.61*wide);cam.lookAt(-1,2.28,-21)
  }else if(shot==='warn'||shot==='joke'){
   const x=cast[speaker].root.position.x
   cam.position.set(.7*x,2.21,-19.55+wide*(2.91-.46*e));cam.lookAt(x,1.96,-19.55)
  }else{
   cam.position.set(-1+e*1.7,2.46+e*.48,-19.55+wide*(5.96-1.04*e))
   cam.lookAt(-.22,shot==='team'?1.23:2.03,-20.5)
  }
  sky(t,cam)
 }
 return {shoot,dispose(){clear();shop.dispose()}}
}
