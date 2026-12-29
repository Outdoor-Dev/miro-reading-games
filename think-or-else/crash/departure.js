import {group,lump,glow,pi,tau} from './model.js'
import {pass} from './canyon.js'
import {origin} from './expedition.js'

const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>{const t=clamp(x);return t*t*(3-2*t)}
export const duration=11.8
// The launch model is shared with defense. Only this sequence owns the lens.
export function departure(view){
 const {root,ship,pilot,jets,aura,powerUp}=view
 const dust=group(root,0,0,-185),end=group(root,0,0,-185)
 for(let j=0;j<48;j++)lump(dust,j%2?'#ed9356':'#bb73bb',0,0,0,1,1,1)
 for(let j=0;j<4;j++){
   const ray=lump(end,'!#ffffaf',0,0,0,.28,4,.32)
   ray.rotation.z=j*pi/4
 }
 glow(end,'#75fcff',0,0,0,15,.98)
 function reset(){
   dust.visible=end.visible=false
   ship.visible=true;ship.rotation.set(0,0,0);ship.position.set(0,0,-185)
   pilot.root.rotation.set(0,0,0);pilot.root.scale.setScalar(1)
 }
 reset()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 return {reset,draw(t,eyes){
   const close=ease((t-1.75)/2.6),lift=ease((t-3.2)/5),flight=clamp((t-6.6)/3.4)**2
   const bank=reduced.matches?0:Math.sin(pi*lift)
   powerUp(t,9)
   const h=1.25-.56*Math.sin(pi*ease((t-1.8)/2.3))+lift*12.8+flight*49
   const x=flight*16-1.85*bank,z=-185-flight*43
   ship.position.set(x,h,z);ship.rotation.set(-.08*bank,.36*bank+.63*flight,.14*bank-.11*lift-.36*flight)
   ship.visible=t<10
   jets.scale.y=.73+ease((t-1.6)/2)*1.78+.12*Math.sin(t*13)
   aura.material.opacity=.55+.34*lift
   pilot.pose(0,true,t+.16)
   pilot.root.rotation.z=.18*Math.sin(t*4)*clamp(2.2-t)
   pilot.root.scale.setScalar(1+.11*Math.sin(pi*ease(t/2)))
   dust.visible=t>2.1&&t<8.6
   if(dust.visible)dust.children.forEach((o,j)=>{
     const a=tau*j/48+.29*t,q=clamp((t-2.1-j%4*.28)/5.6),r=3+q*(13+j%4)
     o.position.set(Math.cos(a)*r,.5+Math.sin(pi*q)*(j%3+.8),Math.sin(a)*r)
     o.scale.setScalar(Math.sin(pi*q)*(1.24+j%4*.41))
   })
   end.position.set(16,63.05,-228);end.rotation.z=.72*t;end.visible=t>=10
   end.scale.setScalar(.015+1.63*Math.sin(pi*clamp((t-10)/1.8)))
   const wide=reduced.matches?1:close
   eyes.position.set(pass[0]+origin+174-14*wide,8.3-4.4*wide,pass[1]-4*wide)
   eyes.lookAt(pass[0]+origin-(-179-6*wide-43*flight),h+7.2-2*wide,pass[1]+x)
   eyes.updateMatrixWorld()
 }}
}
