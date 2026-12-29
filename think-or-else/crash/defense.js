import {hitTime} from './impact.js'
// Rendering and collision use the same deck coordinates and half-depth.
export const sweep={start:169.2,end:153.6,speed:16,depth:.36,height:.46}
// A phase retains its hit on a retry. Positions are deck-local and camera independent.
export const barricade=[
 {name:'Claw strike',width:1.5,delay:2.4,side:0},
 {name:'Twin claws',width:2,delay:1.9,side:0},
 {name:'Left coil',width:1.7,delay:2.4,side:-1},
 {name:'Right coil',width:1.7,delay:2.4,side:1},
 {name:'Shock wave',width:4.8,delay:2.3,side:0},
 {name:'Last stand',width:4.8,delay:1.95,side:0}
]
export function defense(pattern=barricade){
 return {
   kind:'defense',clock:0,phase:0,age:0,retries:0,burst:0,miss:0,lock:null,open:0,attack:false,front:null,tagged:false,hit:0,
   get won(){return this.phase>=pattern.length},
   get move(){return pattern[this.phase]||pattern.at(-1)},
   get last(){return this.phase===pattern.length-1},
   get percent(){return Math.round(this.phase*100/pattern.length)},
   get lane(){return this.move.side+1},
   get target(){return {s:174,v:this.move.side*4}},
   get limit(){return this.move.delay+Math.min(2,this.retries)*.6},
   get fraction(){return Math.min(1,this.age/this.limit)},
   deck(){return 1},
   allowed(s,v){return s>=154.6&&s<=168&&Math.abs(v)<=8.3},
   facing(s,v,yaw){
     // Generous horizontal lock. Aiming never turns the camera for the player.
     return yaw==null||Math.cos(Math.atan2(s-this.target.s,v-this.target.v)-yaw)>.47
   },
   near(s,v,feet,yaw){
     return this.won||this.burst||!this.open||!this.facing(s,v,yaw)||this.move.side&&v*this.move.side<1.9?-1:this.lane
   },
   fire(s,v,fx,yaw){
     if(this.near(s,v,null,yaw)<0)return false
     this.from={s,v};this.burst=this.last?2.5:.78
     this.open=0;fx('zap');return true
   },
   update(dt,fx,s,v,feet=1,yaw){
     if(this.won)return
     this.clock+=dt
     this.hit=Math.max(0,this.hit-dt)
     if(this.burst){
       if(this.last&&this.burst>1.95&&this.burst-dt<=1.95){fx('spark');fx('hatch')}
       this.burst=Math.max(0,this.burst-dt)
       if(!this.burst){
         this.phase++;this.retries=this.age=0;this.lock=null;fx(this.phase%2?'insert':'power')
       }
       return ''
     }
     if(this.miss){this.miss=Math.max(0,this.miss-dt);return 'Toasted sneakers! Try that dodge again.'}
     if(this.open){
       this.open=Math.max(0,this.open-dt)
       if(!this.open){this.retries++;this.lock=null;this.age=0;return ''}
       if(!this.facing(s,v,yaw))return 'Turn toward Barricade!'
       return this.near(s,v)<0?(this.move.side<0?'← Move left':'Move right →'):'Gold target locked  •  FIRE!'
     }
     if(this.clock<1.55)return 'BARRICADE  •  Launch blocked!'
     if(this.lock===null){this.lock=this.phase<2?v:0;fx('scan')}
     if(!this.attack){
       this.age+=dt
       if(this.fraction===1){
         this.attack=true;this.front=sweep.start;this.tagged=false;fx('zap')
       }
     }else{
       // Test the entire distance crossed this tick, even on a slow device.
       const previous=this.front
       this.front=Math.max(sweep.end,previous-sweep.speed*dt)
       if(!this.tagged&&s>=this.front-sweep.depth&&s<=previous+sweep.depth&&
           Math.abs(v-this.lock)<this.move.width&&feet<this.deck()+sweep.height){
         this.tagged=true;this.hit=hitTime;fx('caught')
       }
       if(this.front===sweep.end){
         this.attack=false;this.front=null
         if(this.tagged){
           this.miss=.94;this.retries++;this.age=0;this.lock=null
         }else this.open=5.4+Math.min(4,this.retries)
       }
       if(this.tagged)return 'Toasted sneakers! Try that dodge again.'
       if(this.open)return 'Clear! Aim for gold!'
     }
     const arrival=Math.max(0,this.limit-this.age)+((this.front??sweep.start)-s)/sweep.speed
     return this.phase<2?'Dodge the red lane!':this.phase<4?(this.move.side<0?'← Go left of the shield':'Go right of the shield →'):
       arrival>=0&&arrival<.43?'Jump now!':'Wave! Jump or move to the edge'
   }
 }
}
