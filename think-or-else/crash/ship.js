export const wings=[[113,-3,9.74],[128,0,10],[144,4,11.26]]
export const systems=[
 ['Ion engine',2,111,-8.3,'Wake the violet engine on the left.'],
 ['Fuel manifold',0,118,-8.25,'Follow the left rim to the gold fuel pumps.'],
 ['Gravity',1,129,-4.45,'Float up to the blue gravity dial. Jump onto the striped deck.'],
 ['Antenna',3,138,10,'Connect the spinning antenna on the right.'],
 ['Star map',1,144,13,'Follow the outer rim to the star globe.'],
 ['Launch lock',0,150,8.8,'Turn toward the launch door to clear the flight.'],
 ['Launch deck',null,155,0,'All systems go! Walk out onto the launch deck.']
].map(([name,station,s,v,guide])=>({name,station,s,v,guide}))
export const flightLayout=systems.slice(0,6).map(p=>[p.name,p.station])
export const ledges=[[129,-3.36,2.3],[125,3.94,1.65],[130,4.9,2.45]]
export const relic=[130,5.33]
export const gravityZone=s=>s>122&&s<134
export function spaceship(){
 return {
   kind:'ship',phase:0,clock:0,opened:0,star:false,float:1,inside:false,
   get target(){return systems[this.phase]},
   deck(s,v){
     for(const [x,z,h] of ledges)if(Math.abs(x-s)<1.57&&Math.abs(z-v)<1.56)return 1+h*this.float
     return 1
   },
   allowed(s,v,y){
     if(s<105.36||s>155.8||Math.hypot(s-113,v+3)<2.12||this.deck(s,v)>y+.015)return false
     const [mid,x,r]=wings[s<122?0:s<134?1:2]
     if(s<=153&&Math.hypot(s-mid,v-x)>r-.19&&Math.abs(v)>2.4)return false
     if((Math.abs(s-122)<.47||Math.abs(s-134)<.47||s>153)&&(Math.abs(v)>2.56||s>153&&this.opened<1))return false
     if(this.phase<2&&s>121.5||this.phase<3&&s>133.5)return false
     for(const p of systems)if(p.station!=null&&Math.abs(s-p.s)<1.6&&Math.abs(v-p.v)<1.23)return false
     return true
   },
   near(s,v,y){
     if(!this.star&&Math.hypot(s-relic[0],v-relic[1])<1.36&&y>=this.deck(s,v)-.05)return 9
     if(this.phase===2&&y<3.22)return -1
     return this.phase<6&&Math.hypot(s-this.target.s,v-this.target.v)<3.24?this.phase:-1
   },
   update(dt,fx,s){
     this.clock+=dt
     const entered=gravityZone(s)&&this.phase<3
     if(entered&&!this.inside)fx('float')
     this.inside=entered
     if(this.phase>=3&&this.float){
       this.float=Math.max(0,this.float-dt*.75)
       if(!this.float)fx('land')
     }
     if(this.phase===6)this.opened=Math.min(1,this.opened+dt*.8)
   }
 }
}
