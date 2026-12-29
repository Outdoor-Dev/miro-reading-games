// Positions continue the Canyon coordinate system. A zone opens only after
// the corresponding machine or physical pickup, including during a jump.
export const rooms=[
 {s:48.8,v:-6.7,color:'#48ebff',name:'Circuit',guide:'Turn left to the blue circuit by gate 01',line:'start',station:0},
 {s:56.8,v:-8.3,color:'#77ff96',name:'Radar',guide:'Climb the ramp to the green radar on the left',line:'radar',station:1},
 {s:65,v:7,color:'#ffad34',name:'Vault',guide:'Go through gate 02 to the orange vault on the right',line:'vault',station:2},
 {s:69.3,v:7,color:'#ffad34',name:'Core',guide:'Grab the flight core in the vault',line:'take'},
 {s:76,v:7,color:'#e57aff',name:'Printer',guide:'Through gate 03, print your purple pass on the right',line:'card',station:3},
 {s:76,v:6,color:'#e57aff',name:'Card',guide:'Take your card from the printer',line:'grab'},
 {s:85,v:0,color:'#ff435d',name:'Exit',guide:'Run through the striped exit at gate 04!',line:'exit'}
]
export const doors=[52,61,72,82]
export const portals=[-4,0,5,0]
export const level=s=>1+Math.min(1,Math.max(0,(s-52)/3),Math.max(0,(61-s)/3))*1.65
export const limits=s=>s<52?[-9,8]:s<61?[-10,4]:s<72?[-5,10]:[-9,10]
export const prizes=[[50.6,5.5],[67,-4]]
export const crates=[[48.7,3.47],[65.1,-2.6],[79,-5.5]]
// Sensor footprints stop short of the working positions and pickup alcoves.
export const sweeps=[
 {s:49.92,r:1.04,range:1.85},
 {s:54.35,r:1.12,range:2.52},
 {s:59.55,r:1.05,range:2.58}
]
export function facilityState(){
 const stars=new Set(),gaps=doors.map(()=>0)
 const scans=sweeps.map(p=>({...p,v:0}))
 let phase=0,time=0,exposure=0,hit=0,cooldown=0,lock=0,ping=0
 return {
  checks:0,get phase(){return phase},get target(){return rooms[phase]},get time(){return time},stars,gaps,
  scans,get locked(){return lock>0},get armed(){return phase<2},get slowed(){return hit>0},
  advance(){
    if(phase<6)phase++
    if(phase===2)hit=exposure=cooldown=lock=0
  },
  sense(dt,s,v,fx){
    if(!this.armed)return ''
    hit=Math.max(0,hit-dt);cooldown=Math.max(0,cooldown-dt);ping-=dt
    const close=scans.some(p=>Math.abs(p.s-s)<3.6)
    const inside=scans.some(p=>Math.hypot(p.s-s,p.v-v)<p.r)
    if(close&&ping<=0&&!cooldown){fx('scan');ping=2.4}
    exposure=inside&&!cooldown?exposure+dt:0
    if(exposure>=.24){
      hit=1.45;lock=.9;cooldown=4;exposure=0;fx('caught')
    }
    if(lock){
      lock=inside?.9:Math.max(0,lock-dt)
      if(lock)return inside?'Lockdown! Leave the red circle':'Stay clear • Unlocking…'
    }
    if(inside&&!cooldown)return 'Move out of red!'
    return ''
  },
  update(dt){
    time+=dt
    if(this.armed)scans.forEach((p,i)=>p.v=(i===1?-3:0)+p.range*Math.sin(time*1.19+i*2.1))
    gaps.forEach((gap,i)=>{if(phase>=[1,2,4,6][i])gaps[i]=Math.min(1,gap+dt*1.13)})
  },
  deck(s,v){return crates.some(([x,z])=>Math.abs(s-x)<1.04&&Math.abs(v-z)<.99)?3.22:level(s)},
  allowed(s,v,feet=1){
    if(s<43.1||s>86||s>82&&Math.abs(v)>2.23||v<limits(s)[0]||v>limits(s)[1]||s<46&&Math.abs(v)>2.48)return false
    if(doors.some((d,i)=>Math.abs(s-d)<.52&&(gaps[i]<.82||Math.abs(v-portals[i])>1.83)))return false
    if(feet+.09<this.deck(s,v))return false
    return !rooms.slice(0,5).some(p=>Math.abs(p.s-s)<1.83&&Math.abs(p.v-v)<1.19)
  },
  near(s,v){
    if(lock)return -1
    if(phase<6&&Math.hypot(s-this.target.s,v-this.target.v)<2.97)return phase
    const star=prizes.findIndex(([x,z],i)=>!stars.has(i)&&Math.hypot(s-x,v-z)<1.83)
    return star<0?-1:7+star
  }
 }
}
