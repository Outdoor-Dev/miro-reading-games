// Original two-bar motif with a stage-dependent bass, syncopated answer and percussion.
// The same short filtered noise sample provides sand, relay clicks and hydraulic movement.
export function score(ctx,tone,mode,bus){
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const pcm=noise.getChannelData(0)
 for(let j=0;j<pcm.length;j++)pcm[j]=Math.random()*2-1
 let beat=0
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
  const k=beat++%32,fast=stage>3
  if(k%12===0)air(stage===2?1700:210,2.8,.058,stage===2?3900:690)
  if(stage===2&&k%4===1)tone(790+Math.random()*680,.1,.012)
  if(stage===6&&k%2===0)air(525,.37,.039,970)
  if(stage===5&&k%6===0)air(98,1.12,.08,610)
  if(stage===7&&k%8===0)air(85,.8,.13,46)
  if(!music)return
  const v=duck*(fast?1.14:1),base=[146.83,146.83,130.81,146.83][k>>3]
  const step=[0,1,4,5,7,8,10,12],melody=[4,5,4,2,3,2,1,0,4,7,6,4,5,2,1,0]
  if(k%8===0)tone(base/2,1.55,.083*v,0,'sine')
  if(k%4===0||fast&&k%8===5)tone(68,.18,.09*v)
  if(k%4===2||fast&&k%4===3)air(2300,.08,.05*duck,4200,'music')
  if((k%2===0&&k%8!==6)||fast&&k%8===7){
   const f=base*2*2**(step[melody[k>>1]]/12)
   tone(f,.41,.043*v,0,'triangle');tone(f*2,.2,.013*v,.016,'sine')
  }
 },205)
 return {air,stop:()=>clearInterval(loop)}
}
