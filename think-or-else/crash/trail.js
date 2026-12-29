// Coordinates in metres along the pass and to the player's right at entry.
// Every walkable shelf, pickup and solid uses the same data as the scenery.
export const shelves=[
 [-1,5,-3.6,3.6,0],[5,9,-3.6,3.6,.5],[9,14,-3.6,3.6,1],
 [14,27,-4.6,4.6,1],
 [16,25,-9,-4.6,1],[16,25,-14,-9,1.52],
 [16,25,4.6,14,1],
 [27,30,-3.5,3.5,1],[32.15,35,-3.5,3.5,1],[38.95,45,-3.5,3.5,1]
]
export const parts=[
 {s:11.6,v:0,y:1,name:'Gear',color:'#ffbc20'},
 {s:21.8,v:-12,y:1.52,name:'Prism',color:'#ff439b'},
 {s:20.5,v:12,y:1,name:'Coil',color:'#9aff29'}
]
export const plants=[
 [2.9,-3,3.8],[7.6,3.05,4.5],[13,-3,2.7],[15.4,3.9,3.5],
 [17.3,-5.7,4.3],[21,-6.8,5.1],[24.5,-8.2,3],[18.4,-11.5,3.8],
 [24.4,5.8,3.8],[16.9,11,3.3],[24,12,4.6],[26,-3.7,4],[29,2.9,3],[33.9,-3.1,3.7],[40,3,4]
]
export const beams=[6.8,9.6]
export const hot=(i,t)=>(t+i*2.1)%4.2<2.35
export function floor(s,v){
 for(const [a,b,c,d,h] of shelves)if(s>=a&&s<=b&&v>=c&&v<=d)return h
 if(s>30&&s<38.95&&Math.abs(v)<=3.5)return -2.5
 return null
}
export function trailState(){
 const bag=new Set()
 let clock=0,opening=0,nextShot=0,slow=0
 let shot=null
 return {
   get shot(){return shot},get slowed(){return slow>0},
   // Only the broad, level junction is exposed. Lock the ground point once
   // and give the player a full warning even after returning from a pause.
   attack(dt,s,v,fx){
     if(bag.size===3){shot=null;slow=0;return ''}
     slow=Math.max(0,slow-dt)
     if(shot&&clock-shot.start>=(shot.hit?3.9:2.42))shot=null
     if(!shot&&clock>=nextShot&&s>=14.4&&s<=25.4&&Math.abs(v)<3.65){
       shot={s,v,r:2.04,start:clock,live:false,hit:false}
       nextShot=clock+6.3;fx('charge')
     }
     if(shot){
       const age=clock-shot.start
       if(age<.74){
         shot.s=Math.max(14.4,Math.min(s,25.4));shot.v=Math.max(-3.65,Math.min(v,3.65))
       }
       if(age>=1.8&&!shot.live){shot.live=true;fx('zap')}
       const inside=Math.hypot(s-shot.s,v-shot.v)<shot.r
       if(inside&&shot.live&&!shot.hit){
         shot.hit=true;slow=1.46;nextShot=clock+6;fx('tractor')
       }
       if(age<.74)return 'Move! UFO tracking…'
       if(!shot.live)return inside?'UFO! Move out of the pink ring!':'UFO aiming • Stay clear of pink!'
     }
     return slow?'Hey! I’m not luggage!':''
   },
   bag,get time(){return clock},get gate(){return opening},
   update(dt){clock+=dt;if(bag.size===3)opening=Math.min(1,opening+dt*.82)},
   allowed(s,v,feet){
     const y=floor(s,v)
     if(y===null||y>feet+.001||s>26.72&&opening<.96)return false
     if(s>42&&Math.abs(v)>2.45)return false
     for(const [x,z,h] of plants)if(Math.hypot(x-s,z-v)<.35+h*.14)return false
     if(feet<1.43&&beams.some((z,i)=>Math.abs(z-v)<.19&&hot(i,clock)))return false
     return true
   },
   nearby(s,v,feet){
     return parts.findIndex((p,i)=>!bag.has(i)&&Math.abs(p.y-feet)<.88&&Math.hypot(s-p.s,v-p.v)<1.87)
   },
   goal(s,v){
     if(!bag.has(0))return parts[0]
     if(Math.abs(v)>4.6&&bag.has(v<0?1:2))return {s:20,v:0}
     if(!bag.has(1)||!bag.has(2))return !bag.has(2)&&(v>1||bag.has(1))?parts[2]:parts[1]
     return {s:44,v:0}
   },
   cue(s,v,feet){

     if(s<9&&!bag.has(0))return 'first'
     if(v>5&&!bag.has(2))return 'wait'
     if(v< -5&&!bag.has(1))return 'left'
     if(Math.abs(v)>5)return 'back'
     if(bag.size===3)return 'open'
     if(!bag.has(0))return 'first'
     if(bag.size===1)return 'fork'
     return bag.has(1)?'right':'left'
   }
 }
}
