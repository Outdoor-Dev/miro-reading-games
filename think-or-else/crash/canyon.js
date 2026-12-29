// A locked sign on the edge of the existing desert, never a second playable map.
import * as T from './assets/three.js'
import {group,box,plate,label,cyl,glow,bake,mat,pi,mesh,tube,lump} from './model.js'
export const pass=[12,-3.42,0,'Cactus Canyon']
const rotation=-1.39
// Gate-local depth is positive inside the crash site. The preview hands
// off only after the player has crossed the open threshold between the posts.
export function threshold(x,z,elapsed){
 const dx=x-pass[0],dz=z-pass[1]
 const depth=dx*Math.sin(rotation)+dz*Math.cos(rotation)
 const across=Math.abs(dx*Math.cos(rotation)-dz*Math.sin(rotation))
 const lane=across<2.68
 const clear=lane&&elapsed>=2
 return {allowed:depth>.76||clear,inside:clear&&depth<-.13,aisle:lane&&depth<1.5}
}
export function trailhead(scene){
 const gate=group(scene,pass[0],0,pass[1])
 gate.rotation.y=rotation
 const posts=group(gate),arrows=[],flash=[]
 // Extend the pass into a shaded throat instead of exposing the map edge.
 for(const d of [-1,1]){
   box(posts,'#521952',d*3.4,2.2,-2,.9,5.5,4.6)
   for(let i=1;i<=3;i++)box(posts,'!#51fff0',d*2.92,2.28,-i,.085,4.3,.13)
 }
 box(posts,'#241134',0,4.83,-2,7,.8,4.3)
 for(const side of [-1,1]){
   const x=side*3.26
   box(posts,'#1e0f34',x,2.6,0,.49,5.2,.76)
   box(posts,'#b73d65',x,2.6,.37,.28,5.2,.08)
   for(let j=0;j<11;j++)box(posts,j%2?'!#ffa834':'#17112f',x,j*.29+.41,.47,.37,.188,.11).rotation.z=-.384
   cyl(posts,'#301639',x,5.39,.03,.25,.38)
   flash.push(lump(gate,'!#ff337a',x,5.61,.02,.217,.27,.217))
   flash.push(glow(gate,'#ff196d',x,5.64,.21,2.81))
 }
 plate(posts,'#140923',0,4.61,0,7.45,1.57,.98,.3)
 plate(posts,'!#ff3e98',0,4.61,.5,7.25,1.39,.09,.23)
 const sign=label(gate,'CACTUS CANYON',0,4.63,.56,6.85,1.15,'#ffe955','#190c36','italic bold 79px sans-serif')
 for(let i=-1;i<=1;i++){
   const mark=group(gate,i*1.42,2.92,.35)
   for(let s of [-1,1])box(mark,'!#4cfff4',0,.21*s,0,.71,.157,.107).rotation.z=-s*.69
   glow(mark,'#00dbc8',0,0,0,1.8,.68);arrows.push(mark)
 }
 const barrier=group(gate,0,1.45,.34)
 box(barrier,'#2a093c',0,0,0,6.14,.53,.21)
 for(let i=-8;i<=8;i++)box(barrier,i%2?'!#ff3565':'!#ffbe46',i*.35,0,.124,.279,.412,.06).rotation.z=-.33
 bake(posts);bake(barrier)
 const bogey=group(scene)
 cyl(bogey,'#511b7e',0,0,0,.57,.28,1.13)
 cyl(bogey,'!#31ffed',0,-.17,0,1.07,.064,.75)
 lump(bogey,'!#a1ff17',0,.179,0,.47,.37,.47)
 glow(bogey,'#96ff04',0,.25,0,1.9)
 const stream=tube(bogey,'!#ff49df',[[0,-.08,0],[0,.01,-1.2],[0,.63,-3.7]],.061,6)
 return (t,elapsed)=>{
    const open=elapsed>0
    sign.material.color.set(open?'#ffffff':'#a77aaa')
    arrows.forEach((o,j)=>{o.visible=open&&(elapsed*2.5+3-j)%3<2.36})
    barrier.position.y=1.45-Math.min(1,Math.max(0,elapsed-1))*2
    flash.forEach(o=>{o.visible=open||Math.cos(t*3)>0})
    bogey.visible=open
    if(open){
      bogey.position.set(9.8+Math.sin(elapsed*2),5.92+Math.sin(elapsed*3.1)*.22,-7+Math.min(7,elapsed*1.68))
      bogey.rotation.z=Math.sin(t*3)*.24
      stream.visible=elapsed<4
    }
 }
}
