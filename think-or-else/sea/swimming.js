// Optional water locomotion. Input is camera relative. Vertical buttons override trim.
import {T,group,pi,sin,cos,cyan} from './art.js'
import {crewFigure} from '../crash/figures.js'
export function swimMotor(){
 const velocity=new T.Vector3(),desired=new T.Vector3()
 let phase=0
 return {
  stop(){velocity.setScalar(0)},
  step(dt,x,z,lift,yaw,pitch){
   const angle=lift?0:pitch
   desired.set(x*cos(yaw)-z*sin(yaw)*cos(angle),lift||z*sin(angle),-x*sin(yaw)-z*cos(yaw)*cos(angle))
   desired.multiplyScalar(5/Math.max(1,desired.length()))
   velocity.lerp(desired,1-Math.exp(-dt*(desired.lengthSq()?8:12)))
   if(velocity.lengthSq()<.0004)velocity.setScalar(0)
   phase+=dt
   return desired.copy(velocity).multiplyScalar(dt).setY(velocity.y*dt+.055*dt*cos(phase*1.4))
  }
 }
}
// The approved crew rig faces local +Z. Pivot existing boot/leg meshes at the hips.
export function swimmer(A,cam,crew,gear){
 const swimmer=crewFigure(crew),{root}=swimmer,body=root.children[0],chest=body.children[0]
 const [head,tail]=chest.children
 const arms=chest.children.filter(o=>o.isGroup&&o.position.y===.42)
 const legs=[-1,1].map((side,k)=>{
  const leg=group(body,side*.2,.98,0)
  leg.userData.parts=[body.children[1+k*2],body.children[2+k*2],swimmer.gear.boots.children[k]]
  return leg
 })
 for(const leg of legs){
  const [boot,limb,cuff]=leg.userData.parts
  leg.attach(boot);leg.attach(limb);leg.attach(cuff);leg.userData.cuff=cuff
 }
 const pivot=group(cam),wake=group(cam)
 // The viewer's expanded back faces overwhelm a miniature at swimming distance.
 const small=new T.SphereGeometry(1,12,8)
 root.traverse(o=>{
  if(o.material?.side===T.BackSide)o.visible=false
  if(o.geometry?.type==='SphereGeometry')o.geometry=small
 })
 root.rotation.y=pi;root.position.y=-1.36;pivot.add(root)
 // Keep the diver in the foreground without moving the lens on approach.
 pivot.scale.setScalar(.154)
 A.scene.add(cam)
 const bubbles=Array.from({length:15},()=>A.ring(wake,cyan,0,0,0,.008,.001,'lit'))
 let phase=0,energy=0,bank=0,trim=0,heading=.16
 return {
  remove(){cam.remove(pivot,wake);cam.removeFromParent()
   // Only release generated geometry. Sphere, cube and palette are shared with the viewer.
   root.traverse(o=>{if(o.geometry&&!['SphereGeometry','BoxGeometry'].includes(o.geometry.type))o.geometry.dispose()})
   small.dispose()
  },
  pose(t,dt,x,z,up,pitch,working){
   wake.visible=pivot.visible=!working
   if(working)return
   const items=gear?.()||[]
   for(const [k,o] of Object.entries(swimmer.gear))o.visible=items.some(a=>a.key===k&&a.on)
   energy+=(Math.min(1,Math.hypot(x,z,up))-energy)*dt*6
   bank+=(x*.53-bank)*dt*6
   // Heading is relative to the free camera. Take the short arc when backing up.
   const course=x||z?Math.atan2(-x,z):up?0:.16
   const delta=course-heading
   heading+=Math.atan2(sin(delta),cos(delta))*(1-Math.exp(-dt*8))
   const elevation=up?Math.atan2(up,Math.max(.38,Math.hypot(x,z)))-pitch:0
   trim+=(T.MathUtils.clamp(elevation,-1.13,1.18)-trim)*dt*6
   phase+=dt*(1.7+energy*4.5)
   const u=sin(phase)
   pivot.position.set(Math.min(.105,cam.aspect*.12),-.317-.061*Math.max(0,pitch)+.011*u,-1.28)
   pivot.rotation.set(-1.12+trim+.05*u,heading,.17*bank,'YXZ')
   swimmer.animate(t);head.rotation.x=-1.07;head.rotation.y=.09
   chest.rotation.y=.12*u;tail.rotation.x=-1.26+.21*u;tail.rotation.z=.28+.33*cos(phase)
   arms.forEach((a,j)=>{
    const side=j?1:-1,f=phase+j*pi
    a.rotation.set(-.46-.89*sin(f),0,side*(1+.73*cos(f)),'ZXY')
    legs[j].rotation.x=side*.46*u;legs[j].userData.cuff.visible=swimmer.gear.boots.visible
   })
   bubbles.forEach((b,j)=>{
    const f=(t*.71+j*.347)%1
    b.position.set(pivot.position.x*.41+.086+sin(j*11+f*4)*.058,-.19+f*.26,-.52+f*.23)
    b.scale.setScalar(.007*(.29+energy*.68)*sin(pi*f))
   })
  }
 }
}
