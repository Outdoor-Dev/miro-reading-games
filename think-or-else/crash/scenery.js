// Local space uses +Y up and -Z forward. Fixed set dressing is merged per
// chunk, including painted vertex colors, so detail needn't cost a draw each.
import * as T from './assets/three.js'
import {group,box,plate,mesh,cyl,label,glow,pi,tau,V} from './model.js'
const paint=new T.MeshBasicMaterial({vertexColors:true})
export function enamelBatch(root){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),pos=[],rgb=[],used=[],v=V()
 root.traverse(o=>{
   if(!o.isMesh||o.material.transparent||o.material.map||o.material.vertexColors)return
   const g=o.geometry,m=inv.clone().multiply(o.matrixWorld),n=new T.Matrix3().getNormalMatrix(m)
   const c=o.material.color||o.material.uniforms?.base?.value
   if(!c)return
   for(let i=0;i<(g.index?.count??g.attributes.position.count);i++){
     const j=g.index?g.index.getX(i):i
     v.fromBufferAttribute(g.attributes.position,j).applyMatrix4(m);pos.push(v.x,v.y,v.z)
     v.fromBufferAttribute(g.attributes.normal,j).applyNormalMatrix(n)
     const l=v.y*.77+v.x*.46+v.z*.38,k=o.material.color?1:l>.7?1.32:l>.04?.93:l>-.48?.55:.28
     rgb.push(c.r*k,c.g*k,c.b*(k<.9?k+.19:k))
   }
   used.push(o)
 })
 used.forEach(o=>o.removeFromParent())
 if(pos.length){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   mesh(root,geo,paint)
 }
 return root
}
export const ring=(p,c,x,y,z,r,w=.065,n=40)=>mesh(p,new T.TorusGeometry(r,w,5,n),c,x,y,z)
export const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export const sides=[-1,1]
export function disc(p,c,x,y,z,r,h=.12,n=32){
 const o=cyl(p,c,x,y,z,r,h,r,n);o.rotation.x=pi/2;return o
}
// A recess behind a sealed iris, with its own asymmetric location mark.
export function iris(p,z,r,word,color,y=3.15){
 const g=group(p,0,y,z);g.rotation.y=pi
 const rim='!'+color
 disc(g,'#182149',0,0,0,r*1.1,.22,12)
 for(const [a,w,c] of [[1,.086,'#6576ac'],[.88,.025,rim],[.61,.048,'#1d2044']])ring(g,c,0,0,.14,a*r,r*w,12)
 for(let j=0;j<12;j++){
   const rib=group(g);rib.rotation.z=j*tau/12
   plate(rib,j%2?'#435490':'#32417e',.04*r,.54*r,.16,.19*r,.59*r,.092,.09).rotation.z=-.35
   box(rib,j%3?rim:'!#fff5ba',0,.965*r,.24,.26*r,.043*r,.07)
 }
 disc(g,'#110e2b',0,0,.224,.478*r,.12,8)
 ring(g,rim,0,0,.302,r*.44,.034,8)
 label(g,word,0,0,.326,r*.75,r*.22,color,'#0c1435')
 for(const d of sides)for(let j=0;j<5;j++)box(g,j%2?rim:'!#fffcac',d*r*(1.19+j*.15),0,.2,.075*r,.61*r,.09).rotation.z=.36*d
 return g
}
export function starfield(root,x,y,z,r,c){
 const g=group(root,x,y,z)
 const globe=mesh(g,new T.SphereGeometry(r,28,18),c)
 for(let i=-3;i<=4;i++){
   const h=i*.19
   cyl(g,i%2?'!#ffad6e':'!#ff6e9e',0,h*r,0,r*Math.sqrt(1-h*h)+.04,.04*r,r*Math.sqrt(1-h*h)+.04,36)
 }
 g.rotation.z=.24
 const orbit=group(g);orbit.rotation.x=1.34
 for(const a of [1.25,1.42,1.68])ring(orbit,'!#fff5aa',0,0,0,r*a,r*(a===1.42?.044:.013),48)
 glow(g,'#ff7777',0,0,0,r*5,.56)
 return globe
}
// Each transition is keyed to the room clock, independent of frame rate.
// Reset when the cached scenery is reused for another playthrough.
export function sequencer(){
 const starts=[]
 let previous=-1
 return (time,count)=>{
   if(time<previous)starts.length=0
   previous=time
   starts.length=count
   for(let i=0;i<count;i++)starts[i]??=time
   return (i,span=1,delay=0)=>i<count?smooth((time-starts[i]-delay)/span):0
 }
}
