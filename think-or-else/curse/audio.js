import {adventure} from './expedition.js'
import {mixer} from '../crash/audioSettings.js'
import {score} from './score.js'
import {channel} from './radio.js'
import {rescueCall} from './expedition.js'
import {voices} from '../crash/crew.js'
export {voices}
export const get=k=>{try{return localStorage.getItem((k.startsWith('sound.')?'toe.crash.':'toe.'+adventure.key+'.')+k)}catch{return null}}
export const save=(k,v)=>{try{localStorage.setItem((k.startsWith('sound.')?'toe.crash.':'toe.'+adventure.key+'.')+k,v)}catch{}}
export function sounds(owner,mode,musicIntro,caption=()=>{}){
 let sound,track
 const mix=mixer(get,save,k=>{if(k==='voice')radio.mute();musicIntro.muted=!mix.on('music')})
 const radio=channel({context:()=>sound,cast:owner,muted:()=>!mix.on('voice'),
 active:on=>document.querySelector('#comms').classList.toggle('speaking',on),caption})
function tone(hz,d=.13,level=.07,delay=0,type='triangle',pan=0,key='fx'){
 if(!sound||!mix.on(key))return
 const t=sound.currentTime+delay,o=sound.createOscillator(),g=sound.createGain()
 o.type=type;o.frequency.value=hz
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.016);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g)
 if(pan&&sound.createStereoPanner){
   const stereo=sound.createStereoPanner();stereo.pan.value=pan
   g.connect(stereo);stereo.connect(mix.bus(key))
 }else g.connect(mix.bus(key))
 o.start(t);o.stop(t+d+.02)
}
 function wake(e){
  if(!sound){
   sound=new AudioContext();mix.connect(sound)
   track=score(sound,(hz,d,v,delay,type)=>tone(hz,d,v,delay,type,0,'music'),()=>({...mode(),music:musicIntro.paused&&mix.on('music'),duck:radio.speaking?.2:1}),mix.bus)
  }
  if(sound.state==='suspended')sound.resume().catch(()=>{})
  if(e.target.closest?.('button,label,select')){tone(480,.075,.035);tone(730,.07,.031,.035)}
 }
 for(const k of ['pointerdown','keydown'])document.addEventListener(k,wake,true)
 function ping(){
  tone(854,.74,.074,0,'sine');tone(853,.64,.034,.29,'sine');track?.air(180,.82,.21,1160)
 }
 function operate(level,index){
  const f=[485,714,141,532][level]
  if(level===2||!level&&index>0){
   track?.air(170,.72,.26,821)
   for(let k=0;k<5;k++)tone(123+11*k,.119,.056,.118*k,'triangle')
  }
  if(level===3||level===1||index===5){
   for(let k=0;k<6;k++)tone(f*(level===3&&index<4?1.7-k*.17:1+.17*k),.33,.031,k*.117,'sine',.52*Math.sin(k))
   track?.air(1240,1.25,.11,162)
  }
 }
 return {tone,ping,operate,radio,mix,air:(...v)=>track?.air(...v),greet:i=>{radio.clear();radio.preload(rescueCall(i)[0].line);if(mix.on('voice'))radio.set([voices[i][0]])}}
}
