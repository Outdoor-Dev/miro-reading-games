import {firstSteps} from '../first-steps.js'
import {practice as ideas} from './practice.js'
import {toolCues} from '../crash/toolCues.js'
import {editions,showEquipment} from '../crash/franchise.js'
const setTitles=editions(['Reef','Abyss','Atlantis'])
import {missionIntro} from '../crash/missionIntro.js'
import {chapters,reactions as rewards,rescueCall,starLine,discovery as squidLine,controls as actionTips,orientationCues,steering} from './expedition.js'
import {events} from './action.js'
import {view,destinations} from './voyage.js'
import {adventure} from './adventure.js'
const {titles,assessment:{course,choices}}=adventure
import {consolePanel} from './console.js'
import {sounds,get,save,voices} from './audio.js'
import {stage,characterViewer} from '../crash/viewer.js'
import {tally} from '../crash/rewards.js'
import {wardrobe} from '../crash/cosmetics.js'
import {watchSurface} from '../crash/surface.js'
import {touchControls,fullscreen} from '../crash/touch.js'
import {bindPad} from '../crash/pad.js'
import {reactions} from './reaction.js'
import {splatter} from './ink.js'
import {octopus} from './octopus.js'
import {results} from '../crash/control/results.js'
import {insights} from '../crash/control/practice.js'
import {dashboard} from '../crash/control/dashboard.js'
import {certificate} from './certificate.js'
const id=s=>document.getElementById(s),$=s=>document.querySelector(s)
const hud=id('hud'),canvas=id('game'),video=$('video'),pad=id('pad'),rotate=id('rotate'),shade=id('shade'),page=$('article'),instrument=id('instrument')
const mobile=!!navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches
document.body.classList.toggle('touch',mobile)
const names=['Cat','Raccoon','Squirrel'],portrait=i=>'../actor'+i+'.webp'
let crew=-1,grade=0,player,set,k,tasks,world,locker,award,record,scene='home',s=0,i=0,busy=false,working=false,started,ended,action,portraitOk=false
// Permanent cosmetics live in the locker. Mission tools belong to this run.
const recovered=new Set()
let lampOn=false,demoAt=0,diveTime=0,discovery=false
function recover(level){
 if(recovered.has(level))return
 recovered.add(level)
 const chapter=chapters[level]
 say(chapter.result)
 headline(events[level],level===3?'All three crews rescued!':chapter.reward+' recovered',level===3?3.95:1.65)
 toast(level===3?'Time loop broken!':'✓  Added to your gear',level===3?3200:1900)
}
function switchLamp(on){
 lampOn=on;demoAt=0
 const el=id('beam')
 el.setAttribute('aria-pressed',String(on))
 el.lastElementChild.textContent=(mobile?'':'L · ')+(on?'Light on':'Light off')
 tone(on?824:315,.09,.045)
}
// A camera drag or held stick can suppress Chromium's compatibility click.
// As for Use, follow a single touch through release inside the same button.
function diveButton(el,activate){
 let finger=null,lastTap=-Infinity
 el.onpointerdown=e=>{
  if(e.pointerType!=='touch'||finger!==null)return
  finger=e.pointerId
  el.setPointerCapture(finger)
 }
 el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId===finger)finger=null}
 el.onpointerup=e=>{
  if(e.pointerId!==finger)return
  finger=null;lastTap=performance.now()
  if(el.contains(document.elementFromPoint(e.clientX,e.clientY)))activate()
 }
 el.onclick=e=>{
  if(e.detail&&(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||performance.now()-lastTap<500))return
  activate()
 }
}
diveButton(id('beam'),()=>{if(canMove()&&!id('beam').hidden)switchLamp(!lampOn)})
const mastered=new Map(),current=()=>tasks[6*s+i],site=()=>destinations[s]
const display=stage(),panel=consolePanel(instrument),clearPad=bindPad(pad)
const {tone,radio,ping,operate,mix,greet,air}=sounds(()=>crew,()=>({stage:action?5:s,quiet:scene!=='play'||!shade.hidden||document.hidden}),video,line=>tools.speaking(line))
const tools=toolCues(line=>radio.append(line,2))
const briefing=missionIntro({say:radio.playHint,clear:radio.clear})
const viewer=characterViewer(display,()=>{if(working)comic.restore(current());orientation()})
const comic=reactions({display,figure:octopus,hud,tone,effect:splatter(hud,tone)})
const live=()=>scene==='play'&&!rotate.open&&!viewer.isOpen&&shade.hidden&&pad.hidden&&!id('announce').open&&!briefing.open&&!busy&&!comic.busy
const canMove=()=>live()&&!working
const keys=new Set(),touch=touchControls({surface:canvas,stick:id('stick'),action:id('use'),canMove,look:(x,y)=>{if(!action)world.look(x,y)},interact})
let liftFinger=0,practice=0
function halt(){keys.clear();touch.reset();liftFinger=0}
for(const [key,dir] of [['jump',1],['sink',-1]]){
 const el=id(key)
 el.onpointerdown=e=>{
  if(!s||action||!canMove())return
  e.preventDefault();el.setPointerCapture(e.pointerId);liftFinger=dir
 }
 el.onlostpointercapture=el.onpointerup=el.onpointercancel=()=>{if(liftFinger===dir)liftFinger=0}
}
function orientation(){
 if(innerWidth>=innerHeight){portraitOk=false;rotate.close()}
 else if(mobile&&!portraitOk&&!rotate.open&&['movie','play'].includes(scene)&&!viewer.isOpen){halt();rotate.showModal()}
}
const surface=watchSurface({mobile:()=>mobile,world:()=>world,orient:orientation,restore:()=>id('fullscreen').classList.add('restoreSize')})
addEventListener('resize',()=>world?.resize())
id('fullscreen').onclick=()=>{surface.pressed();id('fullscreen').classList.remove('restoreSize');fullscreen(scene!=='home').catch(()=>toast('Use your browser’s full screen control.'))}
id('rotateFull').onclick=()=>id('fullscreen').click()
id('portrait').onclick=()=>{portraitOk=true;rotate.close()}
function button(parent,text,fn,primary=false){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn
 if(primary)b.className='primary'
 parent.append(b);return b
}
function mark(parent,n){Array.from(id(parent).children).forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)))}
names.forEach((name,j)=>{
 const b=button(id('cast'),name,()=>{crew=j;mark('cast',j);id('quote').textContent='“'+voices[j][0]+'”';greet(j);id('notice').textContent=''})
 const img=new Image();img.src=portrait(j);img.alt='';b.prepend(img)
})
for(let g=2;g<=5;g++)button(id('grades'),'Grade '+g,()=>{
 grade=g;mark('grades',g-2);id('skill').disabled=false
 id('skill').replaceChildren(new Option('Choose a skill…',''),...Object.entries(choices(g)).filter(([key])=>key!=='mix').map(([key,v])=>new Option(v,key)),new Option('Mixed Practice','mix'))
})
id('agent').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
id('enroll').onsubmit=e=>{
 e.preventDefault();player=id('agent').value.trim();k=id('skill').value
 if(!player||!grade||!k||crew<0){id('notice').textContent='Choose your name, grade, skill and buddy.';return}
 set=Number(e.target.elements.edition.value);tasks=course(grade,set,k);locker=wardrobe(player,get,save)
 tools.reset()
 award=tally(player,[grade,k,set],get,save,r=>{record=r;id('points').textContent=r.score;id('finds').textContent=r.stars+'/6'})
 $('#avatar img').src=portrait(crew);showGear()
 id('home').hidden=true
 cinema(false)
}
function cinema(end){
 halt();radio.clear();scene='movie';hud.hidden=canvas.hidden=id('pause').hidden=true
 id('movie').hidden=false;id('skip').firstChild.nodeValue=end?'Finish ':'Skip intro '
 video.muted=!mix.on('music');video.src=adventure.films[Number(end)]
 const done=()=>{
  if(scene!=='movie')return
  video.pause();id('movie').hidden=true
  if(end){scene='win';win();return}
  world=view(canvas,mobile,crew,gear);started=Date.now()
  scene='play';canvas.hidden=hud.hidden=id('pause').hidden=false
  enter(0)
  world.draw(0,0,0,0,collect)
  briefing.start({slides:rescueCall(crew),face:portrait(crew),title:'An SOS from tomorrow!',mode:'Bermuda Triangle  /  Rescue call'},introduceStar)
  surface.settle();requestAnimationFrame(frame)
 }
 video.onended=id('skip').onclick=done
 video.onclick=()=>video.play().catch(()=>{})
 video.play().catch(()=>{id('skip').firstChild.nodeValue='Skip film '});orientation()
}
function introduceStar(){
 if(get('starIntro')||locker.items().some(item=>item.owned))return startDive()
 $('#starBuddy img').src=portrait(crew)
 id('secretTip').textContent=starLine
 id('announce').showModal()
 tone(1040,.28)
 radio.set([starLine])
}
const lessonKey=()=>('firstSteps.v2.'+JSON.stringify([player.toLowerCase(),mobile]))
const lesson=firstSteps({hud,get mobile(){return mobile},name:()=>names[crew],target:'sonar',remember:()=>save(lessonKey(),'done')})
function startDive(){
 if(id('announce').open)id('announce').close()
 save('starIntro','seen');halt();last=performance.now()
 if(!get(lessonKey()))lesson.start(world.viewpoint())
 say(chapters[0].arrival,null,orientationCues[0][Number(mobile)])
}
id('announce').oncancel=e=>{e.preventDefault();startDive()}
id('repeatStar').onclick=()=>radio.replay(true)
id('demoStar').onclick=()=>{
 const star=id('demoStar')
 if(star.classList.contains('caught'))return
 star.classList.add('caught');ping()
 setTimeout(()=>{star.classList.remove('caught');if(id('announce').open)startDive()},580)
}
let headlineTime=0
function headline(kicker,text,seconds=2.3){
 const el=id('transmission')
 el.hidden=false;headlineTime=seconds
 el.firstElementChild.textContent=kicker;el.lastElementChild.textContent=text
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{opacity:0,scale:'.91'},{opacity:1,scale:'1'}],{duration:230})
}
let timer,captionTimer
function toast(line,ms=2050){
 const t=id('toast');clearTimeout(timer);t.textContent=line;t.hidden=false
 timer=setTimeout(()=>t.hidden=true,ms)
}
function shortenRadio(line){
 const fold=()=>{
  if(lesson.active||radio.busy||!live())captionTimer=setTimeout(fold,500)
  else hud.classList.add('radioSmall')
 }
 captionTimer=setTimeout(fold,Math.max(4100,line.length*74))
}
function say(line,q,direction,options){
 const j=q?2:crew
 clearTimeout(captionTimer)
 hud.classList.remove('radioSmall')
 if(!q)shortenRadio(line+(direction||""))
 id('comms').classList.toggle('compact',!!q)
 id('comms').classList.toggle('mathGuide',!!q)
 $('#comms small').textContent=names[j]+(q?'  /  Math guide':'  /  Comms')
 $('#comms img').src=portrait(j);$('#comms span').textContent=direction?line+' '+direction:line
 if(q)radio.question(q)
 else radio.set(direction?[line,direction]:[line],options)
}
function gear(){return locker.items().map((o,j)=>({...o,title:['Reef fins','Dive boots','Star orbit','Hydrophones','Comet pal','Sun crown'][j]}))}
function showGear(){for(const [n,cls] of ['equipped','ion','orbit'].entries())document.body.classList.toggle(cls,gear()[n].on)}
function openPack(){
 if(!live())return
 halt();comic.stop();viewer.open({index:crew,name:names[crew],player,gear:gear(),toggle:key=>{locker.toggle(key);showGear();ping();return gear()}})
 showEquipment(Array.from(recovered,n=>chapters[n].reward))
}
diveButton(id('avatar'),openPack)
function collect(key){
 award('star',key)
 save('starIntro','seen')
 const item=locker.find(key);showGear()
 radio.append('Secret star collected!')
 toast('✦  '+(item?gear()[item.required-1].title+' unlocked!':'Secret star!')+'   +250')
 for(let n=0;n<5;n++)tone(512+n*125,.32,.063,n*.085)
}
function enter(level){
 lesson.stop()
 id('demonstration').classList.remove('vector')
 hud.classList.remove('racing');id('jump').hidden=false;id('use').hidden=false;id('demonstration').hidden=true;id('prompt').textContent='';touch.prompt('');halt();s=level;i=0;action=null;world.enter(s,recovered);ping()
 diveTime=0;discovery=false
 id('beam').hidden=s<2||!recovered.has(1)
 if(s===2&&recovered.has(1)){
  switchLamp(false);demoAt=1.85
  air(840,2.8,.36,78)
 }else if(s)air(s===3?97:650,2.6,.29,s===3?518:165)
 id('layer').textContent=chapters[s].depth
 hud.classList.toggle('swimming',!!s);id('sink').hidden=!s
 id('jump').textContent=s?'↑ Up':'Jump'
 id('stick').setAttribute('aria-label',s?'Swim in the direction you look':'Walk')
 if(s){say(chapters[s].arrival,null,orientationCues[s]?.[Number(mobile)]);headline(chapters[s].depth,titles[s],s===2?1.75:2.15)}
 id('keys').textContent=s?'WASD   Swim   ·   Space ↑   C ↓   ·   Drag or arrows   Look   ·   E   Use'+(s>1?'   ·   L   Light':''):'W A S D   Move    ·    Drag or arrows   Look    ·    E   Use    ·    Space   Jump'
 objective()
}
function objective(){
 const label=site().labels[i]||['Dive lock','Reef arch','Salvage bay','Time loop'][s]
 id('step').textContent=titles[s]+'   /   '+i+' of 6'
 id('goal').textContent=i===6?(s?'Swim':'Walk')+' through the '+label.toLowerCase():(s?'Swim to ':'Find the ')+label
 id('track').innerHTML=Array.from({length:6},(_,j)=>'<i class="'+(j<i?'on':'')+'"></i>').join('')
 $('#way span').textContent=label
}

function interact(){
 if(!canMove())return
 if(action)return action.fire()
 if(i===6)return
 if(!world.near(i))return toast(s?'Swim closer to the lit station.':'Walk closer to the lit station.')

 id("toast").hidden=true
 lesson.stop(true);halt();const q=current()
 if(q.guidance==null){q.guidance=!mastered.get(q.concept);q.guidedBeforeFirst=q.guidance}
 working=true;hud.classList.add('working');id('prompt').textContent=''
 for(const key of ['leave','hint','guide','instrument'])id(key).hidden=false
 id('way').hidden=true
 $('#guide small').textContent=titles[s]+'  /  '+(i+1)+' of 6'
 $('#guide strong').textContent=q.prompt
 say(q.prompt,q);tools.enter();redraw();comic.restore(q)
}
function redraw(){
 const q=current()
 world.preview(i,null)
 $('#guide span').textContent=q.attempts||q.guidance?q.tips[0]:''
 panel(q,grade,s,i,site().labels[i],site().verbs[i],submit,n=>{world.preview(i,n);tone(281+n*500,.14,.047)})
}
function leave(){
 if(!working||!live())return
 world.preview(i,null);comic.stop();radio.clear();working=false;hud.classList.remove('working')
 for(const key of ['leave','hint','guide','instrument'])id(key).hidden=true
 say('Find the '+site().labels[i].toLowerCase()+' to continue.')
}
async function submit(v){
 if(!live()||!working)return
 const q=current();q.attempts++;q.tries.push(v);radio.clear()
 if(v!==q.correct){
  mastered.delete(q.concept);redraw();tools.clear();comic.miss(q,()=>tools.retry(q,q.category));return
 }
 tools.clear();comic.correct(q);busy=true
 while(comic.busy||!id('reaction').hidden)await new Promise(requestAnimationFrame)
 busy=false
 if(!q.hints&&q.attempts===1)mastered.set(q.concept,true)
 else mastered.delete(q.concept)
 award('answer',s+'-'+i,q.attempts===1)
 working=false;hud.classList.remove('working')
 for(const key of ['leave','hint','guide','instrument'])id(key).hidden=true
 clearPad();world.preview(i,null);operate(s,i);i++;ping();objective()
 if(i===6)say(chapters[s].complete)
 else{
  const line=rewards[crew][(i+s-1)%4]
  say(line,null,null,{quiet:i%2===0})
 }
 toast('✓  '+adventure.outcomes[s][i-1]+(i===6?'':'   ·   Next: '+site().labels[i]),2100)
}
id('gotStar').onclick=startDive
id('repeat').onclick=()=>{
 if(!live())return
 if(!working){clearTimeout(captionTimer);hud.classList.remove('radioSmall');shortenRadio($('#comms span').textContent)}
 radio.replay(true)
 if(working)$('#guide strong').animate([{color:'#ffda4e'},{color:'#fffbe8'}],{duration:1050})
}
id('leave').onclick=leave
function modal(title,line){
 halt();shade.hidden=false;page.className='';page.replaceChildren()
 const h=document.createElement('h2'),p=document.createElement('p');h.textContent=title;p.textContent=line;page.append(h,p)
}
function back(){shade.hidden=true;radio.clear();orientation()}
id('hint').onclick=()=>{
 if(!live()||!working)return
 const q=current();let index=Math.min(q.hints,2)
 function reveal(){
  q.hints=Math.max(q.hints,index+1);if(!q.attempts){q.hintsBeforeFirst=q.hints;q.guidedBeforeFirst=true}
  modal('Hint '+(index+1)+' of 3',q.tips[index]);radio.read([q.tips[index]])
  if(index<2)button(page,'Next hint',()=>{index++;reveal()})
  else button(page,'Review hints',()=>{index=0;reveal()})
  button(page,'Try it',back,true)
  button(page,'↻ Replay',()=>radio.read([q.tips[index]],true))
 }
 reveal()
}
id('padBtn').onclick=()=>{if(live()){halt();pad.hidden=false;radio.pause()}}
id('close').onclick=()=>{pad.hidden=true;radio.resume()}
id('controls').onclick=id('pause').onclick=()=>{
 if(!live())return
 modal(action?events[s]:titles[s],action?.help||(s>1?(mobile?'Tap Light to switch your beam on or off. ':'L switches the light on or off. '):'')+(s?(mobile?'Drag to aim. Swim with the stick. Hold ↑ Up or ↓ Down. Follow the lit path.':'Swim with WASD. Hold Space to rise or C to dive. Drag to look. E uses equipment.'):mobile?'Left stick to move. Drag to look. Move up close, then tap Use.':'W A S D to move. Drag or arrows to look. E uses equipment. Space jumps. H opens hints. P opens your scratchpad.'))
 if(!working&&!s&&!i&&!action)button(page,'Try moving again',()=>{back();lesson.start(world.viewpoint())})
 button(page,'Resume',back,true);button(page,'Exit mission',()=>{modal('Leave this dive?','Your score for this run will end. Unlocked gear stays in your locker.');button(page,'Keep diving',back,true);button(page,'Exit',()=>location.reload())})
}
let drag=null
canvas.onpointerdown=e=>{if(e.pointerType!=='touch'&&canMove()){canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY}}}
canvas.onpointermove=e=>{if(drag&&!action&&canMove()&&e.pointerType!=='touch'){world.look((e.clientX-drag.x)*.004,(e.clientY-drag.y)*.004);drag={x:e.clientX,y:e.clientY}}}
canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null
addEventListener('blur',halt)
id('jump').onclick=()=>{if(canMove()){if(action)return action.fire();if(s)return;world.jump();air(320,.3,.19,910)}}
addEventListener('keydown',e=>{
 if(scene!=='play'||viewer.isOpen||rotate.open||id('announce').open||briefing.open)return
 if(e.key==='Escape'){
  if(!pad.hidden)return id('close').click()
  if(!shade.hidden)return back()
  if(working)return leave()
  return id('pause').click()
 }
 if(!live()||e.target.matches('input,textarea,select')||e.repeat)return
 const key=e.key.toLowerCase()
 if(key==='l'&&!id('beam').hidden)id('beam').click()
 else if(key==='e')interact()
 else if(key===' '&&canMove()){e.preventDefault();if(s&&!action)keys.add(' ');else id('jump').click()}
 else if(/^[phbqmf]$/.test(key))id(({p:'padBtn',h:'hint',b:'avatar',q:'leave',m:'sound',f:'fullscreen'})[key]).click()
 else keys.add(key)
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
const held=k=>Number(keys.has(k))
let last=0,steps=0
function frame(now){
 if(scene!=='play')return
 requestAnimationFrame(frame)
 const dt=Math.max(0,Math.min(.08,(now-last)*.001));last=now
 if(!live()||document.hidden)return
 if(headlineTime>0&&(headlineTime-=dt)<=0)id('transmission').hidden=true
 if(working&&now%180>dt*1000)return
 const x=working?0:touch.axis.x+held('d')-held('a'),z=working?0:touch.axis.y+held('w')-held('s')
 if(action){
  // Leave room for the actual rescue call to finish before starting the film.
  if(action.departing){
   if(radio.busy&&now<action.departing)return
   completeAction();return
  }
  const r=world.race(dt,x+held('arrowright')-held('arrowleft'),z+held('arrowup')-held('arrowdown'))
  if(r.done){
   if(radio.busy&&radio.currentLine===chapters[s].result){
    action.departing=now+1750;halt()
   }else completeAction()
   return
  }
  id('step').textContent=events[s]+'  /  '+r.n+' of '+r.count
  id('goal').textContent=r.goal
  id('track').innerHTML=Array.from({length:r.count},(_,j)=>'<i class="'+(j<r.n?'on':'')+'"></i>').join('')
  id('use').hidden=!r.show
  touch.prompt(r.prompt||'Start')
  id('demonstration').hidden=!r.demo
  const demo=id('demonstration')
  demo.textContent=r.demo
  demo.classList.toggle('vector',r.arrow!=null)
  if(r.arrow!=null)demo.style.setProperty('--heading',r.arrow+'rad')
  id('prompt').textContent=''
  return
 }
 if(!working)world.look((held('arrowright')-held('arrowleft'))*dt*2,(held('arrowdown')-held('arrowup'))*dt*1.55)
 const lift=working||!s?0:liftFinger||held(' ')-held('c')
 if((x||z||lift)&&(steps-=dt)<0){
  steps=s?.81:.4
  if(!s)air(238,.17,.125,92)
  else {air(650,.56,.15,184);tone(394+70*Math.sin(now),.13,.019,.12,'sine');tone(640,.087,.014,.24,'sine')}
 }
 if(!working){
  diveTime+=dt
  if(demoAt&&diveTime>=demoAt){switchLamp(true);air(176,.32,.12,760)}
  if(s===2){
   if(!discovery&&diveTime>3.15){
    discovery=true
    if(!i){toast(squidLine,3500);radio.append(squidLine);air(108,2.9,.26,61);tone(96,1.75,.04,.27,'sine')}
   }
   const demo=id('demonstration')
   demo.hidden=headlineTime>0||diveTime>3.15||i>0
   demo.textContent=demoAt?'Sunlight fading…':mobile?'Tap Light to switch it on or off':'L  ·  Toggle your light'
  }
 }
 const v=world.draw(dt,i,x,z,collect,lift,working,lampOn)
 if(world.crossed)return depart()
 if(s===1){
  if(lift>0)practice|=1
  if(lift<0)practice|=2
  const demo=id('demonstration')
  demo.hidden=headlineTime>0||working||practice===3||i>0
  if(!demo.hidden)demo.textContent=practice&1?(mobile?'Hold ↓ Down to dive':'Hold C to dive ↓'):(mobile?'Hold ↑ Up to rise':'Hold Space to rise ↑')
 }
 if(working)return
 const ready=world.near(i),label='Use'
 if(lesson.active)lesson.update(dt,world.viewpoint(),ready)
 const dy=world.offset(i)
 $('#way span').textContent=(site().labels[i]||'Swim through')+(s&&Math.abs(dy)>1.6?(dy>0?' ↑':' ↓'):'')
 if(i===6&&!s)$('#way span').textContent='Walk through'
 touch.prompt(ready?label:'')
 id('prompt').textContent=ready&&!mobile?'E   /   '+(site().labels[i]||'Dive'):''
 const way=id('way')
 way.hidden=ready
 way.firstElementChild.textContent=v.z>1||Math.abs(v.x)>.9?(v.x>0?'▶':'◀'):'▼'
 const edge=mobile ? .54 : .78
 v.x=Math.min(edge,Math.max(-edge,v.x));v.y=Math.max(mobile ? -.30 : -.45,Math.min(mobile ? .33 : .52,v.y))
 way.style.left=(50+50*v.x)+'%';way.style.top=(50-50*v.y)+'%'
}

function completeAction(){
 id('toast').hidden=true
 award('action',s);halt()
 if(s===3){award('adventure','rescue');ended=Date.now();cinema(true)}
 else enter(s+1)
}
function depart(){
 lesson.stop()
 halt();ping();air(100,1.6,.32,1300)
 action=world.launch(s,{ping,air,tone,toast,mobile,recover,kit:recovered})
 id('beam').hidden=true;id('layer').textContent=''
 hud.classList.add('racing');id('jump').hidden=true;id('sink').hidden=true;hud.classList.remove('swimming');id('way').hidden=true
 id('toast').hidden=true;id('prompt').textContent=''
 id('keys').textContent='W A S D   /   ↑ ← ↓ →    Steer     ·     Space   '+['Dive','Dive','Magnet','Hook'][s]
 id('demonstration').textContent=(mobile?'↕ ↔   Left stick':'↑ ← ↓ →')+'   /   '+(s===2?'Follow the dots to gold':s===3?'Aim at Pip':'Steer through the ring')
 id('demonstration').hidden=false
 id('transmission').hidden=true
 const tip=s===0?steering:s>1?actionTips[s-2]:null
 say(chapters[s].task,null,tip?.[Number(mobile)],{after:chapters[s].complete});touch.prompt('Dive in')
}
function win(){
 const mission=adventure.title,edition=setTitles[set],label=choices(grade)[k]
 modal(adventure.ending,player+'   •   '+record.score+' points   •   '+record.stars+' stars   •   Best '+record.best)
 const host=document.createElement('div');host.className='podium';page.append(host)
 viewer.celebrate(crew,gear(),host)
 button(page,'Save certificate',()=>certificate({player,mission,grade,course:label,edition,partner:names[crew],count:tasks.length,stars:record.stars,achievement:adventure.achievement}),true)
 button(page,'Mission Control',()=>{
  display.stop()
  const d=results({pilot:player,grade,subject:adventure.subject,course:label,edition,adventure:mission,finishedAt:ended,duration:ended-started},tasks)
  dashboard(page,{...d,session:{...d.session,subject:'Bermuda Triangle',course:k==='place'?'Place Value':label}},insights(d,ideas),win,'mc-sea')
 })
 button(page,'New dive',()=>location.reload())
}
