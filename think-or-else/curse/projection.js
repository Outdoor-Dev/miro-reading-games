import {opening,finale} from './dialogue.js'
import {rescueCall} from './expedition.js'
import {comicReel} from './comic-reel.js'

const names=['Cat','Raccoon','Squirrel']
const solo=new Set(['warn','tap','joke'])
// Cut the illustrated panels to the theme, then follow the actual dialogue
// channel. Muted narration always gets a minimum caption reading time.
export function project({end,crew,radio,mix,musicIntro,render,shoot,finish}){
 const text=document.querySelector('#caption'),skip=document.querySelector('#skip'),title=document.querySelector('#filmTitle')
 const movie=document.querySelector('#movie'),speakerId=document.querySelector('#filmSpeaker')
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 const cards=comicReel(title,still)
 const script=(end?finale:opening).map(r=>r[0]==='tap'?['tap',crew,rescueCall(crew)[0].line]:r)
 let done=false,index=-1,age=0,elapsed=0,last,minimum=0,failed=false
 const preload=i=>{if(script[i])radio.preload(script[i][2],script[i][1])}
 const clear=()=>{text.textContent='';speakerId.textContent='';title.hidden=true;movie.classList.remove('illustrated')}
 clear()
 preload(0)
 function stop(skipped){
  if(done)return
  done=true;musicIntro.pause();clear();radio.clear()
  finish(skipped)
 }
 skip.onclick=()=>stop(true)
 if(!end){
  musicIntro.currentTime=0;musicIntro.muted=!mix.on('music');musicIntro.volume=.68
  musicIntro.play().catch(()=>{failed=true})
 }
 function advance(){
  age=0
  musicIntro.pause();clear()
  if(++index===script.length){
   if(!end)stop(false)
   return
  }
  const [shot,speaker,line]=script[index]
  // The caption can omit a name in a close-up. The accessible transcript never does.
  const label=names[speaker]
  speakerId.textContent=label+' / '+line
  text.textContent=solo.has(shot)?line:label+'   /   '+line
  minimum=Math.max(2.1,.38+line.length*.049)
  radio.filmLine(speaker,line)
  preload(index+1)
 }
 function animate(now){
  if(done)return
  const dt=document.hidden?0:Math.min(.75,Math.max(0,now-(last??now))*.001)
  last=now;age+=dt;elapsed+=dt
  if(index<0){
   if(end||musicIntro.ended||failed&&age>=6||age>19)advance()
  }else if(index===script.length){
   if(age>=1.85)return stop(false)
  }else if(age>=minimum&&!radio.busy)advance()
  if(done)return
  if(index<0||index===script.length){
   const t=end?15+age:failed?age*2.47:musicIntro.currentTime
   if(title.hidden){
    title.hidden=false;movie.classList.add('illustrated')
   }
   cards.draw(t,end)
  }else{
   const [shot,speaker]=script[index]
   shoot(shot,Math.min(1,age/minimum),still,elapsed,speaker)
   render()
  }
  requestAnimationFrame(animate)
 }
 requestAnimationFrame(animate)
}
