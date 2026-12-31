// Watch the player's real camera, position and equipment range. No scripted input.
export function firstSteps(options){
 const {hud,name,target,remember,arrival,voice}=options
 const comms=hud.querySelector('#comms')
 const tip=document.createElement('div'),skip=document.createElement('button')
 tip.id='motionTip';tip.setAttribute('role','status')
 skip.type='button';skip.id='skipSteps';skip.textContent='Skip';skip.setAttribute('aria-label','Skip movement help')
 comms.append(tip,skip)
 let origin,age,stage,looked,walked,spoken
 function show(next){
  if(stage===next)return
  stage=hud.dataset.lesson=next
  tip.textContent=next==='look'?'See through '+name()+'’s eyes. Drag to look around.':
    next==='use'?(options.mobile?'Tap Use':'Press E')+' to try the '+target+'.':
    (options.mobile?'Push the stick ↑':'Hold W')+' to reach the '+target+'.'
 }
 function stop(learned=false){
  if(!origin)return
  origin=stage=null;delete hud.dataset.lesson;tip.textContent=''
  if(learned)remember()
 }
 skip.onclick=()=>{stop(true);arrival?.()}
 function start(at){
  origin=at;age=0;stage=null;walked=looked=spoken=false
  hud.classList.remove('radioSmall')
  show('look');voice?.start()
 }
 function update(dt,at,near){
  if(!origin)return
  age+=dt
  looked||=Math.hypot(at.yaw-origin.yaw,at.pitch-origin.pitch)>.085
  walked||=Math.hypot(at.x-origin.x,at.z-origin.z)>.46
  if(age>20){stop();arrival?.();return}
  const advance=looked||(!walked&&age>5.5)||age>9
  show(near?'use':advance?'walk':'look')
  if(stage==='walk'&&!spoken&&voice?.ready()){spoken=true;voice.walk()}
 }
 function replay(){voice?.replay(stage)}
 return {start,stop,update,replay,get active(){return !!origin}}
}
