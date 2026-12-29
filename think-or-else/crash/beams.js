// A movable light shaft with a horizontal footprint. Local X points across
// the room and local -Z points along it. Gameplay supplies the exact circle.
import * as T from './assets/three.js'
import {mesh,group,pi,tau,pool} from './model.js'

export function projection(root,color){
 const rig=group(root),foot=group(rig)
 const lit=(opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,side:T.DoubleSide,depthWrite:false})
 const disk=mesh(foot,new T.CircleGeometry(1,40),lit(.32))
 const ring=mesh(foot,new T.RingGeometry(.91,1,40),lit(.98))
 const pulse=mesh(foot,new T.RingGeometry(.94,1,40),lit(.88))
 disk.rotation.x=ring.rotation.x=pulse.rotation.x=-pi/2
 pool(foot,color,0,0,0,3,3,.55,true)
 // Fixed rim, shared apex. Shear a unit cone so the tip stays on the lens.
 const geo=new T.CylinderGeometry(.012,1,1,32,1,true).translate(0,.5,0)
 const cone=mesh(rig,geo,lit(.11))
 cone.matrixAutoUpdate=false
 const rays=Array.from({length:3},()=>mesh(foot,new T.RingGeometry(1,1.13,6,1,0,.56),lit(.9)))
 for(const r of rays)r.rotation.x=-pi/2
 rig.visible=false
 return {rig,foot,cone,disk,pulse,show(x,y,z,v,h,s,r,t){
   rig.visible=true
   foot.position.set(v,h,-s);foot.scale.setScalar(r)
   pulse.scale.setScalar(.18+.72*(t%1))
   rays.forEach((ray,i)=>ray.rotation.z=t*1.7+i*tau/3)
   cone.matrix.set(r,x-v,0,v, 0,y-h,0,h, 0,z+s,r,-s, 0,0,0,1)
   cone.matrixWorldNeedsUpdate=true
 }}
}
