import {temple} from './temple.js'
import {project} from './projection.js'
import {reel} from './film.js'
import {inkPass} from './sunInk.js'
import * as T from '../crash/assets/three.js'
import {cos,sin,release} from './art.js'
import {challenge} from './trials.js'
import {motion} from '../crash/motion.js'
export const routes=[
 [[0,4],[-6,10],[-7,17],[-1,23],[6,27],[3,34]],
 [[-.53,6],[10.8,10],[10.8,20],[0,23],[-10.8,26],[0,34]],
 [[0,6],[-8,13],[-8,23],[6,23],[9,34],[0,42]],
 [[0,5],[-8,9],[-11,18],[-5,29],[4,31],[10,20]]
]
import {land} from './lands.js'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export function view(canvas,mobile,fx){
 const renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'})
 const cam=new T.PerspectiveCamera(67,1,.08,310),scene=new T.Scene()
 let area,level,action,yaw,pitch,time,dy,hop,jumps,solved,disposed=false
 function resize(){
 if(disposed)return
 const w=innerWidth,h=innerHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((mobile?680000:1210000)/w/h)))
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
 if(area||action)render()
 }
 resize()
 let paint,ornament,polished=false
 function clear(){
   action?.dispose?.();action=null;area?.dispose?.();area=null;ornament?.dispose();ornament=null
   release(scene);polished=false
 }
 const render=()=>polished?(paint??=inkPass(renderer,cam))(scene,cam,mobile):renderer.render(scene,cam)
 function enter(n){
 clear();action=null;level=n;polished=true;area=n===1?temple(scene,routes[1],renderer,mobile,fx):land(scene,n,routes[n],renderer,mobile,fx);yaw=0;pitch=0;dy=hop=jumps=time=solved=0
 cam.position.set(0,area.floor(0)+1.68,0);cam.rotation.set(0,0,0,'YXZ')
 }
 function film(end,cb,playback){
  clear();polished=true
  ornament=reel(scene,cam,renderer,mobile,fx,end)
  project({...playback,end,crew:fx.crew,render,shoot:ornament.shoot,finish:cb})
 }
 const near=i=>i<6&&area.target(i).distanceTo(cam.position)<3.42
 function draw(dt,i,x,z,collect,working){
 time+=dt
 const p=cam.position,rate=dt*6.35/Math.max(1,Math.hypot(x,z))
 const X=p.x+(x*cos(yaw)-z*sin(yaw))*rate,Z=p.z+(-z*cos(yaw)-x*sin(yaw))*rate
 if(area.allowed(X,p.z,i))p.x=X
 if(area.allowed(p.x,Z,i))p.z=Z
 if(area.move)area.move(p,dt,time)
 else{
 dy-=motion.gravity*dt;hop=Math.max(0,hop+dy*dt)
 if(!hop)jumps=dy=0
 p.y=area.floor(-p.z)+1.68+hop
 }
 cam.rotation.set(pitch,yaw,0,'YXZ')
 area.update(time,dt,cam,i,collect,working)
 render()
 const v=area.target(i);const off=v.clone().applyMatrix4(cam.matrixWorldInverse)
 v.project(cam)
 if(off.z>=0){v.x=off.x>=0?1:-1;v.z=2;v.y=0}
 return v
 }
 return {resize,film,enter,draw,near,viewpoint:()=>({x:cam.position.x,z:cam.position.z,yaw,pitch}),get wading(){return area&&(level===1||level===2)&&cam.position.y<1.28},look:(dx,dy)=>{if(!action){yaw-=dx;pitch=clamp(pitch-dy,-1.2,1.2)}},
 dive(){area?.dive?.()},
 jump(){if(action)action.jump();else if(area?.jump)area.jump();else if(jumps<2){dy=motion.launch;jumps++}},
 solve(i){solved=i+1;area.seals[i].progress=.02;fx.air(138,1,.42,580)},
 preview(i,n){if(area?.seals[i])area.seals[i].gear.scale.setScalar(n?1.16:1)},
 get crossed(){return solved===6&&area.seals[5].progress>.85&&Math.hypot(cam.position.x,cam.position.z+area.exit)<2.15},
 launch(s,callbacks){clear();polished=true;cam.rotation.set(0,0,0,'YXZ');action=challenge(scene,cam,s,callbacks,renderer);return action},
 race(...args){const r=action.update(...args);render();return r},
 dispose(){disposed=true;clear();paint?.dispose();renderer.dispose()}
 }
}
