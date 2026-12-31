import * as T from '../crash/assets/three.js'
import {panorama,group,batch,release} from './art.js'
import {workshop} from './treasury.js'
import {gardens} from './garden.js'
import {star,pickups} from './pickup.js'
import {daylight} from './sunInk.js'
import {relic} from './relics.js'
import {dig} from './dunes.js'
import {city} from './delta.js'
import {vault} from './vault.js'
export function land(scene,s,route,renderer,mobile,fx){
 const shop=workshop(),stat=group(scene),env=panorama(scene,stat,s,52)
 const blocks=[],block=(x,d,w,l=w)=>blocks.push([x,d,w,l])
 const a=[dig,null,city,vault][s](scene,stat,shop,gardens(shop),block,fx)
 const floor=d=>a.floor?.(0,d)??0
 const seals=route.map(([x,d],j)=>{
  block(x,d,j===4&&s===0||j===5&&s===2?1.95:1.59)
  return relic(scene,shop,s,j,x,a.floor?.(x,d)??0,-d)
 })
 const {exit}=a
 const stars=[[[8,11,'desert'],[-10,28,'base0']],null,[[3.6,10.6,'crater',-1.63]],[[11,15,'ship']]][s].map(([x,d,key,h=1.32])=>({mesh:star(scene,x,h,-d),key}))
 const spot=new T.PointLight(0x24ffff,6,5);scene.add(spot)
 batch(stat)
 const shade=daylight(scene,renderer,mobile)
 if(s>1){
  scene.children.find(o=>o.isHemisphereLight).intensity=2
  scene.children.find(o=>o.isDirectionalLight).intensity=3.7
 }
 shop.capture(scene,renderer);a.init?.()
 const q=seals.map(()=>0)
 function allowed(x,z,i){
  const d=-z
  if(d< -2.8||d>exit+(s===3?19:1)||Math.abs(x)>(s===3?19.4:13.7))return false
  if(blocks.some(([u,v,w,l])=>Math.abs(u-x)<w&&Math.abs(v-d)<l))return false
  return a.allowed(x,d,q)
 }
 function update(t,dt,cam,i,collect,working){
  env(t,cam)
  seals.forEach((o,j)=>{o.update(t,dt,i);q[j]=o.progress})
  if(i<6)spot.position.copy(seals[i].base.position).y+=2.6
  else spot.intensity=0
  a.update(t,q)
  pickups(stars,t,cam,collect,working)
 }
 const target=i=>i===6?new T.Vector3(0,1.54,-exit):seals[i].base.position.clone().add(new T.Vector3(0,1.62,0))
 return {floor,seals,target,allowed,update,exit,move:a.move,jump:a.jump,dive:a.dive,get wet(){return a.wet},dispose(){shade();shop.dispose()}}
}
