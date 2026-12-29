import {entry,finish} from './rush.js'
export const origin=entry+finish
export const center=11.6,radius=14.35
export const islands=[[7,-4,1.86],[14,-4,1.57],[7,6,2],[15,5,1.53]]
export const labStations=[
 ['Coolant',1,3,-7,'Find the blue coolant bottles in the left garden.'],
 ['Pressure',0,10,-11,'Follow the garden rim to the pink gauge.'],
 ['Power rods',2,18,-8,'Wake the orange rods past the gauge.'],
 ['Shield',1,19,6,'Follow the outer ring to the purple shield.'],
 ['Life support',3,11,11,'Restart the green heartbeat by the tanks.'],
 ['Pod release',0,13.3,0,'Open the pod from the side facing the exit.'],
 ['Flight pack',null,center,0,'The pilot is free! Take the flight pack from the pod.'],
 ['Airlock',null,25,0,'Take the pilot through the green airlock.']
].map(([name,station,s,v,guide])=>({name,station,s,v,guide}))
export const layout=labStations.slice(0,6).map(t=>[t.name,t.station])
export const cache=[17.5,11],cargo=[[17.5,9.5,1.05],[16.4,10,1.95]]
export function laboratory(){
 const state={
   kind:'lab',phase:0,clock:0,free:0,opened:0,star:false,
   get target(){return labStations[this.phase]},
   deck(s,v){
     let h=1
     for(const [x,z,y] of cargo)if(Math.abs(s-x)<.77&&Math.abs(v-z)<.77)h=Math.max(h,1+y)
     return h
   },
   allowed(s,v,y){
     if(s< -2.7||s>25.2||Math.hypot(s-center,v)>radius||this.deck(s,v)>y+.01)return false
     if(s>23.35&&(Math.abs(v)>2.1||this.opened<1))return false
     if(Math.hypot(s-center,v)<2.03||s>13.1&&s<14.25&&Math.abs(v)<1.52)return false
     for(let j=0;j<5;j++){const p=labStations[j];if(Math.abs(s-p.s)<1.67&&Math.abs(v-p.v)<1.35)return false}
     if(islands.some(([x,z,r])=>Math.hypot(x-s,z-v)<r+.22))return false
     if(s>22&&Math.abs(v)>2.2||s<.42&&Math.abs(v)>2.32)return false
     if([4,13,20].some(x=>Math.hypot(Math.abs(v)-(x===13?13:10),s-x)<.84))return false
     return true
   },
   near(s,v){
     const p=this.target
     if(!this.star&&Math.hypot(s-cache[0],v-cache[1])<1.2)return 9
     if(this.phase===6&&this.free<1.7||this.phase===5&&s<13.45)return -1
     return Math.hypot(s-p.s,v-p.v)<(this.phase===6?3.5:2.92)?this.phase:-1
   },
   update(dt,fx){
     if(Math.floor(this.clock/4)!==Math.floor((this.clock+dt)/4))fx('bubble')
     this.clock+=dt
     if(this.phase>=6){
       if(this.free<1.4&&this.free+dt>=1.4)fx('charge')
       this.free+=dt
     }
     if(this.phase===7)this.opened=Math.min(1,this.opened+dt)
   }
 }
 return state
}
