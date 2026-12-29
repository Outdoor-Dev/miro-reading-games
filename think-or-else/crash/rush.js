// Local metres from the striped escape tunnel, increasing toward the laboratory.
export const entry=84,marks=[2,45,88,131,174],door=198,finish=201.8
export const sections=['Drone docks','Laser locks','Turbine hall','Night patrol','Lab sprint']
export const barriers=[35,56,70,81,121,153,166]
export const cargo=[]
export const patrols=[]
for(let i=0;i<4;i++){
 const s=marks[i],d=i%2?-1:1
 // Full-height cover with two routes around each stack. Offset stacks so a
 // player can watch the next patrol before leaving the previous shadow.
 for(const [j,[x,z]] of [[7,i===0?-2.55:0],[18,-3.55*d],[26,1.42*d],[36,-4.6*d]].entries()){
   if(barriers.some(b=>Math.abs(b-s-x)<2.7))continue
   cargo.push({s:s+x,v:z,w:j===0?2.24:1.86,l:j===1?2.6:1.48,h:(i+j)%2===0?2.12:j%2===0?3.66:4.25,machine:(i+j)%2===1})
 }
}
for(const [s,d,light] of [[15,1,0],[30,-1,0],[63,1,0],[99,-1,1],[111,1,1],[140,1,0],[147,-1,1],[160,-1,0]]){
 patrols.push({s,d,light,r:light?2.93:2.55})
}
export function blocks(p,s,v){
 // Clip a sight line against each solid box, including lens height.
 for(const b of cargo){
   if(b.s+b.l<Math.min(p.fromS,s)||b.s-b.l>Math.max(p.fromS,s))continue
   let start=0,end=1
   for(const [a,delta,r] of [[p.fromS-b.s,s-p.fromS,b.l],[p.fromV-b.v,v-p.fromV,b.w],[p.y-1-b.h/2,2.2-p.y,b.h/2]]){
     if(Math.abs(delta)<.0001){if(Math.abs(a)>r)end=-1;continue}
     const x=(-r-a)/delta,z=(r-a)/delta
     start=Math.max(start,Math.min(x,z));end=Math.min(end,Math.max(x,z))
   }
   if(start<=end)return true
 }
 return false
}
export function rushState(){
 const probes=patrols.map(p=>({...p})),gates=barriers.map(s=>({s,open:false}))
 let contact=false,budget=11,t=0,checkpoint=0,exposure=0,delay=0,tries=0,remaining=null,miss='',lastPing=-5,beams=false,passed=false
 const state={probes,gates,
   get time(){return t},get checkpoint(){return checkpoint},
   get remaining(){return remaining},get caught(){return delay>0},
   get gap(){return remaining==null?5.8:Math.max(0,2.1+(remaining-3.2)*3.14/(budget-3.2))},
   deck(s,v){
     const b=cargo.find(b=>Math.abs(s-b.s)<b.l+.29&&Math.abs(v-b.v)<b.w+.29)
     return 1+(b?.h||0)
   },
   allowed(s,v,feet=1,moving=false){
     if(s<.29||s>205||Math.abs(v)>(s<4||s>182?2.23:6.36))return false
     if(feet+.001<this.deck(s,v))return false
     if(gates.some(g=>Math.abs(s-g.s)<.46&&!g.open)){if(moving)contact=true;return false}
     return !(Math.abs(s-door)<.6&&state.gap<feet+1.1)
   },
   tick(dt,s,v,event){
     t+=dt
     for(const [j,p] of probes.entries()){
       const phase=t*(p.light?.96:.81)+j*2.43
       p.fromS=p.s+4.6+Math.sin(phase)*.65
       p.fromV=p.light?6.02*p.d:Math.sin(phase-.56)*3.65*p.d
       p.y=p.light?6.7:4.74+.29*Math.sin(phase*2)
       p.x=p.s+1.3*Math.cos(phase)
       p.v=Math.sin(phase)*4.38*p.d
     }
     for(const [j,g] of gates.entries()){
       const period=5.4+j%3*.42,a=(t+j*1.71)%period
       // Never close a barrier on a player already passing through it.
       g.open=a>period*.51||Math.abs(g.s-s)<.46
       g.warn=g.open&&a>period-.75
     }
     if(delay>0){
       delay-=dt
       if(delay<=0){
         delay=0;remaining=null;exposure=0
         event('reset',marks[checkpoint])
         return ''
       }
       return miss
     }
     if(contact){
       contact=false;miss='BUSTED!  •  Wait for green';delay=.95;tries++;event('miss');return miss
     }
     if(checkpoint<4&&s>=marks[checkpoint+1]){
       checkpoint++;tries=0;event('save',checkpoint)
     }
     if(!beams&&s>25){beams=true;event('beams')}
     if(s>door+.6)passed=true
     if(passed){remaining=null;return 'LAB 03  •  Go inside'}
     if(s>=176&&remaining===null){
       remaining=budget=11+Math.min(tries,3)*2;event('dash')
     }
     if(remaining!=null){
       remaining=s>door-.6?Math.max(3.2,remaining-dt):remaining-dt
       if(state.gap<2.1&&s<=door-.599){
         miss='Door won!  •  Another go';delay=1;tries++;event('miss')
       }
       return delay?miss:'RUN!  •  '+Math.max(1,Math.ceil(remaining-2.1/.66))+' s'
     }
     let red=false,safe=false
     for(const p of probes){
       if(Math.hypot(s-p.x,v-p.v)>p.r)continue
       if(blocks(p,s,v))safe=true
       else red=true
     }
     exposure=red?exposure+dt:Math.max(0,exposure-dt*3)
     if(exposure>=1.22+Math.min(tries,3)*.19){
       miss='Busted!  •  Back to cover';delay=.95;tries++;event('miss')
       return miss
     }
     if(red){
       if(t-lastPing>1.4){event('alert');lastPing=t}
       return 'Spotted!  •  Move!'
     }
     if(safe)return 'In cover'
     const beam=gates.find(g=>g.s>s&&g.s-s<6.5)
     return beam?beam.warn?'Closing!':beam.open?'Green!  •  Go!':'Red lasers  •  Wait':''
   }
 }
 state.tick(0,0,0,()=>{})
 return state
}
