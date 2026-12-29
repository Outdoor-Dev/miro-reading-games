import {hitTime} from './impact.js'
// Continue the laboratory's local coordinates through its airlock.
export const cells=[
 {s:40,v:-4,h:1.02,digit:7,name:'West ridge'},
 {s:61,v:5,h:1.94,digit:3,name:'Twin arches'},
 {s:86,v:-3.5,h:1.86,digit:9,name:'Broken dish'}
]
export const landing={s:103,v:0,name:'UFO link'},stash=[75,8]
export const shelves=[...cells,{s:58,v:6,h:.93},{s:83,v:-4,h:.94},{s:76,v:6,h:2.12},{s:74,v:6,h:1.03}]
export const fissures=[49,70,94]
const interval=4.6
export const cycle=(time,i)=>(time+1.47*i)%interval
export const active=(time,i)=>cycle(time,i)>2.85
export const blastRadius=1.83
const rules={reach:10,rest:1.14,warn:1.55}
export function chase(){
 let next=3.3,turn=0
 const state={
   kind:'crater',clock:0,opened:0,unlocked:false,phase:0,star:false,bag:new Set(),hit:0,safe:0,pulse:null,shot:null,
   bots:[37,56,68,81,95].map((home,i)=>({home,s:home,v:0,down:0,i})),
   get target(){return cells.find((c,i)=>!this.bag.has(i))||landing},
   get code(){return cells.map((c,i)=>this.bag.has(i)?c.digit:'–').join(' ')},
   deck(s,v){
     let y=1
     for(const p of shelves)if(Math.abs(s-p.s)<1.52&&Math.abs(v-p.v)<1.52)y=Math.max(y,1+p.h)
     return y
   },
   allowed(s,v,y){
     return s>=23.6&&s<=(this.opened===1?108:103.6)&&Math.abs(v)<(s<26||s>101?2.16:9.7)&&this.deck(s,v)<=y+.015
   },
   near(s,v,y){
     if(!this.star&&Math.hypot(s-stash[0],v-stash[1])<1.28)return 9
     for(const [i,p] of cells.entries()){
       if(!this.bag.has(i)&&y>=1+p.h-.01&&Math.hypot(s-p.s,v-p.v)<1.4)return i
     }
     return !this.unlocked&&Math.hypot(s-landing.s,v)<2.64&&this.bag.size===3?7:-1
   },
   fire(s,v,y,fx){
     if(this.pulse)return
     this.pulse={s,v,y:y+1,age:0}
     fx('zap')
     for(const bot of this.bots){
       if(bot.down||Math.hypot(s-bot.s,v-bot.v)>rules.reach)continue
       bot.down=8
       if(this.shot?.bot===bot)this.shot=null
       fx('insert')
     }
   },
   update(dt,fx,s,v,y){
     this.clock+=dt
     if(this.unlocked)this.opened=Math.min(1,this.opened+dt)
     const t=this.clock
     this.hit=Math.max(0,this.hit-dt);this.safe=Math.max(0,this.safe-dt)
     if(this.pulse&&(this.pulse.age+=dt)>rules.rest)this.pulse=null
     for(const bot of this.bots){
       bot.down=Math.max(0,bot.down-dt)
       if(bot.down)continue
       bot.s=bot.home+3*Math.sin(t*.72+bot.i)
       bot.v=5.2*Math.cos(t*.83+bot.i*3.4)
     }
     if(t>=next&&!this.shot&&s>33&&s<99){
       const threats=this.bots.filter(bot=>!bot.down&&Math.hypot(s-bot.s,v-bot.v)<14)
       if(threats.length){
         const bot=threats[turn++%threats.length]
         // The shot has left the moving bot. Freeze both ends of its path.
         this.shot={s,v,y:this.deck(s,v),start:t,bot,from:{s:bot.s,v:bot.v,y:3.16+.42*Math.sin(3*t+bot.i)}}
         fx('scan');next=t+3.55
       }
     }
     const tag=()=>{
       if(this.safe)return
       this.hit=hitTime;this.safe=2.6;fx('caught')
     }
     const shot=this.shot
     if(shot){
       const age=t-shot.start
       shot.progress=Math.min(1,age/rules.warn)
       if(age>=rules.warn&&!shot.burst){
         shot.burst=true;fx('zap')
         if(Math.hypot(s-shot.s,v-shot.v)<blastRadius&&y<shot.y+1.15)tag()
       }
       if(age>rules.warn+.34)this.shot=null
     }
     let warning=''
     for(let i=0;i<fissures.length;i++){
       const d=fissures[i]-s
       if(Math.abs(d)<.57&&active(t,i)&&y<1.79)tag()
       if(d>0&&d<5)warning=active(t,i)?'Jump over the sparks!':'Cross the crack or jump!'
     }
     if(this.hit)return 'Zapped!  •  Static fur!'
     if(shot&&!shot.burst&&Math.hypot(s-shot.s,v-shot.v)<blastRadius)return 'Move out of the pink ring!'
     if(s>99&&this.bag.size<3)return 'Missing fuel! Find the glowing cells.'
     return warning
   }
 }
 return state
}
