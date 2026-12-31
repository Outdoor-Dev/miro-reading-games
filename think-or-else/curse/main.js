import {practice as ideas} from './lessons.js'
import {toolCues} from '../crash/toolCues.js'
import {editions,showEquipment} from '../crash/franchise.js'
const setTitles=editions(['Scarab','Sphinx','Cobra'])
const icons=['M13 3H19L22 9L27 7L30 22L19 28L16 13L13 28L2 22L5 7L10 9Z','M2 26L8 7L16 2L24 7L30 26H21L19 15H13L11 26Z','M5 30Q25 20 6 14Q-1 0 16 2Q33 0 26 14L18 18Q30 30 5 30Z']
document.querySelectorAll('#sets label span').forEach((el,i)=>el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#ffd466" stroke="#240e32" d="'+icons[i]+'"/><path stroke="#153056" fill="#05cebb" d="M10 8L16 5L22 8L16 16Z"/></svg>'))
import {missionIntro} from '../crash/missionIntro.js'
import {chapters,reactions as rewards,rescueCall,starLine,events,titles,adventure,paths,labels} from './expedition.js'
import {choices,course} from './course.js'
import {view} from './world.js'
import {consolePanel} from './console.js'
import {sounds,get as read,save as store,voices} from './audio.js'
import {stage,characterViewer} from './viewer.js'
import {tally} from '../crash/rewards.js'
import {wardrobe} from '../crash/cosmetics.js'
import {watchSurface} from '../crash/surface.js'
import {touchControls,fullscreen} from '../crash/touch.js'
import {bindPad} from '../crash/pad.js'
import {mummy} from './mummy.js'
import {results} from '../crash/control/results.js'
import {insights} from '../crash/control/practice.js'
import {dashboard} from '../crash/control/dashboard.js'
import {firstSteps} from './first-steps.js'
import {certificate} from './certificate.js'
const part=new URLSearchParams(location.search).get('review')
const review=['temple','storm'].includes(part)
const get=k=>read(review?'review.'+k:k),save=(k,v)=>store(review?'review.'+k:k,v)
const id=s=>document.getElementById(s),$=s=>document.querySelector(s)
const hud=id('hud'),canvas=id('game'),musicIntro=id('theme'),pad=id('pad'),rotate=id('rotate'),shade=id('shade'),page=$('article'),instrument=id('instrument')
const mobile=!!navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches
document.body.classList.toggle('touch',mobile)
const names=['Cat','Raccoon','Squirrel'],portrait=i=>'../actor'+i+'.webp'
let crew=-1,grade=0,player,set,k,tasks,world,locker,award,record,scene='home',s=0,i=0,busy=false,working=false,started,ended,action,portraitOk=false
// Permanent cosmetics live in the locker. Mission tools belong to this run.
const recovered=new Set()
function recover(level){
 if(recovered.has(level))return
 recovered.add(level)
 const chapter=chapters[level]
 say(chapter.result)
 headline(events[level],level===3?'Time restored!':chapter.reward+' recovered',level===3?3.95:1.65)
 toast(level===3?'The valley is free!':'✓  Added to your gear',level===3?3200:1900)
}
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
const mastered=new Map(),current=()=>tasks[6*s+i],site=()=>({...chapters[s],labels:labels[s]})
const display=stage(),panel=consolePanel(instrument),clearPad=bindPad(pad)
const {tone,radio,ping,operate,mix,greet,air}=sounds(()=>crew,()=>({stage:scene==='movie'?0:action?s+4:s,quiet:!['play','movie'].includes(scene)||!shade.hidden||document.hidden}),musicIntro,line=>tools.speaking(line))
const tools=toolCues(line=>radio.append(line,2))
const briefing=missionIntro({say:radio.playHint,clear:radio.clear})
const viewer=characterViewer(display,()=>{if(working)comic.restore(current());orientation()})
const comic=mummy(tone)
const live=()=>scene==='play'&&!rotate.open&&!viewer.isOpen&&shade.hidden&&pad.hidden&&!id('announce').open&&!briefing.open&&!busy&&!comic.busy
const canMove=()=>live()&&!working
const keys=new Set(),touch=touchControls({surface:canvas,stick:id('stick'),action:id('use'),canMove,look:(x,y)=>{world.look(x,y)},interact})
function halt(){keys.clear();touch.reset()}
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
 id('skill').replaceChildren(new Option('Choose a skill…',''),...Object.entries(choices(g)).sort(([a],[b])=>Number(a==='mix')-Number(b==='mix')).map(([key,v])=>new Option(v,key)))
})
id('agent').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
id('enroll').onsubmit=e=>{
 e.preventDefault();player=id('agent').value.trim();k=id('skill').value
 if(!player||!grade||!k||crew<0){id('notice').textContent='Choose your name, grade, skill and buddy.';return}
 set=Number(e.target.elements.edition.value);tasks=course(grade,set,k);locker=wardrobe(player,get,save)
 tools.reset()
 award=tally(player,[grade,k,set],get,save,r=>{record=r;id('points').textContent=r.score;id('finds').textContent=r.stars+'/6'})
 showGear()
 id('home').hidden=true
 if(review){
  canvas.hidden=false;world=view(canvas,mobile,{ping,tone,air,toast,crew,gear})
  started=Date.now();scene='play';hud.hidden=id('pause').hidden=false
  if(part==='temple'){recovered.add(0);enter(1)}else{s=0;depart()}
  orientation();surface.settle();last=performance.now();requestAnimationFrame(frame)
  return
 }
 cinema(false)
}
function cinema(end){
 clearTimeout(captionTimer)
 halt();radio.clear();scene='movie';hud.hidden=id('pause').hidden=true
 canvas.hidden=false
 const movie=id('movie')
 movie.hidden=false;id('skip').firstChild.nodeValue=end?'Finish ':'Skip intro '
 world??=view(canvas,mobile,{ping,tone,air,toast,crew,gear})
 world.film(end,skipped=>{movie.hidden=true
  if(end){scene='win';canvas.hidden=true;world.dispose();[440,554,659,880].forEach((hz,j)=>tone(hz,.37,.085,j*.09));win();return}
  started=Date.now();scene='play';hud.hidden=id('pause').hidden=false
  enter(0)
  world.draw(0,0,0,0,collect)
  briefing.start({slides:rescueCall(crew).slice(skipped?0:1),face:portrait(crew),title:'One sunset left!',mode:'Pharaoh’s Curse  /  Mission briefing'},introduceStar)
  surface.settle();requestAnimationFrame(frame)
 },{musicIntro,radio,mix})
 orientation()
}
const lessonKey=()=>('firstSteps.v2.'+JSON.stringify([player.toLowerCase(),mobile]))
const lesson=firstSteps({hud,mobile,name:()=>names[crew],radio,say,remember:()=>save(lessonKey(),'done'),
 arrival:()=>say(chapters[s].arrival,null,null,{after:radio.currentLine})})
function introduceStar(){
 if(get('starIntro')||locker.items().some(item=>item.owned))return startDive()
 $('#starBuddy img').src=portrait(crew)
 id('secretTip').textContent=starLine
 id('announce').showModal()
 tone(1040,.28)
 radio.set([starLine])
}
function startDive(){
 if(id('announce').open)id('announce').close()
 save('starIntro','seen');halt();last=performance.now()
 if(!get(lessonKey()))lesson.start(world.viewpoint())
 else say(chapters[0].arrival)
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
 if(!q)shortenRadio(line)
 id('comms').classList.toggle('compact',!!q)
 id('comms').classList.toggle('mathGuide',!!q)
 $('#comms small').textContent=names[j]+(q?'  /  Math guide':'  /  Radio')
 $('#comms img').src=portrait(j);$('#comms span').textContent=direction?line+' '+direction:line
 if(q)radio.question(q)
 else radio.set(direction?[line,direction]:[line],options)
}
function gear(){return locker.items().map((o,j)=>({...o,title:['Horus wings','Nile sandals','Sun halo','Lotus phones','Scarab pal','Cobra crown'][j]}))}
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
 // The sparkle is cosmetic. Each pickup is committed once before any animation.
 const burst=document.createElement('div')
 burst.className='starFlare';burst.setAttribute('aria-hidden','true')
 for(let j=0;j<12;j++){
  const ray=document.createElement('i')
  ray.textContent='✦';ray.style.setProperty('--a',j*30+'deg');burst.append(ray)
 }
 hud.append(burst);setTimeout(()=>burst.remove(),940)
 const lines=rewards[crew]
 radio.append(record.stars%2? 'Secret star collected!' : lines[(record.stars/2-1)%lines.length])
 toast('✦  '+(item?gear()[item.required-1].title+' unlocked!':'Secret star!')+'   +250')
 for(let n=0;n<5;n++)tone(512+n*125,.32,.063,n*.085)
}
function enter(level){
 lesson.stop()
 id('demonstration').classList.remove('vector')
 hud.classList.remove('racing','guardian');id('jump').hidden=false;id('use').hidden=false;id('demonstration').hidden=true;id('prompt').textContent='';touch.prompt('');halt();s=level;i=0;action=null;world.enter(s,recovered);ping()
 id('layer').textContent='LOCK 0'+(s+1)+'  /  04'
 id('jump').textContent='Jump'
 if(s){say(chapters[s].arrival);headline('Lock 0'+(s+1),titles[s])}
 id('keys').textContent='W A S D   Move    ·    Drag or arrows   Look    ·    E   Use    ·    Space   Jump'
 objective()
}
function objective(){
 const label=site().labels[i]||paths[s]
 id('step').textContent=titles[s]+'   /   '+i+' of 6'
 id('goal').textContent=i===6?(s===3?'Go to the Scarab in the center':'Walk through the '+label.toLowerCase()):(mobile?'Find the '+label:site().goal+' · '+label)
 id('track').innerHTML=Array.from({length:6},(_,j)=>'<i class="'+(j<i?'on':'')+'"></i>').join('')
 $('#way span').textContent=label
}

function interact(){
 if(!canMove())return
 if(action)return action.fire()
 if(i===6)return
 if(!world.near(i))return toast(s===1?'Move closer to the '+site().labels[i].toLowerCase()+'.':'Walk closer to the glowing stone.')

 id("toast").hidden=true
 lesson.stop(true)
 halt();const q=current()
 if(q.guidance==null){q.guidance=!mastered.get(q.concept);q.guidedBeforeFirst=q.guidance}
 id('transmission').hidden=true;working=true;hud.classList.add('working');id('prompt').textContent=''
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
 panel(q,grade,s,i,site().labels[i],'Set',submit,n=>{world.preview(i,n);tone(281+n*500,.14,.047)})
}
function leave(){
 if(!working||!live())return
 world.preview(i,null);comic.stop();radio.clear();working=false;hud.classList.remove('working')
 for(const key of ['leave','hint','guide','instrument'])id(key).hidden=true
 say(chapters[s].arrival,null,null,{quiet:true})
}
async function submit(v){
 if(!live()||!working)return
 const q=current();q.attempts++;q.tries.push(v);radio.clear()
 if(v!==q.correct){
  mastered.delete(q.concept);redraw();tools.clear();instrument.inert=true;comic.miss(q,()=>{instrument.inert=false;tools.retry(q,q.category)});return
 }
 tools.clear();comic.correct(q);busy=true
 while(comic.busy)await new Promise(requestAnimationFrame)
 busy=false
 if(!q.hints&&q.attempts===1)mastered.set(q.concept,true)
 else mastered.delete(q.concept)
 award('answer',s+'-'+i,q.attempts===1)
 working=false;hud.classList.remove('working')
 for(const key of ['leave','hint','guide','instrument'])id(key).hidden=true
 clearPad();world.solve(i);operate(s,i);i++;ping();objective()
 if(i===6)say(chapters[s].complete)
 else{
  const line=rewards[crew][(i+s-1)%rewards[crew].length]
  say(line,null,null,{quiet:i%2===0})
 }
 toast('✓  '+adventure.outcomes[s][i-1]+(i===6?'':'   ·   Next: '+site().labels[i]),2100)
}
id('gotStar').onclick=startDive
id('repeat').onclick=()=>{
 if(!live())return
 if(lesson.active)return lesson.replay()
 if(!working){
  clearTimeout(captionTimer);hud.classList.remove('radioSmall')
  shortenRadio($('#comms span').textContent)
 }
 radio.replay(true)
 if(working)$('#guide strong').animate([{color:'#ffda4e'},{color:'#fffbe8'}],{duration:1050})
}
id('leave').onclick=leave
function modal(title,line){
 halt();shade.hidden=false;page.className='';page.replaceChildren()
 const h=document.createElement('h2'),p=document.createElement('p');h.textContent=title;p.textContent=line;page.append(h,p)
}
function back(){shade.hidden=true;radio.clear();id('controls').setAttribute('aria-expanded','false');orientation()}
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
function pause(showHelp){
 if(!live())return
 radio.clear()
 modal(action?events[s]:titles[s],working?'Take a moment. Your question will stay open.':action?site().task:site().arrival)
 const help=document.createElement('details')
 help.className='moveHelp';help.open=showHelp
 const summary=document.createElement('summary');summary.textContent='Controls'
 help.append(summary);page.append(help)
 help.ontoggle=()=>{if(help.isConnected)id('controls').setAttribute('aria-expanded',String(help.open))}
 const row=(key,line)=>{
  const el=document.createElement('div'),icon=document.createElement('b')
  icon.textContent=key;el.append(icon,line);help.append(el)
 }
 if(working){
  row(mobile?'Hint':'H','Get a hint')
  row(mobile?'Scratchpad':'P','Draw or plan')
  row(mobile?'Back':'Q','Leave the seal')
 }else if(action){
  row(mobile?'Stick':s===2?'A D':'W A S D',s===2?'Steer':'Move')
  if(s===2){
   row(mobile?'↑ ↓':'W S','Climb or dive')
   row(mobile?'Fly / Boost':'Space','Fly faster')
  }else{
   row(mobile?'Jump':'Space',s===0?'Jump twice across wide gaps':'Jump')
   if(s===3)row(mobile?'Fire':'E','Hit the blue seal')
  }
 }else{
  row('You','See through the explorer’s eyes')
  row(mobile?'Drag':'Drag / arrows','Look around')
  row(mobile?'Stick':'W A S D','Move')
  row(mobile?'Use':'E','Use a glowing seal')
  row(mobile?'Jump':'Space','Jump')
  if(s===1||s===2)row(mobile?'Swim up / Down':'Space / C','Rise or dive')
  if(!s&&!i)button(help,'Try moving again',()=>{back();lesson.start(world.viewpoint())})
 }
 id('controls').setAttribute('aria-expanded',String(showHelp))
 button(page,'Resume',back,true)
 page.scrollTop=0
 button(page,'Exit mission',()=>{modal('Leave this expedition?','Your score for this run will end. Unlocked gear stays in your locker.');button(page,'Stay',back,true);button(page,'Exit',()=>location.reload())})
}
diveButton(id('controls'),()=>pause(true))
id('pause').onclick=()=>pause(false)
let drag=null
canvas.onpointerdown=e=>{if(e.pointerType!=='touch'&&canMove()){canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY}}}
canvas.onpointermove=e=>{if(drag&&canMove()&&e.pointerType!=='touch'){world.look((e.clientX-drag.x)*.004,(e.clientY-drag.y)*.004);drag={x:e.clientX,y:e.clientY}}}
canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null
addEventListener('blur',halt)
diveButton(id('sink'),()=>{if(canMove()&&!action)world.dive()})
diveButton(id('jump'),()=>{if(canMove()){world.jump();air(320,.3,.19,910)}})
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
 if(key==='c'&&!action&&canMove())world.dive()
 else if(key==='e')interact()
 else if(key===' '&&canMove()){e.preventDefault();if(action&&s===2)action.fire();else id('jump').click()}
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
 if(working)return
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
    action.departing=now+3400;halt()
   }else completeAction()
   return
  }
  id('step').textContent=events[s]+'  /  '+r.n+' of '+r.count
  id('goal').textContent=r.goal
  if(id('track').dataset.state!==[s,r.count,r.n].join('-')){
  id('track').dataset.state=[s,r.count,r.n].join('-')
  id('track').innerHTML=Array.from({length:r.count},(_,j)=>'<i class="'+(j<r.n?'on':'')+'"></i>').join('')
  }
  id('use').hidden=s<2
  touch.prompt(r.prompt||'')
  id('demonstration').hidden=!r.demo
  id('demonstration').textContent=r.demo||''
  id('prompt').textContent=''
  return
 }
 if(!working)world.look((held('arrowright')-held('arrowleft'))*dt*2,(held('arrowdown')-held('arrowup'))*dt*1.55)
 if(!working&&(x||z)&&!world.wading&&(steps-=dt)<0){steps=.4;air(238,.17,.125,92)}
 const v=world.draw(dt,i,x,z,collect,working)
 id('sink').hidden=!mobile||!world.wading
 id('jump').textContent=world.wading?'Swim up':'Jump'
 if((s===1||s===2)&&!mobile)id('keys').textContent=world.wading?'W A S D   Swim   ·   Space   Rise   ·   C   Dive':'W A S D   Move    ·    Drag or arrows   Look    ·    E   Use    ·    Space   Jump'
 if(world.crossed)return depart()
 if(working)return
 const ready=world.near(i),label='Use'
 if(lesson.active)lesson.update(dt,world.viewpoint(),ready)
 $('#way span').textContent=site().labels[i]||paths[s]
 touch.prompt(ready?label:'')
 id('prompt').textContent=ready&&!mobile?'E   /   '+(site().labels[i]||'Gate'):''
 const way=id('way')
 way.hidden=ready;way.firstElementChild.textContent=v.z>1||Math.abs(v.x)>.9?(v.x>0?'▶':'◀'):'▼'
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
 id('sink').hidden=true;id('jump').textContent='Jump'
 if(review&&s===1){
  modal('The sun gate is open!','End of this private preview.')
  button(page,'Sandstorm Run',()=>location.search='?review=storm',true)
  button(page,'Temple of the Sun',()=>location.search='?review=temple')
  return
 }
 halt();ping();air(100,1.6,.32,1300)
 action=world.launch(s,{ping,air,tone,toast,mobile,recover,kit:recovered,crew,gear:gear()})
 id('layer').textContent=''
 hud.classList.add('racing');hud.classList.toggle('guardian',s===3);id('jump').hidden=s===2;id('way').hidden=true
 id('toast').hidden=true;id('prompt').textContent=''
 id('keys').textContent=action.help
 id('transmission').hidden=true
 say(chapters[s].task,null,null,{after:chapters[s].complete})
}
function win(){
 page.scrollTop=0
 const mission=adventure.title,edition=setTitles[set],label=choices(grade)[k]
 modal('Mission complete!',player+' and '+names[crew]+' broke the curse and freed the valley!')
 page.querySelector('p').className='victors'
 const add=(tag,cls,line)=>{
  const el=document.createElement(tag);el.className=cls;el.textContent=line;page.append(el);return el
 }
 page.prepend(add('small','missionName',mission))
 const host=add('div','podium','')
 viewer.celebrate(crew,gear(),host)
 const owned=gear().filter(o=>o.owned)
 add('strong','total',record.score+' points   •   '+record.stars+' / 6 secret stars')
 add('small','best',record.score===record.best?'Personal best!':'Personal best   '+record.best)
 add('p','winGear earned',owned.length?'Unlocked   •   '+owned.map(o=>o.title+(o.on?' (on)':'')).join('  ·  '):'Explore for hidden stars to unlock gear.')
 const actions=add('div','finishButtons','')
 button(actions,'Mission Control',()=>{
  display.stop()
  const d=results({pilot:player,grade,subject:adventure.subject,course:label,edition,adventure:mission,finishedAt:ended,duration:ended-started},tasks)
  dashboard(page,d,insights(d,ideas),win,'mc-egypt')
  button(page.querySelector('.mc-nav'),'Save certificate',()=>certificate({player,mission,grade,course:label,edition,partner:names[crew],count:tasks.length,stars:record.stars,achievement:adventure.achievement}))
 },true)
 button(actions,'New expedition',()=>location.reload())
}
