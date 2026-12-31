import * as T from '../crash/assets/three.js'
import {takeStar} from '../crash/franchise.js'
import {group,sin,cos,pi} from './art.js'
// Shared geometry and halo, matching the four-point pickup in sea/voyage.
let core,lit,glint
export function star(node,x,height,z){
 if(!core){
  const shape=new T.Shape()
  for(let j=0;j<8;j++){const r=j%2?.16:.54;shape[j?'lineTo':'moveTo'](sin(j*pi/4)*r,cos(j*pi/4)*r)}
  shape.closePath()
  core=new T.ExtrudeGeometry(shape,{depth:.08,bevelSize:.04,bevelThickness:.04,bevelSegments:2})
  lit=new T.MeshBasicMaterial({color:0xffde41})
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128
  const c=canvas.getContext('2d'),fade=c.createRadialGradient(64,64,0,64,64,64)
  for(const [n,alpha] of [[0,1],[.25,.67],[.65,.17],[1,0]])fade.addColorStop(n,'rgba(255,255,255,'+alpha+')')
  c.fillStyle=fade;c.fillRect(0,0,128,128)
  glint=new T.SpriteMaterial({color:0xffbb00,map:new T.CanvasTexture(canvas),opacity:.88,blending:T.AdditiveBlending,depthWrite:false})
 }
 const o=group(node,x,height,z),halo=new T.Sprite(glint)
 halo.scale.set(2.2,2.2,1);o.add(new T.Mesh(core,lit),halo)
 o.userData.height=height
 return o
}
export function pickups(stars,t,cam,collect,working){
 for(const {mesh:o,key} of stars)if(o.visible){
  o.rotation.y=t*1.76;o.position.y=o.userData.height+.112*sin(2*t)
  if(!working&&cam.position.distanceTo(o.position)<1.36)takeStar(key,()=>{o.visible=false},collect)
 }
}
