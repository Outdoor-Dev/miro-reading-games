import {takeStar} from '../crash/franchise.js'
import {diveLight} from './light.js'
import {swimMotor,swimmer} from './swimming.js'
import {T,group,pi,sin,cos,teal,gold,navy,cyan,coral,art} from './art.js'
import {ocean} from './ocean.js'
import {actionStage} from './action.js'
import {habitat,apparatus,waters} from './habitats.js'
import {bridge,machine} from './bridge.js'
import {firstPerson} from '../crash/camera.js'
import {motion} from '../crash/motion.js'
export const destinations=[
 {goal:'Power the sonar',clue:'Three missing boats sent an SOS from tomorrow! Walk to the green sonar.',labels:['Sonar','Ballast','Turbine','Compass','Valve','Depth'],verbs:['Send ping','Trim ballast','Start turbine','Set heading','Turn valve','Open dive lock'],points:[0,1.03,1.96,2.69,4.03,5.11].map(a=>[5*sin(a),-5*cos(a),-a]),exit:[0,7.27],stars:[[-6.65,2.32]]},...waters
]
export function view(canvas,mobile,crew=0,gear){
 const probe=document.createElement('canvas').getContext('webgl2'),ext=probe?.getExtension('WEBGL_debug_renderer_info')
 const soft=ext&&/swiftshader|llvmpipe/i.test(probe.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 probe?.getExtension('WEBGL_lose_context')?.loseContext()
 const renderer=new T.WebGLRenderer({canvas,antialias:!mobile&&!soft,alpha:false})
 const cam=new T.PerspectiveCamera(64,1,.06,180),pos=new T.Vector3(),v=new T.Vector3()
 const motor=swimMotor()
 let illuminate,diver,passed=false,exitAge=0
 let a,scene,yaw,pitch,time,walk,vy,level,nodes,stars,gate,layout,action
 function resize(){
  const w=innerWidth,h=innerHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.35:1.5,Math.sqrt((soft?365000:1800000)/w/h)))
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
 }
 resize()
 function enter(s,kit){
  diver?.remove();diver=null;motor.stop();passed=false;exitAge=0
  a?.dispose();action=null;scene=new T.Scene();a=art(scene);level=s;layout=destinations[s]
  time=walk=yaw=vy=0;pitch=.075;pos.set(0,1.68,1.4)
  if(s)pos.y=2.8
  a.eye=pos;a.progress=0;a.scanner=kit?.has(0)
  ocean(a,!s,s)
  illuminate=s>=2&&kit?.has(1)?diveLight(a,cam,s):null
  gate=s?habitat(a,s,layout):bridge(a)
  nodes=layout.points.map(([x,z,ry],i)=>{
   const height=layout.heights?.[i]||0
   const parent=group(scene,x,height,z)
   if(height) {
    a.drum(scene,navy,x,height/2,z,.23,height,'metal')
    for(let y=.27;y<height;y+=.51)a.ring(scene,cyan,x,y,z,.25,.025,'lit').rotation.x=pi/2
   };parent.rotation.y=ry
   const n=s?apparatus(a,parent,s,i,layout.labels[i]):machine(a,parent,i,layout.labels[i].toUpperCase(),[teal,coral,0x493ce1,teal,0xbd2071,0x0d639a][i])
   n.at=new T.Vector3(x,1.55+height,z)
   const ripple=a.ring(scene,cyan,x,1.55+height,z,.6,.028,'lit')
   let age=0
   a.animate(ripple,(t,dt)=>{
    ripple.visible=!!n.powered&&age<1
    if(ripple.visible){age+=dt;ripple.scale.setScalar(1+age*3);ripple.rotation.x=age*pi/2}
   })
   return n
  })
  if(s)gate.position.y=layout.lift||0
  gate.at=new T.Vector3(layout.exit[0],s?gate.position.y+1.9:1.55,layout.exit[1])
  // Solving a station changes the route in world space. Leave the viewpoint alone.
  nodes.forEach((node,j)=>{
   const b=nodes[j+1]||gate,start=node.at.clone(),end=b.at.clone()
   const line=group(scene),parts=[]
   start.y-=s?1.22:1.455;end.y-=s?1.22:1.455
   // A fixed, alternating chain on the wreck. Elsewhere, a current of short light bars.
   const chain=s===2,delta=end.clone().sub(start)
   const count=Math.ceil(delta.length()/(chain?.20:.66))
   const along=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),delta.normalize())
   for(let k=0;k<=count;k++){
    const p=start.clone().lerp(end,k/count)
    const bead=chain?a.ring(line,0x46acaa,...p.toArray(),.09,.017,'metal'):a.oval(line,cyan,...p.toArray(),.205,.03,.046,'lit')
    bead.quaternion.copy(along)
    if(chain){bead.scale.x=.144;if(k%2)bead.rotateX(pi/2)}
    parts.push(bead)
   }
   let flow=0
   a.animate(line,(t,dt)=>{
    line.visible=node.powered
    if(!line.visible)return
    flow+=dt
    for(let k=0;k<parts.length;k++){
     parts[k].visible=k<=flow*count*1.33
     const lit=sin(k*(chain?.39:1.1)-5*t)>.64
     parts[k].material=a.paint(lit?0x96fff8:chain?0x43c2c1:s===1?0x16ffa5:cyan,chain&&!lit?'metal':'lit')
     if(s===3)parts[k].position.y=start.y+(end.y-start.y)*k/count+.14*cos(t*2+k)
    }
   })
  })
  // The Crash Site's four-point gold pickup, with a scene-owned halo.
  const halo=a.texture(128,128,c=>{
   const fade=c.createRadialGradient(64,64,0,64,64,64)
   for(const [n,alpha] of [[0,1],[.25,.67],[.65,.17],[1,0]])fade.addColorStop(n,'rgba(255,255,255,'+alpha+')')
   c.fillStyle=fade;c.fillRect(0,0,128,128)
  })
  stars=layout.stars.map(([x,z,id='desert',height=1.32])=>{
   const o=group(scene,x,1.32,z),shape=new T.Shape()
   for(let j=0;j<8;j++){const r=j%2?.16:.54;shape[j?'lineTo':'moveTo'](sin(j*pi/4)*r,cos(j*pi/4)*r)}
   shape.closePath()
   a.mesh(o,new T.ExtrudeGeometry(shape,{depth:.08,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),0xffde41,0,0,0,1,1,1,'lit')
   const glow=new T.Sprite(new T.SpriteMaterial({color:0xffbb00,map:halo,opacity:.88,blending:T.AdditiveBlending,depthWrite:false}))
   glow.scale.set(2.2,2.2,1);o.add(glow)
   a.animate(o,t=>{o.rotation.y=t*1.76;o.position.y=height+.112*sin(2*t)})
   return {o,id}
  })
  a.batch(scene)
  if(s)diver=swimmer(a,cam,crew,gear)
 }
 function jump(){if(pos.y<=1.681)vy=motion.launch}
 function look(x,y){yaw-=x;pitch=Math.max(-1.18,Math.min(1.22,pitch-y))}
 function target(i){return (nodes[i]||gate).at}
 function face(i){const p=target(i);yaw=Math.atan2(pos.x-p.x,pos.z-p.z);pitch=level?Math.atan2(p.y-pos.y,Math.hypot(p.x-pos.x,p.z-pos.z)):-.06;motor.stop()}
 function near(i){
  const p=target(i),x=p.x-pos.x,z=p.z-pos.z,r=Math.hypot(x,z)
  if(i===6)return false
  if(!level)return r<3.35&&(-sin(yaw)*x-cos(yaw)*z)>r*.46
  const dy=p.y-pos.y,d=Math.hypot(r,dy)
  return d<3.65&&Math.abs(dy)<2.5&&((-sin(yaw)*x-cos(yaw)*z)*cos(pitch)+dy*sin(pitch))>d*.32
 }
 function move(x,z,dist,dy=0){
  let next=pos.clone();next.x+=x*dist;next.z+=z*dist
  if(level)next.y=T.MathUtils.clamp(next.y+dy,.83,12.6)
  function solid(cx,cz,r){
   const dx=next.x-cx,dz=next.z-cz,d=Math.hypot(dx,dz)
   if(d<r){next.x=cx+dx*r/(d||1);next.z=cz+dz*r/(d||1)}
  }
  for(const {at} of nodes)if(next.y<at.y+1.42)solid(at.x,at.z,1.53)
  if(level){
   next.x=T.MathUtils.clamp(next.x,-9.35,9.35);next.z=T.MathUtils.clamp(next.z,level===1?-32:-21.9,3.3)
   if(level===1&&next.y<3.5){
    for(let [a,b] of [[-5,2],[5,-4],[-5,-15],[7,-23],[-7,-28],[-3,-8],[3,-8]])solid(a,b,1.15)
   }
   if(level===2){
    if(next.y<2)solid(1,-14,1.15)
    if(next.z<-9.95&&next.z>-15.4){
     if(next.y<4.26)for(const side of [-1,1]){
      if(Math.abs(next.x-side*2.21)<.57)next.x=side*2.21+Math.sign(pos.x-side*2.21)*.58
     }
     if(Math.abs(next.x)<2.55&&Math.abs(next.y-3.62)<.47)next.y=pos.y<3.62?3.12:4.12
    }
   }
   if(!gate.open&&Math.abs(next.y-gate.at.y)<2.2)solid(gate.at.x,gate.at.z,1.18)
   if(level===1&&Math.abs(next.z+8)<1.1){
    for(const sign of [-1,1])if(next.y<5)solid(3.12*sign,-8,1.22)
    if(Math.abs(next.x)<3.3&&Math.abs(next.y-4-Math.sqrt(Math.max(0,9.74-next.x**2)))<.86)next.z=pos.z
   }
  }else{
   for(const side of [-1,1])solid(side*3.6,5.87,1.23)
   const factor=Math.max(1,Math.hypot(next.x,next.z)/7.29)
   next.x/=factor;next.z=Math.min(6.45,next.z/factor)
  }
  pos.copy(next)
 }
 function draw(dt,i,x,z,collect,lift=0,working=false,light=false){
  time+=dt
  if(level){
   if(working)motor.stop()
   else{
    const d=motor.step(dt,x,z,lift,yaw,pitch)
    move(d.x,d.z,1,d.y)
   }
  }else if(x||z){
   const speed=dt*4.65/Math.max(1,Math.hypot(x,z))
   move(x*cos(yaw)-z*sin(yaw),-x*sin(yaw)-z*cos(yaw),speed);walk+=dt*10
  }
  if(!level){vy-=motion.gravity*dt;pos.y=Math.max(1.68,pos.y+vy*dt)}
  for(const {o,id} of stars)if(o.visible&&pos.distanceTo(o.position)<1.36)takeStar(id,()=>{o.visible=false},collect)
  for(let j=0;j<6;j++){nodes[j].active=i===j;nodes[j].powered=j<i}
  a.progress=i
  gate.open=i===6
  if(gate.open)exitAge+=dt
  if(exitAge>1.26&&(x||z||lift)&&pos.distanceTo(gate.at)<(level?1.65:1.39))passed=true
  diver?.pose(time,dt,x,z,lift,pitch,working)
  firstPerson(cam,pos,yaw,pitch,walk)
  illuminate?.(light)
  a.update(time,dt);renderer.render(scene,cam)
  v.copy(target(i));v.y+=i===6?0:1.16;v.project(cam)
  if(v.z>1)v.x=sin(Math.atan2(target(i).x-pos.x,pos.z-target(i).z)+yaw)>=0?1:-1
  return v
 }
 function launch(s,fx){
  diver?.remove();diver=null;illuminate=null;a.dispose();scene=new T.Scene();a=art(scene);time=0
  action=actionStage(a,s,cam,fx);a.batch(scene)
  return action
 }
 function race(dt,x,y){
  const status=action.step(dt,x,y)
  time+=dt;a.update(time,dt);renderer.render(scene,cam)
  return status
 }
 return {launch,race,viewpoint:()=>({x:pos.x,z:pos.z,yaw,pitch}),get crossed(){return passed},get elevation(){return pos.y},offset:i=>target(i).y-pos.y,enter,resize,jump,look,face,near,draw,preview:(i,n)=>{nodes[i].dial=n}}
}
