// Original two-bar motif with a stage-dependent bass, syncopated answer and percussion.
// The same short filtered noise sample provides sand, relay clicks and hydraulic movement.
export function score(ctx,tone,mode,bus){
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const pcm=noise.getChannelData(0)
 for(let j=0;j<pcm.length;j++)pcm[j]=Math.random()*2-1
 let beat=0
 const root=[146.83,116.54,130.81,110]
 const motif=[0,7,12,15,14,7,10,7,3,10,15,19,17,14,10,7]
 function air(hz,secs,amp,to=hz,key='fx'){
   const {quiet,duck}=mode()
   if(quiet)return
   const t=ctx.currentTime,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
   source.buffer=noise;source.loop=true;filter.type='bandpass';filter.Q.value=1.6
   filter.frequency.setValueAtTime(hz,t);filter.frequency.exponentialRampToValueAtTime(to,t+secs)
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(amp*duck,t+Math.min(.17,secs*.2))
   gain.gain.exponentialRampToValueAtTime(.0001,t+secs)
   source.connect(filter).connect(gain).connect(bus(key))
   source.start();source.stop(t+secs)
 }
 const loop=setInterval(()=>{
    const {stage,quiet,music,duck}=mode()
    if(quiet)return
    const k=beat++%32,b=root[k>>3]
    if(k%12===0)air(270,3.25,.049,696)
    if(k%16===9&&stage<3)air(3200,.18,.052,830)
    if(!music)return
    const v=duck*(stage===4?1.32:1)
    if(stage===5){
      const bass=[65.41,65.41,69.3,61.74][k>>3]
      tone(bass*(k%4===3?2:1),.21,.075*v,0,'triangle')
      if(k%4===0){tone(51,.18,.082*v);tone(52,.11,.039*v,.17)}
      if(k%4===2)air(2900,.09,.065,2900,'music')
      if(k%8===5||k%8===7)tone(bass*(k%8===5?6:5.66),.33,.022*v)
      return
    }
    if(k%4===0)tone(b*.5,1.13,.074*v,0,'sine')
    if(k%2===0||stage>=2&&k%8===7){
      const note=146.83*2**(motif[k>>1]/12)
      tone(note,.41,.032*v)
      tone(note*2,.21,.017*v,.048,'sine')
      if(stage>=1)tone(note*1.5,.26,.012*v,.13,'sine')
    }
    if(stage>=1&&k%4===0)tone(62,.18,.083*v)
    if(stage>=2&&k%4===2)air(3900,.125,.061,3900,'music')
    if(stage===4&&k%4===0)tone(587.33,.88,.025*v)
 },238)
 return {air,stop:()=>clearInterval(loop)}
}
