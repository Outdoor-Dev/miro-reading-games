import {enamel} from './comic.js'
import * as T from './assets/three.js'
export const pi=Math.PI, tau=2*pi, V=(...a)=>new T.Vector3(...a)
let seed=1623
export const rand=()=>((seed=seed*16807%2147483647)/2147483647)
export const range=(a,b)=>a+rand()*(b-a)
export function place(p,o,x=0,y=0,z=0){
  p.add(o);o.position.set(x,y,z);return o
}
export const group=(p,...xyz)=>place(p,new T.Group(),...xyz)
const mats=new Map()
export function mat(c){
  if(c.isMaterial)return c
  if(!mats.has(c))mats.set(c,c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1)}):enamel(c))
  return mats.get(c)
}
export function mesh(p,geo,c,...xyz){return place(p,new T.Mesh(geo,mat(c)),...xyz)}
const cube=new T.BoxGeometry(), flat=new T.PlaneGeometry(),ico=new T.DodecahedronGeometry(1,0)
export function box(p,c,x,y,z,w,h,d){
 const o=mesh(p,cube,c,x,y,z);o.scale.set(w,h,d);return o
}
export function plate(p,c,x,y,z,w,h,d,k=.08){
 k=Math.min(k,h/2,w/2)
 let s=new T.Shape();s.moveTo(k-w/2,-h/2)
 for(let [u,v] of [[k,0],[w-k,0],[w,k],[w,h-k],[w-k,h],[k,h],[0,h-k],[0,k]])s.lineTo(u-w/2,v-h/2)
 s.closePath()
 let geo=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).translate(0,0,-d/2)
 return mesh(p,geo,c,x,y,z)
}
export function cyl(p,c,x,y,z,r,h,b=r,s=16){
 return mesh(p,new T.CylinderGeometry(r,b,h,s),c,x,y,z)
}
export function lump(p,c,x,y,z,w,h,d){
 const o=mesh(p,ico,c,x,y,z);o.scale.set(w,h,d);return o
}
export function tube(p,c,points,r=.05,num=16){
 const path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
 const o=mesh(p,new T.TubeGeometry(path,num,r,7),c)
 o.path=path;return o
}
export function canvas(w,h,paint){
 const el=document.createElement('canvas');el.width=w;el.height=h
 paint(el.getContext('2d'),w,h)
 let tx=new T.CanvasTexture(el);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx
}
export function face(p,texture,x,y,z,w,h,transparent=false){
 const o=mesh(p,flat,new T.MeshBasicMaterial({map:texture,transparent,depthWrite:!transparent}),x,y,z)
 o.scale.set(w,h,1);return o
}
export function label(p,str,x,y,z,w,h,color='#ceffff',bg='#111226',font='bold 66px monospace'){
 return face(p,canvas(Math.round(96*w/h),96,(c,W,H)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   c.font=font;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,51,W*.95)
 }),x,y,z,w,h)
}
const fade=canvas(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64)
 for(let [n,a] of [[0,1],[.25,.67],[.65,.17],[1,0]])g.addColorStop(n,'rgba(255,255,255,'+a+')')
 c.fillStyle=g;c.fillRect(0,0,128,128)
})
export function glow(p,c,x,y,z,size,opacity=.5){
 const o=place(p,new T.Sprite(new T.SpriteMaterial({color:c,map:fade,opacity,blending:T.AdditiveBlending,depthWrite:false})),x,y,z)
 o.scale.set(size,size,1);return o
}
export function pool(p,c,x,y,z,w,d,opacity=.8,add=false){
 let o=face(p,fade,x,y,z,w,d,true)
 o.rotation.x=-pi/2;o.material.color.set(c);o.material.opacity=opacity
 if(add)o.material.blending=T.AdditiveBlending
 return o
}
// Batch fixed colored geometry by material into spatial chunks. Leave textured and moving parts live.
export function bake(root){
 root.updateWorldMatrix(true,true)
 let inv=root.matrixWorld.clone().invert(), batches=new Map(), remove=[]
 root.traverse(o=>{
  if(!o.isMesh||o.material.map||o.material.transparent||o.userData.live)return
  const m=o.material,g=o.geometry
  if(!batches.has(m))batches.set(m,{p:[],n:[]})
  const {p,n}=batches.get(m), transform=inv.clone().multiply(o.matrixWorld), normal=new T.Matrix3().getNormalMatrix(transform)
  const v=V()
  for(let i=0;i<(g.index?.count??g.attributes.position.count);i++){
    let j=g.index?g.index.getX(i):i
    v.fromBufferAttribute(g.attributes.position,j).applyMatrix4(transform);p.push(v.x,v.y,v.z)
    v.fromBufferAttribute(g.attributes.normal,j).applyNormalMatrix(normal);n.push(v.x,v.y,v.z)
  }
  remove.push(o)
 })
 remove.forEach(o=>o.removeFromParent())
 for(let [m,{p,n}] of batches){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3))
   mesh(root,geo,m)
 }
}
export function disposeTree(root){
 root.traverse(o=>{
  if(o.geometry&&![cube,flat,ico].includes(o.geometry))o.geometry.dispose()
  if(o.material?.map&&o.material.map!==fade){o.material.map.dispose();o.material.dispose()}
 })
 root.clear()
}
