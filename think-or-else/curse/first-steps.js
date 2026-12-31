// Each phrase is recorded in all three approved companion voices.
export const cues={
 look:"I'm on the radio. You're the explorer! Drag to look around.",
 stick:"Push the stick up to walk to the glowing mosaic.",
 keys:"Hold W to walk to the glowing mosaic."
}

// Observe actual movement. Neither a key press against a wall nor a tap on
// a stationary joystick demonstrates walking. This helper never moves the player.
export function firstSteps({hud,mobile,radio,say,remember,arrival}){
 let origin,looked,walked,spoken,age,stage
 const walk=mobile?cues.stick:cues.keys
 function show(next){
  stage=hud.dataset.lesson=next
  if(next==='look'){
   say(cues.look)
   radio.preload(walk)
  }else if(next==='walk'){
   // Change the visual cue immediately, but allow the radio line to finish.
   hud.querySelector('#comms span').textContent=walk
  }
 }
 function stop(learned=false){
  if(!origin)return
  origin=null;delete hud.dataset.lesson
  if(learned)remember()
 }
 function start(at){
  origin=at;looked=walked=spoken=false;age=0
  show('look')
 }
 function update(dt,at,near){
  if(!origin)return
  age+=dt
  looked||=Math.hypot(at.yaw-origin.yaw,at.pitch-origin.pitch)>.085
  walked||=Math.hypot(at.x-origin.x,at.z-origin.z)>.46
  if(looked&&walked||age>17){
   stop(looked&&walked)
   arrival()
   return
  }
  // The player can walk first, or go straight into the mosaic.
  if(!walked&&(looked||age>5.5)&&stage==='look')show('walk')
  if(walked&&!looked&&stage==='walk'){
   stage=hud.dataset.lesson='look'
   hud.querySelector('#comms span').textContent=cues.look
  }
  if(stage==='walk'&&!spoken&&!radio.busy&&!near){
   spoken=true;say(walk)
  }
 }
 function replay(){
  if(stage==='walk')spoken=true
  radio.playHint([stage==='look'?cues.look:walk],null,true)
 }
 return {start,stop,update,replay,get active(){return !!origin}}
}
