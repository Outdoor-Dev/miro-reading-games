// Shared painted horizon. The sun, mesas, silhouettes and canopy live at
// different distances, so they separate as the player crosses a clearing.
import * as T from './assets/three.js'
import {group,mesh,box,cyl,lump,tube,glow,canvas,pi,tau} from './model.js'
import {enamelBatch as batch,ring} from './scenery.js'
export function horizon(root,center,garden=false,orbit=false){
 const g=group(root,0,0,-center)
 if(!orbit){
   const sky=canvas(1536,768,(c,w,h)=>{
     const grad=c.createLinearGradient(0,90,0,435)
     const stops=garden?['#100851','#16479e','#158fcc','#8bfbd1','#8548d2']:['#0a1358','#3725a1','#c743b4','#ff984f','#92305a']
     stops.forEach((x,i)=>grad.addColorStop(i/4,x))
     c.fillStyle=grad;c.fillRect(0,0,w,h)
     for(let i=0;i<1250;i++){
       c.fillStyle=i%4?'#fff4dd':'#86f9ff'
       c.fillRect(i*107.249%w,(1+Math.cos(i*78.4))*175,1+i%3*.54,1.22)
     }
   })
   mesh(g,new T.SphereGeometry(102,44,24),new T.MeshBasicMaterial({side:T.BackSide,map:sky}))
   const moon=group(g,garden?-31:34,19,-56)
   moon.rotation.y=garden?.51:-.5
   mesh(moon,new T.CircleGeometry(10,56),'!#fff6b3')
   ring(moon,'!#fffdd6',0,0,0,11,.11)
   for(let i=0;i<5;i++)box(moon,garden?'!#88eadf':'!#ff988f',0,-7+i*1.29,.1,13+i*1.65,.71-i*.12,.12)
   glow(moon,'#ffbf57',0,0,-.3,48,.67)
 }
 const ground=orbit?-8:0
 cyl(g,garden?'!#125678':'!#ad476e',0,ground-.62,0,84,1,84,40)
 for(let i=0;i<52;i++){
   const a=i*2.4,r=33+i%7*5,x=Math.sin(a)*r,z=Math.cos(a)*r,h=4+(i*7%13)
   const peak=group(g,x,ground,z)
   peak.rotation.y=a
   const face=garden?['#166f82','#209497','#7be976']:['#873965','#e46465','#ff9a64']
   if(i%2){
     lump(peak,garden?'!#3872a3':'!#823782',0,0,0,9,h+2,7)
     continue
   }
   for(let k=0;k<3;k++)cyl(peak,face[k],0,h*(.32+k*.29),0,4.6-k*.9,h*(k?.2:.68),6-k,7)
   cyl(peak,face[0],0,h*.47,0,3.2,h*.78,4,7)
 }
 batch(g)
}
export function cactus(g,x,z,h=4){
 const p=group(g,x,0,z);p.scale.setScalar(h/4)
 for(const d of [-1,0,1]){
   const a=group(p,d*.82,d===0?0:d===1?1.43:2,0),k=d?1.25:4
   if(d)box(a,'#148485',-d*.42,0,0,1,.48,.47)
   cyl(a,'#118780',0,k*.5,0,.28,k,.33,8)
   lump(a,'#4eedb2',0,k,0,.29,.33,.29)
   for(let i=0;i<4;i++)box(a,'!#7effa1',.296*Math.cos(pi*i/2),k*.5,.296*Math.sin(pi*i/2),.04,k,.04)
 }
 for(let j=-1;j<=1;j++)lump(p,'!#ff4ca4',j*.16,4.33,0,.12,.23,.12).rotation.z=-j*.61
}
// Irregular leaf whorls around a luminous, spring-loaded flower.
export function grove(root,sites){
 const bed=group(root),flowers=[],dust=group(root)
 for(const [i,[x,s,size]] of sites.entries()){
   const g=group(bed,x,0,-s),stem=group(root,x,0,-s)
   g.scale.setScalar(size*.69);stem.scale.setScalar(size)
   for(let j=0;j<10;j++){
     const a=group(g);a.rotation.y=j*2.4
     const leaf=lump(a,['#158385','#21c693','#96e548'][j%3],0,1,1,.46,.23,1.6)
     leaf.rotation.x=-.43-(j%3)*.15
     box(a,'!#7ceeca',0,1.21,1,.036,.04,2.51).rotation.x=leaf.rotation.x
   }
   tube(stem,'#215670',[[0,0,0],[.31,2,0],[0,3.55,0]],.14,7)
   for(let j=0;j<7;j++){
     const a=group(stem,0,3.55,0);a.rotation.y=j*tau/7
     lump(a,['#ff54ae','#8546f4','#29d5b6'][i%3],0,.2,.61,.43,.28,.99).rotation.x=-.41
     lump(a,'!#ffdc64',0,.53,1.25,.11,.12,.26)
   }
   lump(stem,'!#fff06b',0,4,0,.43,.38,.43)
   batch(stem)
   const aura=glow(stem,i%2?'#ff65cd':'#adff6a',0,4,0,4,.48)
   flowers.push({stem,aura,x,s})
 }
 for(let i=0;i<87;i++)lump(dust,i%2?'!#fffb90':'!#9fffee',Math.sin(23*i)*13,2+i*3.38%7,-sites[0][1]-16*Math.cos(i*3.7),.036,.066,.036)
 batch(bed);batch(dust)
 return (s,v,t,n)=>{
   dust.position.y=.68*Math.sin(t);dust.position.x=Math.sin(.65*t)
   flowers.forEach(({stem,aura,x,s:z},i)=>{
     const near=Math.max(0,1-Math.hypot(v-x,s-z)/5)
     stem.rotation.z=.074*Math.sin(t+i*2)+Math.sign(v-x)*near*.34
     stem.rotation.x=.05*Math.cos(t+i)+Math.sign(s-z)*near*.22
     aura.material.opacity=(i%6<n?.69:.18)+.1*Math.sin(t*3+i)
   })
 }
}
