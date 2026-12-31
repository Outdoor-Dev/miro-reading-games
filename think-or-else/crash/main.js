import {firstSteps} from '../first-steps.js'
import {toolCues} from '../crash/toolCues.js'
import {editions,showEquipment} from './franchise.js'
const setTitles=editions(['Cosmic','Lunar','Eclipse'])
import {guideFor} from './lessonVoices.js'
import {mixer} from './audioSettings.js'
import {certificate} from './honors.js'
import {rulesVersion,adventureVersion} from './motion.js'
import {journey} from './journey.js'
import {facilityTasks,adjustBase,controls,baseLines,comms,arrivals,detected} from './facilityTasks.js'
import {barricade} from './defense.js'
import {flightLayout,systems} from './ship.js'
import {layout,labStations} from './expedition.js'
import {rooms} from './facility.js'
import {basePanel} from './basePanel.js'
import {trailLines as routeVoice,trailJokes} from './trailLines.js'
import {parts as salvage} from './trail.js'
import {sequence,procedure,automatic} from './stationLesson.js'
import {say,equivalent,renamedProblem,reasoning,arithmetic} from './instructions.js'
import {energy,adjust,wrongColor} from './energy.js'
import {cue} from './transmissions.js'
import {missionIntro} from './missionIntro.js'
import {briefing,crashLines} from './briefings.js'
import {largeControls} from './largeControls.js'
import {watchSurface} from './surface.js'
import {fullscreen} from './touch.js'
import {captionSupport,desertPrompt,saveSupport} from './control/support.js'
import {dashboard} from './control/dashboard.js'
import {classify,debrief} from './control/area51.js'
import {insights} from './control/practice.js'
import {practice as fractionIdeas} from './control/fractions.js'
import {selectSession} from './curriculum.js'
import {coach} from './coach.js'
import {scaffold} from './scaffolds.js'
import {stationLesson,renderGuide,reading} from './stationLesson.js'
import {score} from './score.js'
import {tally} from './rewards.js'
import {splatter} from './slime.js'
let award,scoreInfo
import {dialogue} from './dialogue.js'
import {directions,field,quips} from './guidance.js'
import {mission,record,grouped,switchStrip,focusTasks,actionText} from './missions.js'
import {voices} from './crew.js'
import {bindPad} from './pad.js'
import {alien} from './alien.js'
import {reactions} from './reactions.js'
import {wardrobe} from './cosmetics.js'
import {stage,characterViewer} from './viewer.js'
import {sections} from './rush.js'
import {rushVoice} from './rushLines.js'
import {createWorld} from './world.js'
const asset=path=>window.crashFiles?.[path]??path
const portrait=i=>asset('../actor'+i+'.webp')
const $=s=>document.querySelector(s),id=s=>document.getElementById(s)
const video=$('video'), home=id('home'),hud=id('hud'),game=id('game'),pad=id('pad'),shade=id('shade'),page=$('article'),movie=id('movie')
const resetPad=bindPad(pad)
let mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
document.body.classList.toggle('touch',mobile)
const rotate=id('rotate')
let portraitAllowed=false
function orientation(){
 if(!mobile)return
 if(innerWidth>innerHeight){
   if(rotate.open)rotate.close()
   portraitAllowed=false
 }else if(!portraitAllowed&&['movie','play'].includes(scene)&&!rotate.open&&!menu&&!help.open&&pad.hidden){
   world?.clear();rotate.showModal()
   if(scene==='movie'&&!crashing)video.pause()
   else radio.pause()
 }
}
const surface=watchSurface({mobile:()=>mobile,world:()=>world,orient:orientation,restore(){
 if(scene==='play'&&!id('fullscreen').hidden){
   const button=id('fullscreen')
   button.classList.add('restoreSize')
   button.setAttribute('aria-label','Restore fullscreen')
   setTimeout(()=>{button.classList.remove('restoreSize');button.setAttribute('aria-label','Fullscreen')},7500)
 }
}})
document.addEventListener('pointerdown',e=>{
 if(!mobile&&e.pointerType==='touch'){
   mobile=true;document.body.classList.add('touch')
   if(scene==='play'&&!world.info().inCanyon&&!world.info().inBase&&!world.info().inRush&&!world.info().inLab&&!world.info().inCrater&&!world.info().inShip&&!world.info().inDefense)status()
   orientation()
 }
},true)
rotate.onclose=()=>{
 if(rotate.open)return
 if(scene==='movie'&&crashing){radio.resume();return}
 if(scene==='movie'&&!crashing)startMovie()
 else if(scene==='play'&&!menu&&pad.hidden)radio.resume()
}
rotate.oncancel=()=>portraitAllowed=true
id('portrait').onclick=()=>{portraitAllowed=true;rotate.close()}
id('rotateFull').onclick=()=>id('fullscreen').click()
if(!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen)id('rotateFull').hidden=id('fullscreen').hidden=true
const names=['Cat','Raccoon','Squirrel'],goals=['Repair the solar array','Charge the battery','Route power to the UFO','Recover the beacon']
const get=k=>{try{return localStorage.getItem('toe.crash.'+k)}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem('toe.crash.'+k,v)}catch{}}
let skill="mix",spare=false,grade=0,crew=-1,set=0,pilot='',world,tasks,step,state,log,scene='home',timeout,sound,musicTrack,low=false,locker
let reaction,introduction=false,freeze=false,menu='',crashing=false
let practice,startedAt,finishedAt
const now=()=>practice||tasks[step]
const panel=basePanel(hud,command)
const large=largeControls({command,task:now,state:()=>state})
id('large').onclick=()=>{if(current()&&!freeze&&world.info().focus>=0)large.show()}
const displayStage=stage()
const comic=reactions({display:displayStage,figure:alien,hud,tone,effect:splatter(hud,tone)})
const viewer=characterViewer(displayStage,()=>{closeMenu();orientation()})
const gear=()=>locker.items()
function showGear(){
 const active=gear().filter(item=>item.on)
 for(const [key,cls] of [['fins','equipped'],['boots','ion'],['orbit','orbit']]){
   document.body.classList.toggle(cls,active.some(item=>item.key===key))
 }
 if(!id('comms').classList.contains('mathGuide'))$('#comms small').textContent=names[crew]+(active.length?'  ✦ '+active.length:'')+'  /  COMMS'
}
function equip(key){
 if(locker.toggle(key)){showGear();fx('insert')}
 return gear()
}
id('avatar').onclick=()=>{
 if(!current()||freeze||world.info().finished)return
 comic.stop();menu='viewer';world.loop(false);radio.pause()
 viewer.open({index:crew,name:names[crew],player:pilot,gear:gear(),toggle:equip})
 const {count,fetching,site,code,inBase,inLab,inRush,inCanyon,phase,stars,recovered,found,opened}=world.info()
 const items=[scoreInfo.stars+' / 6 stars',found?'Crash star found':'Crash star hidden',opened?'Beacon secured':'Beacon missing']
 if(count&&!fetching&&site===0)items.unshift((count-state.fitted.size)+' spare cells')
 if(inCanyon||inLab||inBase||inRush||code)items.push(...salvage.map((part,j)=>(recovered.includes(j)?'✓ ':'◇ ')+part.name))
 if(inLab||inBase||inRush||code)items.push('Base stars '+stars+'/2',(code||inLab||phase>=4?'✓ ':'◇ ')+'Flight core',(code||inLab||phase>=6?'✓ ':'◇ ')+'Card')
 if(code)items.unshift('Flight pack · UFO code '+code)
 showEquipment(items)
}
const current=()=>!introduction&&!welcome.open&&!rotate.open&&!id('announce').open&&scene==='play'&&!menu&&pad.hidden&&!help.open
const mix=mixer(get,save,key=>{
 audio()
 if(key==='voice')radio.mute()
 if(key==='music')video.muted=!mix.on('music')
 if(key==='fx')tone(650)
})
function audio(){
 if(!window.AudioContext)return
 sound??=new AudioContext();mix.connect(sound)
 resumeOutput()
}
function resumeOutput(){
 if(sound&&(sound.state==='suspended'||sound.state==='interrupted'))sound.resume().catch(()=>{})
}
// Autoplay permission can arrive after registration, especially on touch.
// Only explicit mixer changes write preferences.
let movieBlocked=false
function unlockOutput(e){
 if(!e.isTrusted)return
 resumeOutput()
 if(movieBlocked&&scene==='movie'&&!crashing&&!rotate.open&&e.target!==video&&e.target!==id('skip'))startMovie()
}
for(const type of ['pointerdown','pointerup','keydown','click'])document.addEventListener(type,unlockOutput,true)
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
let lastUnits='',tutorial=0,panicking=false
const explained=new Set()
function lessonSection(){
 const t=practice||tasks?.[step]
 const area=t?.region==='Alien Laboratory'?'lab':t?.region==='UFO Interior'?'ship':t?.base?'base':'desert'
 return grade+'ABC'[set]+'-'+skill+'-'+area
}
const radio=dialogue({
 section:lessonSection,
 asset,context:()=>sound,cast:()=>crew,muted:()=>!mix.on('voice'),
 active:on=>id('comms').classList.toggle('speaking',on),
 caption:line=>{
   tools.speaking(line)
   if(scene==='home')id('quote').textContent=line
   else if(welcome.open)welcome.caption(line)
   else if(help.open)help.caption(line)
   else if(id('announce').open)$('#announce p').textContent=line
   else if(scene==='movie')$('#crash strong').textContent=line
   else {
     if(scene==='play'&&world.info().focus>=0&&!freeze)captionSupport(now(),state,line)
     talk(line,panicking,radio.speaker)
     if(panicking&&(line===quips[crew][3]||line===field.wrong))surprise()
   }
 }
})
const tools=toolCues(line=>radio.append(line))
const welcome=missionIntro({say:radio.playHint,clear:radio.clear})
function review(end){
 const slides=briefing(grade,skill,crew)
 welcome.start({slides,face:portrait(crew),title:skill==='mix'?'Crash Site Challenge':window.options33('area51',grade)[skill],
   mode:'Grade '+grade+'  /  '+(skill==='mix'?'Mission alert':'Mission Briefing')},end)
}
const help=coach({
 review,
 say:(...lines)=>radio.playHint(lines),repeat:(...lines)=>radio.read(lines),feedback:tone,
 leave:()=>{world.loop(true);radio.clear()},
 used:()=>{state.hints++;if(log[step])log[step].hints=state.hints}
})
id('repeat').onclick=()=>{
 if(!current()||world.info().finished)return
 if(world.info().focus>=0)state.replaying=true
 audio();radio.replay(true)
}
function ping(strength,pan){
 const meter=id('signal')
 meter.textContent='SOS  '+'▮'.repeat(1+Math.round(4*strength))+'▯'.repeat(4-Math.round(4*strength))
 meter.animate([{opacity:1},{opacity:.52}],{duration:330,fill:'forwards'})
 tone(655+strength*320,.19,.085,0,'sine',pan)
}
function clue(level){
 const words=level===1?cue.scan:cue.signal
 if(level<3){
   $('#guide span').textContent=words
   radio.phase([field.beacon,words],[words])
 }else $('#guide span').textContent='Follow the faster beeps.'
}
function keyGuide(text){
 id('keys').innerHTML=text.replace(/WASD|Space|Enter|Tab|Drag|\b[EQR]\b/g,k=>'<kbd>'+k+'</kbd>').replaceAll(' or arrows','').replace('WASD','W A S D')
}
function guideWalk(arrived=false){
 quiet()
 const {near,site,opened}=world.info(),search=site===3&&!opened&&near<0
 id('signal').hidden=!search
 const list=directions(world.info(),now(),tutorial).filter(line=>![field.walk,field.travel].includes(line))
 if(mobile&&tutorial===0&&list.length===1)list.push(field.touch)
 $('#guide strong').textContent=list[0]
 $('#guide span').textContent=(search||opened&&near<0)?(search?'Listen for faster beeps.':'Look for the open gate.'):
   near===3?'':list[1]||(tutorial===0?(mobile?'Left stick to move  •  Drag right side to look':'W walks  •  Drag to look'):'')
 // Keep proximity prompts visual. A hidden star must never replace the
 // current route or math prompt in the replay queue.
 if(mobile&&site<3){
   const label=['solar array','battery','power relay'][site]
   $('#guide strong').textContent=world.info().fetching?'Collect the spare cells':(near>=0?'Use the ':'Find the ')+label
   $('#guide span').textContent=''
 }
 const goal=list[0]
 if(goal===radio.objective[0])return
 if(radio.hasQuestion(state))radio.phase([goal],[])
 else if(arrived)radio.remember([goal])
 else radio.set([goal])
}
function proximity(near){
 if(!current()||world.info().focus>=0||world.info().finished)return
 tutorial=2
 id('keys').hidden=world.info().site===3||near>=0
 if(near>=0)guideWalk(true)
 else if(!introduction)guideWalk()
}
function brief(t,feedback=[]){
 panicking=false
 state.replaying=false
 desertPrompt(t,state)
 const lesson=stationLesson(t,state)
 const lines=sequence(t,state)
 const play=radio.hasQuestion(state)?[]:automatic(t,state,lastUnits)
 lastUnits=lesson.units
 radio.question(state,lines,[...feedback,...play])
 tools.enter()
 world.teach()
}
function fx(kind){
 if(!mix.on('fx')||!sound)return
 if(kind==='hatch'||kind==='power')musicTrack?.air(127,.95,.22,2100)
 if(kind==='insert'||kind==='step')musicTrack?.air(1760,.154,kind==='insert'?.19:.064,325)
 if(kind==='spark')musicTrack?.air(5200,.53,.21,184)
 if(kind==='ignite'){musicTrack?.air(117,4.7,.46,2700);tone(71,3,.11);tone(143,2.6,.056,.68);return}
 if(kind==='float'){musicTrack?.air(260,2,.15,3100);tone(312,.96,.08);tone(471,1.35,.04,.28);return}
 if(kind==='bubble'){tone(348,.2,.019,0,'sine');tone(561,.17,.02,.19,'sine');return}
 if(kind==='land'){tone(90,.12,.04);return}
 if(kind==='boost'){tone(612,.15,.05);tone(912,.22,.04,.07);return}
 if(kind==='splash'){musicTrack?.air(4600,.68,.34,220);tone(126,.5,.086);return}
 if(kind==='tractor'){for(let j=0;j<8;j++)tone(215+j*80,.21,.05,j*.113,'triangle');return}
 if(kind==='jump'){musicTrack?.air(660,.22,.12,2600);tone(340,.16,.035);return}
 if(kind==='step'){tone(69,.13,.046);tone(144,.093,.014,.04);return}
 if(kind==='hatch'){tone(98,.64,.073,0,'sawtooth');tone(233,.28,.05,.27);tone(131,.13,.12,.58,'square')}
 if(kind==='charge'){tone(520,.27,.045);tone(770,.29,.05,.59);tone(1030,.31,.05,1.2)}
 if(kind==='zap'){musicTrack?.air(2350,.39,.34,330);for(let i=0;i<6;i++)tone(940-i*141,.17,.053,i*.045,'triangle')}
 if(kind==='scan'){tone(485,.18,.022);tone(640,.15,.018,.13)}
 if(kind==='caught'){tone(400,.2,.073,0,'triangle');tone(214,.41,.09,.12,'triangle')}
 if(kind==='alarm')for(let i=0;i<4;i++)tone(i%2?700:450,.31,.052,i*.25,'square')
 if(kind==='spark'){tone(157,.24,.08,0,'sawtooth');tone(83,.31,.083,.19,'square')}
 if(kind==='power')for(let j=0;j<10;j++)tone(168*2**(j/4),.26,.04,j*.052)
 if(kind==='insert'){tone(80,.116,.14,0,'square');tone(720,.19,.062,.076)}
}
function flash(){
 id('flash').animate([{opacity:.64},{opacity:0}],{duration:450})
}
function musicOn(){
 musicTrack?.stop()
 if(sound)musicTrack=score(sound,(hz,d,v,delay,type)=>tone(hz,d,v,delay,type,0,'music'),()=>{
   const {site,finished,inRush,inDefense}=world.info()
   return {stage:finished?4:inRush||inDefense?5:site,quiet:sound.state!=='running'||scene!=='play'||menu||document.hidden||!pad.hidden,music:mix.on('music'),duck:radio.speaking?.21:1}
 },mix.bus)
}
function winSound(){[440,554,659,880].forEach((hz,i)=>tone(hz,.37,.085,.09*i))}
function toast(s,ms=2700){
 clearTimeout(timeout);const e=id('toast');e.textContent=s;e.hidden=false
 timeout=setTimeout(()=>e.hidden=true,ms)
}
let captionTimeout
function quiet(){
 clearTimeout(captionTimeout)
 if(id('comms').classList.contains('mathGuide')){
   id('comms').classList.remove('mathGuide')
   $('#comms img').src=portrait(crew)
   showGear()
 }
 id('comms').classList.add('compact')
 for(const el of document.querySelectorAll('#guide .heard'))el.classList.remove('heard')
}
function talk(text,mood=false,speaker=crew){
 const guide=speaker!==crew
 if(guide)panicking=mood=false
 quiet()
 const duplicate=[...document.querySelectorAll('#guide strong,#guide span,#lesson')].find(el=>el.offsetHeight&&el.textContent===text)
 if(duplicate)duplicate.classList.add('heard')
 else id('comms').classList.remove('compact')
 // The guest's identity must outlast short caption timers, including
 // playback from a suspended or slow device.
 function expire(){
   if(guide&&radio.speaking&&radio.speaker===speaker)captionTimeout=setTimeout(expire,200)
   else quiet()
 }
 captionTimeout=setTimeout(expire,Math.max(2900,text.length*80))
 id('comms').classList.remove('speaking')
 id('comms').classList.toggle('panic',mood)
 showGear()
 $('#comms span').textContent=text
 if(guide){
   id('comms').classList.add('mathGuide')
   $('#comms small').textContent='Squirrel  /  Math guide'
 }
 $('#comms img').src=portrait(speaker+(mood?3:0))
 $('#comms img').animate([{transform:'translateY(5px)'},{transform:'translateY(-8px) rotate(-6deg)'},{transform:'none'}],{duration:430})
}
function mark(group,n){
 Array.from(id(group).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
}
names.forEach((name,i)=>{
 const b=document.createElement('button');b.type='button'
 const face=document.createElement('img');face.alt='';face.src=portrait(i);b.append(face,name)
 b.onclick=e=>{
   crew=i;id('notice').textContent='';mark('cast',i)
   id('quote').textContent='“'+voices[i][0]+'”'
   if(e.isTrusted){
     audio();radio.clear();radio.preload()
     if(mix.on('voice'))radio.introduce(voices[i][0],'assets/'+crew+'-0.mp3')
   }
 }
 id('cast').append(b)
})
id('agent').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
id('enroll').oninput=()=>id('notice').textContent=''

let round=0
function choose(){
 skill=id('skill').value
 const selected=id('enroll').elements.edition.value
 if(!grade||!skill||!selected)return
 set=Number(selected)
 // A manual selection is the entire set policy. Within-set missions retain
 // both field challenges, with local variation only on new mixed missions.
 spare=skill==='mix'?!!(round%2):set===1
 const base=mission(grade,set,spare)
 const pool=focusTasks(base,skill,skill==='mix'?[]:window.make33('area51',grade,set,skill))
 tasks=selectSession(pool,grade,skill,round,window.options33('area51',grade))
}
id('sets').onchange=id('skill').onchange=choose
for(let g=2;g<=5;g++){
 const b=document.createElement('button');b.textContent='Grade '+g;b.type='button'
 b.onclick=()=>{
   grade=g
   const options=window.options33('area51',grade)
   if(g<4)id('skill').replaceChildren(new Option('Fraction adventure','mix'))
   else id('skill').replaceChildren(new Option('Choose a skill…',''),...Object.entries(options).filter(([k])=>k!=='mix').map(([k,v])=>new Option(v,k)),new Option('Mixed Practice','mix'))
   id('skill').disabled=false
   mark('grades',g-2);id('notice').textContent=''
   choose();tone(440+g*60)
 }
 id('grades').append(b)
}
id('fullscreen').onclick=async()=>{
 surface.pressed();id('fullscreen').classList.remove('restoreSize')
 try{await fullscreen(mobile&&scene!=='home');surface.settle()}
 catch{if(rotate.open)id('rotateFull').hidden=true;else if(scene==='play')toast('Turn your device sideways to play.')}
}
function crash(){
 if(scene!=='movie'||crashing)return
 crashing=true;video.pause();video.hidden=id('skip').hidden=true
 movie.classList.add('falling');game.hidden=false
 radio.clear()
 world.land({
   paused:()=>rotate.open||document.hidden,
   approach:()=>{for(let j=0;j<11;j++)tone(740-j*52,.28,.028,j*.12,'sawtooth')},
   impact:()=>{
     for(let j=0;j<9;j++)tone(147-j*11,.5,.072,j*.038,'triangle')
     flash();id('crash').hidden=false
     $('#crash img').src=portrait(3+crew);$('#crash strong').textContent=crashLines[crew]
     radio.playHint([crashLines[crew]],()=>{movie.classList.remove('falling');play(true)})
   }
 })
}
function startMovie(){
 movieBlocked=false
 video.play().catch(err=>{
   if(!rotate.open&&scene==='movie'&&!crashing&&video.paused){
     movieBlocked=err.name==='NotAllowedError'
     video.controls=true
   }
 })
}
function intro(){
 scene='movie';crashing=false;home.hidden=true;movie.hidden=false;id('crash').hidden=true
 video.muted=!mix.on('music');video.currentTime=0;video.hidden=id('skip').hidden=false
 video.onended=crash;video.onerror=crash
 video.controls=false;orientation()
 if(!rotate.open)startMovie()
}
id('skip').onclick=crash
id('enroll').onsubmit=e=>{
 e.preventDefault();pilot=id('agent').value.trim()
 if(!pilot||!grade||!id('skill').value||!id('enroll').elements.edition.value||crew<0){
   id('notice').textContent=!pilot?'Type your name.':!grade?'Pick your grade.':!id('skill').value?'Pick a skill or mixed practice.':!id('enroll').elements.edition.value?'Pick a question set.':'Pick a buddy.'
   return
 }
 locker=wardrobe(pilot,get,save)
 mix.refresh();audio();radio.clear();radio.preload();choose();if(skill==='mix')round++
 try{world??=createWorld(game,{
    suspended:()=>rotate.open,hazard:id('hazard'),stick:id('stick'),action:id('use'),mobile:()=>mobile,blocked:()=>!current(),
    // Mechanical travel follows the controls, never the answer key.
    travel:()=>{
      const t=now()
      if(!t?.base||!state.changed)return 0
      if(t.choices)return state.v/t.n
      if(t.skill==='compare')return state.pick===0?.25:.75
      const range=t.skill==='divide'||t.n>24||t.n>12&&t.site===1?119:t.n*(t.rows||1)
      return Math.min(1,state.v/range)
    },
    focus,command,proximity,ping,clue,route,bonus,rushEvent,
    steps(dt,near){if(movementDemo.active&&current())movementDemo.update(dt,world.viewpoint(),near)},
    approach:()=>radio.set([arrivals[crew]]),pickup,routeHelp:()=>radio.replay(),way:id('way'),prompt:id('prompt'),collect,collectSpare,sound:fx,unlock,enter,
    help:()=>toast(world.info().site===3?('Follow the beeps to the beacon.'):mobile?field.touch:field.travel,1800)
 })}catch(err){console.error(err);id('notice').textContent='3D could not start. Use a browser with WebGL 2 and hardware acceleration.';return}
 low=world.low;intro()
}
function fresh(start=true){
 practice=start?tasks[step]?.warmup:null
 const t=now()
 state={independent:!!t&&explained.has(procedure(t)),changed:false,pick:null,digits:'',v:t?.start??0,bits:new Set(),marked:new Set(),fitted:new Set(),removed:new Set(),hints:0,attempts:0}
 if(t?.label==='Low voltage')for(let i=0;i<t.start;i++)state.bits.add(i)
 resetPad()
}
function play(opening=false){
 if(scene!=='movie')return
 award=tally(pilot,['area51',grade,skill,set,adventureVersion,rulesVersion],get,save,v=>{
   scoreInfo=v;id('points').textContent=v.score+' pts';id('finds').textContent=v.stars+'/6'
 })
 comic.stop();$('#avatar img').src=portrait(crew)
 tools.reset()
 introduction=opening;crashing=false;radio.clear()
 hud.classList.toggle('onboarding',opening)
 id('gag').hidden=true
 $('#comms span').textContent=''
 $('#comms img').src=portrait(crew)
 showGear()
 tasks=tasks.filter(t=>!t.base)
 clearTimeout(reaction);freeze=false;video.pause();movie.hidden=true
 game.hidden=hud.hidden=id('pause').hidden=false;scene='play';startedAt=Date.now();finishedAt=null;log=[];step=0;menu='';explained.clear();fresh()
 panel.close();hud.classList.remove('cinema','trail','near','base','rush');tutorial=0;panicking=false;lastUnits=''
 mix.refresh();world.init(tasks.map(t=>t.warmup||t));musicOn()
 if(opening){
   world.loop(false)
   review(()=>{
     const panel=id('announce')
     $('#starBuddy img').src=portrait(crew);$('#announce p').textContent=field.starInfo
     panel.showModal();tone(1040,.28)
     radio.set([field.starInfo])
   })
 }
 orientation()
}
const lessonKey=()=>('firstSteps.v2.'+JSON.stringify([pilot.toLowerCase(),mobile]))
const movementDemo=firstSteps({hud,get mobile(){return mobile},name:()=>names[crew],target:'solar array',remember:()=>save(lessonKey(),'done')})
function beginSearch(){
 if(!id('announce').open)return
 id('announce').close();introduction=false;hud.classList.remove('onboarding')
 winSound();world.loop(true);guideWalk()
 if(!get(lessonKey()))movementDemo.start(world.viewpoint())
}
id('demoStar').onclick=()=>{
 if(id('demoStar').classList.contains('caught'))return
 id('demoStar').classList.add('caught');winSound()
 setTimeout(()=>{id('demoStar').classList.remove('caught');beginSearch()},580)
}
id('gotStar').onclick=beginSearch
id('announce').oncancel=e=>{e.preventDefault();beginSearch()}

function cargo(){
 const t=now(),show=t?.kind==='install'&&!world.info().fetching
 id('cargo').hidden=!show
 if(!show)return
 const n=t.n-t.lit-state.fitted.size
 id('cargo').innerHTML='<b>'+n+' SPARES</b>'+'<i></i>'.repeat(n)
}
function status(){
 quiet()
 id('guide').scrollTop=0;cargo()
 const {site,focus,fetching}=world.info(),t=now(),at=focus>=0
 id('step').textContent='Crash site   /   0'+(site+1)+' of 04'
 const goal=fetching?'Collect the spares':t?.kind==='install'?'Return to the array':goals[site]
 id('goal').textContent=at?t.label:goal
 id('keys').hidden=site===3||!at&&tutorial===0
 id('track').innerHTML=Array.from({length:6},(_,i)=>'<i class="'+(i<log?.filter(Boolean).length?'on':'')+'"></i>').join('')
 keyGuide(at?'Click equipment   ·   Tab + E Select   ·   Enter Confirm':'WASD  Walk   ·   Drag or arrows  Look   ·   Space  Jump   ·   E  Use')
 id('large').hidden=!at||!mobile
 id('hint').hidden=!at||!t?.hints.length
 hud.classList.toggle('working',at)
 id('guide').hidden=false;id('lesson').hidden=true
 $('#guide strong').textContent=at?t.instruction:goal
 if(at){
   renderGuide(id('guide'),t,state);showReading()
 }
 else if(!introduction)guideWalk()
}
function showReading(){
 const value=now().rows>1?reading(now(),state):''
 $('#guide output').textContent=value?'Your setting   '+value:''
}
function focus(i){
 if(i>=0)movementDemo.stop(true)
 if(i>=0)comic.restore(state)
 if(i<0&&state.gag!=null)comic.stop()
 if(world.info().inBase||world.info().inLab||world.info().inShip){facilityFocus(i);return}
 id('toast').hidden=true
 id('reticle').hidden=i>=0;id('way').hidden=i>=0||world.info().site===3;id('leave').hidden=i<0
 panicking=false
 if(i>=0)tutorial=2
 status()
 if(i>=0)brief(now())
}
function hint(){
 if(!now()?.hints.length||world.info().focus<0||freeze)return
 id('lesson').hidden=true;world.loop(false)
 const speaker=guideFor(crew,lessonSection())
 help.start(now(),state,portrait(speaker),skill!=='mix',speaker!==crew)
}
function lesson(msg){
 id('lesson').textContent=msg;id('lesson').hidden=false
 id('guide').scrollTop=id('guide').scrollHeight
}
// One brief encouragement per exercise. Keep the complete, answer-specific
// correction on screen and retain the current mathematical replay target.
function missed(t,s){
 panicking=true
 radio.question(s,radio.objective,[quips[crew][3]])
 if(s.attempts>1){talk(field.wrong,true);surprise()}
 lesson(scaffold(t).retry(s.v))
 tools.clear()
 comic.miss(s,()=>tools.retry(s,classify(t,skill).category))
}
function collectSpare(n){
 status();fx('insert');flash();radio.append(quips[crew][1])
 toast('✓  '+n+' spare cells collected',1650)
}
function succeed(t){
 const next=tasks[step+1],done=next?.site!==t.site
 const last=state,learn=t.kind==="install"?null:scaffold(t)
 const reinforce=()=>{
   if(!learn)return
   if(!explained.has(learn.why)){
     explained.add(learn.why)
     if(done||t.kind==='replace')radio.lead([learn.why])
   }
   toast('✓  '+learn.answer,2900)
 }
 if(learn)explained.add(procedure(t))
 step++;fresh();winSound();flash()
 id('track').classList.remove('pulse')
 void id('track').offsetWidth
 id('track').classList.add('pulse')
 if(t.kind==='replace'){
    world.refresh(next,state,false);world.order(last.v);fx('hatch');reinforce()
    return
 }
 if(done){
   world.refresh(t,last,true);fx(t.site===2?'alarm':'power')
   if(t.site===0){
     radio.append(quips[crew][0])
     toast('⚡ Solar power restored',1700)
   }else reinforce()
 }else{
   world.refresh(now(),state,false)
   status()
   brief(now(),learn&&!explained.has(learn.why)?[learn.why]:[])
   reinforce()
 }
}
function surprise(){
 const n=state.attempts
 burst([['ZAP!','FZZT!'],['POOF!','BZZT!'],['BOING!','POP!']][crew][(n-1)%2])
 const c=$('#comms .hero')
 c.animate([
   ['scale(1)','scale(1.38,1.12) rotate(-16deg)','scale(.98,1.26) rotate(9deg)','scale(1)'],
   ['translateY(0)','translateY(-22%) rotate(14deg)','translateY(-4%) rotate(-13deg)','translateY(0)'],
   ['scale(1)','translateY(-42%) scale(.86,1.34)','translateY(0) scale(1.22,.79)','scale(1)']
 ][crew].map(transform=>({transform})),{duration:850,easing:'ease-out'})
 setTimeout(()=>{if(panicking&&state.attempts===n){
   panicking=false;id('comms').classList.remove('panic');$('#comms img').src=portrait(crew)
 }},950)
}
function burst(word,win=false){
 const el=id('gag')
 el.hidden=false;el.classList.toggle('prize',win)
 el.textContent=word
 el.getAnimations().forEach(a=>a.cancel())
 const anim=el.animate([{transform:'scale(.1) rotate(-28deg)'},{transform:'scale(1.16) rotate(8deg)',offset:.23},{transform:'scale(1) rotate(-7deg)',offset:.76},{opacity:0,transform:'scale(.75) translateY(-24px)'}],{duration:win?1650:850})
 anim.onfinish=()=>el.hidden=true
 if(!win){
   tone(550,.095,.05,0,'square');tone(260,.11,.06,.08);tone(815,.16,.05,.17)
   $('#comms img').src=portrait(crew+3)
 }
}
function command(cmd){
 if(comic.busy)return
 if(!current()||freeze||!now())return
 if(now().base){operate(cmd);return}
 const t=now(),s=state,cap=t.n*t.rows
 id('toast').hidden=true
 if(t.kind==='install'){
   if(cmd.startsWith('cell')){
     const k=+cmd.slice(4)
     if(k<t.lit||s.fitted.has(k))return
     s.lastPull=s.lastFit=null
     if(!s.removed.has(k)){
       s.removed.add(k);s.lastPull=k
       musicTrack?.air(2750,.29,.11,210);tone(142,.19,.063)
       $('#guide span').textContent='Tap the glowing + socket to snap in a spare.'
     }else{
       s.fitted.add(k);s.lastFit=k;fx('insert')
       $('#guide span').textContent=s.removed.size>s.fitted.size?'Tap the next empty socket.':'Tap an orange crack to pull out the broken cell.'
     }
     cargo();world.refresh(t,s,false);world.spark(k,t.n)
     if(s.fitted.size===t.n-t.lit){
       freeze=true;$('#guide strong').textContent='All cells online!'
       $('#guide span').textContent='Watch the power flow to the battery.'
       clearTimeout(reaction)
       reaction=setTimeout(()=>{freeze=false;succeed(t)},880)
     }
   }else lesson(actionText(t))
   return
 }
 const model=energy(t,s)
 if(model){
   if(cmd!=='submit'){
     const change=adjust(t,s,cmd)
     if(!change)return
     s.replaying=false
     if(change==='retry'){s.independent=false;s.autoGuide=true}
     id('lesson').hidden=true;id('guide').scrollTop=0
     renderGuide(id('guide'),t,s);world.refresh(t,s,false)
     tone(change==='retry'?260:change==='same'?930:470+Math.min(24,s.v)*26)
     if(change==='change')return
     const after=energy(t,s)
     if(change==='retry'){
       // A trial always starts from the original pieces, even on a second try.
       const k=s.factors[model.split]
       const [a,b]=after.rows[model.split]
       const original=energy(t).rows[model.split]
       radio.question(s,sequence(t,s),[say.retry])
       id('lesson').textContent='Try another multiplier.';id('lesson').hidden=false
       id('lesson').textContent+='  '+original.join('/')+' × '+k+'/'+k+' = '+a+'/'+b
     }
     else{
       quiet()
       const objective=sequence(t,s)
       if(change==='reset'){radio.question(s,objective,[]);return}
       if(s.independent){
         radio.question(s,objective,change==='next'?[]:[renamedProblem(t,after)])
         return
       }
       const eq=equivalent(model.source[model.split],t.n)
       const play=change==='next'?[eq,reasoning(t,after)]:
         [eq,renamedProblem(t,after),arithmetic(t,after)]
       radio.question(s,objective,play)
     }
     return
   }
   if(model.split>=0||!s.changed){lesson(model.action);return}
   if(wrongColor(t,s)&&s.v===t.value){lesson(cue.color);return}
 }
 const strip=switchStrip(t),keypad=!strip&&['read','console','packs'].includes(t.kind)
 if(cmd==='submit'){
   if(!grouped(t,s.bits)){
     s.autoGuide=true;lesson(say.regroup)
     return
   }
   if(t.label==='Low voltage'&&s.v===6){
     s.autoGuide=true;lesson('Six eighths matches the target. Look for a shorter signal.');return
   }
   if(!s.changed||s.v===s.lastTry){
     if(s.lastTry!=null)lesson(scaffold(t).idea)
     else lesson(t.label==='Reserve'&&t.start===6?field.reserve:actionText(t))
     return
   }
   if(t.practice&&s.v===t.value){
     tools.clear();comic.correct(s)
     fresh(false);state.hints=s.hints;state.autoGuide=true
     world.refresh(now(),state,false);status();brief(now());winSound()
     return
   }
   const ok=!t.practice&&record(t,s.v,log,step)
   if(!t.practice){
     const entry=log[step]
     saveSupport(entry,s)
   }
   if(ok){award('answer',step,log[step].tries.length===1);tools.clear();comic.correct(s)}
   if(ok&&model){
     freeze=true;s.flow=performance.now()
     world.refresh(t,s,false);fx('power')
     id('lesson').hidden=true
     $('#guide b').textContent=''
     $('#guide span').textContent='✓  '+scaffold(t).answer
     clearTimeout(reaction)
     reaction=setTimeout(()=>{freeze=false;succeed(t)},720)
     return
   }
   if(ok)return succeed(t)
   if(s.independent){explained.delete(procedure(t));s.independent=false;renderGuide(id('guide'),t,s)}
   s.lastTry=s.v;s.attempts++;s.digits='';world.spark();freeze=true
   fx('spark')
   missed(t,s)
   // Preserve givens (including a loaded tank), prior conversions and
   // work in the scratchpad. A new attempt needs a new answer.
   s.changed=false;s.pick=null;s.v=t.start??0;s.bits.clear();s.marked.clear()
   if(t.label==='Low voltage')for(let i=0;i<t.start;i++)s.bits.add(i)
   world.refresh(t,s,false);showReading();world.teach()
   clearTimeout(reaction);reaction=setTimeout(()=>{freeze=false},570)
   return
 }
 const delta=cmd==='plus'?1:cmd==='minus'?-1:0
 const before=s.v
 id('lesson').hidden=true
 if(cmd.startsWith('cell')){
   const k=+cmd.slice(4)
   if(s.marked.has(k))s.marked.delete(k);else s.marked.add(k)
 }else if(strip||t.kind==='relay'||t.kind==='bank'){
   if(strip&&cmd.startsWith('num')){
     const n=+cmd.slice(3)
     if(n>t.n)return
     s.bits=new Set(Array.from({length:n},(_,i)=>i))
   }else if(cmd.startsWith('row')){
     const first=+cmd.slice(3)*t.n
     const row=Array.from({length:t.n},(_,j)=>first+j)
     const full=row.every(j=>s.bits.has(j))
     row.forEach(j=>full?s.bits.delete(j):s.bits.add(j))
   }else if(cmd.startsWith('bit')){
     const k=+cmd.slice(3)
     if(s.bits.has(k))s.bits.delete(k);else s.bits.add(k)
   }else if(delta>0){
     for(let i=0;i<cap;i++)if(!s.bits.has(i)){s.bits.add(i);break}
   }else if(delta<0)s.bits.delete(Math.max(...s.bits))
   s.v=s.bits.size
 }else if(keypad){
   if(cmd==='clear'){s.digits='';s.v=0;s.lastTry=s.lastTry??null}
   else if(cmd.startsWith('num')){
     const max=String(t.n).length
     s.digits=(s.digits.length>=max?'':s.digits)+cmd.slice(3)
     s.v=Number(s.digits)
   }else if(delta){s.v=Math.max(0,Math.min(t.n,s.v+delta));s.digits=String(s.v)}
 }else if(t.kind==='split'&&/^(cut|num)[1-6]$/.test(cmd))s.v=+cmd.slice(3)
 else if(cmd.startsWith('band'))s.v=+cmd.slice(4)
 else if(cmd==='empty')s.v=0
 else s.v=Math.max(t.kind==='split'?1:0,Math.min(cap,s.v+delta))
 if(!cmd.startsWith('cell'))s.changed=keypad?!!s.digits&&s.v>0:s.v!==t.start
 if(s.v!==before||cmd.startsWith('cell'))tone(270+Math.min(s.v,25)*39,.14)
 showReading();world.refresh(t,s,false)
}
function scoreStar(location){award('star',location)}
function collect(){
 reward('desert')
}
function reward(location){
 scoreStar(location)
 const award=locker.find(location)
 showGear()
 burst('✦',true);winSound()
 if(award){
   fx('insert')
   const avatar=id('avatar')
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     avatar.animate([{transform:'scale(1)'},{transform:'scale(1.3) rotate(-10deg)'},{transform:'scale(1)'}],{duration:670})
   }
   toast('✦  '+award.title+' unlocked and equipped!  •  Character viewer',3200)
 }else toast('✦  Star collected! Already in your locker.',1800)
 radio.phase(radio.objective,[award?.key==='fins'?field.unlocked:comms.star])
}
function unlock(){
 id('toast').hidden=true
 id('signal').hidden=true;id('way').hidden=true
 fx('hatch');flash();winSound();guideWalk()
 radio.phase([comms.beacon,say.canyon],[comms.beacon,say.canyon,quips[crew][2]])
}
const heardRoute=new Set()
function route(cue,near,pickup,n){
 const grab=near>=0
 const title=grab?'Grab the '+salvage[near].name.toLowerCase():{
   first:'Jump up to the gold gear',fork:'Find the prism and coil',left:'Find the pink prism',right:'Find the green coil',
   wait:'Cross the laser fence',back:'Return to the middle',open:'Run to the Secret Base',climb:'Jump out of the river'
 }[cue]
 const hop=mobile?'Keep walking and tap Jump.':'Keep walking and press Space.'
 const tip=grab?(mobile?'Tap Grab.':'Click or press E.'):({
   first:hop,fork:'Explore both side paths.',left:'Jump up past the tall cacti.',right:'Look for the laser fence.',
   wait:'Jump over red or wait for green.',back:'Head back to Gate 51.',open:hop,climb:hop
 })[cue]
 $('#guide small').textContent='CACTUS CANYON   /   '+n+' OF 3 PARTS'
 $('#guide strong').textContent=title
 $('#guide span').textContent=tip
 const list=grab?[routeVoice.take]:[routeVoice[cue]]
 if(!grab&&cue==='first')list.push(routeVoice.hop)
 const key=grab?'take':cue
 const spoken=[]
 if(!heardRoute.size)spoken.push(routeVoice.start)
 if(pickup>=0){
    fx('insert');winSound()
    toast('✓  '+salvage[pickup].name+' recovered   •   '+n+'/3',1600)
    if(n===3)fx('hatch')
    else spoken.push(voices[crew][n])
 }
 if(!heardRoute.has(key)){
   spoken.push(...list)
   if(key==='left')spoken.push(trailJokes[crew])
   heardRoute.add(key)
 }
 if(spoken.length)radio.phase(list,spoken,comms.beacon)
 else radio.remember(list)
}
function bonus(index){reward(typeof index==='number'?'base'+index:index)}
function pickup(phase){
 winSound();fx('insert')
 if(phase===6){
   fx('alarm');radio.set([detected[crew],comms.exit])
 }else radio.set([comms.card])
 showRoute()
}
function showRoute(){
 const {phase,inLab,inShip}=world.info()
 if(inLab||inShip){
   const p=(inShip?systems:labStations)[phase]
   $('#guide small').textContent=(inShip?'UFO   /   ':'ALIEN LAB   /   ')+(phase<6?'0'+(phase+1)+'  '+p.name.toUpperCase():inShip?'READY':'RESCUE')
   $('#guide strong').textContent=p.guide
   $('#guide span').textContent=phase<6?(mobile?'Tap Use at the lit machine.':'Press E at the lit machine.'):''
   for(const tag of ['b','output'])$('#guide '+tag).textContent=''
   radio.phase([p.guide],radio.hasQuestion(state)?[]:[p.guide])
   return
 }
 const room=rooms[phase]
 $('#guide small').textContent='SECRET BASE   /   '+(phase===6?'ALERT':room.name.toUpperCase())
 $('#guide strong').textContent=room.guide
 const use=mobile?'Walk close and tap the gold button.':'Walk close and press E.'
 $('#guide span').textContent=phase===6?'':(phase===1?'Dodge red circles. Radar stops the scans. ':'')+use
 for(const tag of ['b','output'])$('#guide '+tag).textContent=''
}
function facilityFocus(i){
 if(i<0&&state.gag!=null)comic.stop()
 const at=i>=0
 quiet();panicking=false
 $('#comms img').src=portrait(crew)
 hud.classList.toggle('working',at)
 id('keys').hidden=at
 id('reticle').hidden=at
 id('leave').hidden=id('hint').hidden=!at
 id('lesson').hidden=id('large').hidden=id('toast').hidden=true
 if(!at){
   panel.close();showRoute()
   if(!world.info().inLab&&!world.info().inShip){
     const route=[comms[rooms[world.info().phase].line]]
     radio.phase(route,radio.hasQuestion(state)?[]:route)
   }
   return
 }
 id('gag').hidden=true
 const t=now(),all=baseLines(t)
 $('#guide small').textContent=''
 $('#guide strong').textContent=t.instruction
 $('#guide span').textContent=(state.independent?'':all[1]+' ')+t.controls.join(' ')
 state.replaying=false
 if(!state.independent&&all[1]!==t.instruction)state.autoGuide=true
 panel.show(t,state)
 const lesson=all.slice(0,all.length-t.controls.length)
 if(t.rows>1)lesson.push(comms.mixed)
 const spoken=radio.hasQuestion(state)?[]:state.independent?[t.instruction]:lesson
 radio.question(state,lesson,spoken,arrivals[crew])
 tools.enter()
}
function operate(cmd){
 if(comic.busy)return
 const t=now(),s=state
 if(world.info().focus!==t.site)return
 if(cmd!=='submit'){
   if(adjustBase(t,s,cmd)){
     tone(360+Math.min(600,s.v*25),.12,.055)
     panel.paint(t,s);id('lesson').hidden=true
   }
   return
 }
 if(!s.changed||s.lastTry===s.v)return
 if(t.rows>1&&s.extra===t.n){s.autoGuide=true;lesson(say.regroup);return}
 const ok=record(t,s.v,log,step)
 const entry=log[step]
 saveSupport(entry,s)
 if(!ok){
   s.independent=false;explained.delete(procedure(t));s.attempts++;s.lastTry=s.v
   fx('spark');missed(t,s)
   // The retry tip uses the submitted value. Clear only the proposed
   // answer after computing it, retaining attempts, hints and gag state.
   adjustBase(t,s,'reset');panel.paint(t,s)
   return
 }
 award('answer',step,entry.tries.length===1);tools.clear();comic.correct(s);explained.add(procedure(t))
 world.engage();step++;fresh();winSound();fx('hatch')
 if(now()?.site===t.site&&now()?.base){
   facilityFocus(t.site);toast('✓ '+t.label+' online',1100);return
 }
 world.unlockRoom()
 toast('✓  '+scaffold(t).answer,2200)
}
function rushEvent(type,index=0){
 const say=k=>[rushVoice[k][crew]]
 if(type==='alert')return fx('scan')
 if(type==='miss'){fx('caught');radio.playHint(say('caught'));return}
 if(type==='reset'){fx('insert');return}
 if(type==='lab'){
   quiet();id('guide').hidden=true;id('toast').hidden=true;radio.set(say('lab'));return
 }
 if(type==='dash'){fx('alarm');radio.set(say('dash'));return}
 if(type==='beams'){radio.set(say('beams'));return}
 if(index){fx('insert');toast('Checkpoint 0'+(index+1),1150)}
 $('#guide small').textContent='RADAR RUSH  /  '+(index+1)+' OF 5'
 $('#guide strong').textContent=sections[index]
 $('#guide span').textContent=['Hide behind crates. Dodge red circles.','Wait for green to cross.','Hide behind machines. Dodge the lights.','Avoid both lights. Cross on green.','Through the door!'][index]
 const cue=['start','beams','lights','both','dash'][index]
 if(!index)radio.phase(say(cue),say(cue),comms.exit)
 else if(index===1||index===4)radio.remember(say(cue))
 else radio.set(say(cue))
}
function enter(destination){
 if(destination==='cactus-canyon'){
   hud.hidden=id('pause').hidden=false
   heardRoute.clear();quiet();hud.classList.remove('cinema','near','base','rush')
   hud.classList.add('trail');id('guide').hidden=false;id('toast').hidden=true
   id('keys').hidden=false;id('signal').hidden=true
   keyGuide('WASD  Walk   ·   Drag or arrows  Look   ·   Space  Jump   ·   E  Grab')
   fx('hatch');return
 }
 if(destination==='secret-base'){
   award('action','canyon')
   // Replaying the pass keeps the Desert log. Only replace Base results on re-entry.
   tasks=tasks.filter(t=>!t.base);step=tasks.length;log.length=step
   const bank=window.make33('area51',grade,set,skill)
   for(const t of journey(facilityTasks(grade,set,skill,bank,window.options33('area51',grade)),grade,set,skill,0)){
     t.controls=controls(t);tasks.push(t)
   }
   fresh();fx('hatch');hud.classList.add('base')
   id('toast').hidden=true;showRoute()
   keyGuide('WASD  Walk   ·   Drag or arrows  Look   ·   E  Use')
   radio.remember([comms.start]);radio.append(comms.start)
   return
 }
 if(destination==='radar-rush'){
   hud.hidden=id('pause').hidden=false
   tutorial=2;quiet();hud.classList.remove('cinema','near','base');hud.classList.add('rush')
   id('guide').hidden=false;id('toast').hidden=true
   keyGuide('WASD  Walk   ·   Space twice  Double jump')
   rushEvent('start');return
 }
 if(destination==='alien-lab'||destination==='ship'){
   const ship=destination==='ship'
   if(!ship)award('action','rush')
   hud.classList.remove('rush','cinema','near');hud.classList.add('base')
   id('guide').hidden=false;id('keys').hidden=false
   keyGuide('WASD  Walk   ·   Space  Jump   ·   E  Use')
   tasks=tasks.filter(t=>ship?t.region!=='UFO Interior':!t.region);step=tasks.length;log.length=step
   const bank=window.make33('area51',grade,set,skill,23)
   for(const t of journey(facilityTasks(grade,set,skill,bank,window.options33('area51',grade),ship?flightLayout:layout,ship?17:11),grade,set,skill,ship?2:1)){
     t.controls=controls(t);t.region=ship?'UFO Interior':'Alien Laboratory';tasks.push(t)
   }
   fresh();showRoute();fx('power')
   if(ship)radio.lead(['Pilot here! I’ll steer. You bring my ship back to life!'])
   else radio.lead([['Six locks. A bit dramatic. Let’s free our pilot!','Six systems to restart. That pilot needs us!','Quick! Six machines between us and a jailbreak!'][crew]])
   return
 }
 if(destination==='pack'){fx('hatch');showRoute();return}
 if(destination==='crater'||destination==='cell'||destination==='board'){
   const {fuel,code,unlocked}=world.info()
   hud.classList.remove('near','base')
   keyGuide('WASD  Walk   ·   Space twice  Double jump   ·   E  Pulse / Collect')
   const goal=unlocked?'Walk through the open UFO hatch.':fuel===3?'Use the keypad under the UFO.':'Jump to the gold cell at '+world.info().nextCell+'.'
   $('#guide small').textContent='CRATER CHASE  /  '+fuel+' OF 3'
   $('#guide strong').textContent=goal
   $('#guide span').textContent=fuel===3?'Cell code   '+code:(mobile?'Tap Pulse':'Press E')+' near bots. Dodge pink rings.'
   if(destination==='cell'){winSound();toast('Energy cells  •  UFO code   '+code,2100)}
   if(destination==='board')award('action','crater')
   radio.set(destination==='crater'?['Three energy cells hold the UFO code. Pulse nearby bots!',goal]:[goal])
   return
 }
 if(destination==='code'){openMenu('code');return}
 if(destination==='defense'){
   hud.classList.remove('near','base');id('toast').hidden=true
   keyGuide('WASD  Walk   ·   E  Fire')
   fx('alarm');return
 }
 if(destination==='wave'){
   const {phase}=world.info(),move=barricade[phase]
   const instruction=phase<2?'Step out of red. Fire when gold!':phase<4?
     (move.side<0?'Go left':'Go right')+' past the gold line. Fire at the coil!':'Jump the red wave or dodge wide. Fire!'
   const health=document.createElement('meter')
   health.max=barricade.length;health.value=health.max-phase
   health.setAttribute('aria-label','Barricade health')
   $('#guide small').replaceChildren('BARRICADE  '+health.value+'/'+health.max+' ',health)
   $('#guide strong').textContent=instruction
   $('#guide span').textContent=mobile?'Tap Fire on lock.':'Click or E on lock.'
   if(phase===1||phase===5)radio.remember([instruction]);else radio.set([instruction])
   return
 }
 if(destination==='departure'){
   award('action','defense');award('adventure','area51')
   hud.hidden=id('pause').hidden=true;id('outro').hidden=false
   const line='You fixed my ship! I owe you one, Earthling!'
   id('pilotName').hidden=false;$('#outro b').textContent=line
   radio.set([line]);fx('power');return
 }
 if(destination==='liftoff'){
   const line=['A flawless launch. Obviously, I supervised.','We made it! Who packed my tail in the airlock?','Next stop, the Milky Way! Bring snacks!'][crew]
   id('pilotName').hidden=true;$('#outro b').textContent=names[crew]+'   /   '+line;radio.set([line]);return
 }
 if(destination==='complete'){
   finishedAt??=Date.now()
   id('outro').hidden=true;radio.clear();winSound();openMenu('win')
 }
}
id('skipEnd').onclick=()=>world.finishFilm()
function togglePad(){
 if(menu||scene!=='play'||world.info().finished)return
 pad.hidden=!pad.hidden;world.loop(pad.hidden);if(pad.hidden)radio.resume();else radio.pause()
}
function back(){
 if(!pad.hidden)togglePad()
 if(world.info().focus>=0&&!freeze)world.back()
}
function closeMenu(){
 if(menu==='win')displayStage.stop()
 if(menu==='viewer'&&world.info().focus>=0)comic.restore(state)
 menu='';shade.hidden=true;radio.resume()
 if(scene==='play'&&pad.hidden)world.loop(true)
}
function exit(){
 movementDemo.stop()
 displayStage.stop();comic.stop();world.stop();scene='home';menu='';shade.hidden=game.hidden=hud.hidden=id('pause').hidden=pad.hidden=true
 home.hidden=false;radio.clear();musicTrack?.stop();clearTimeout(reaction)
 choose();if(mobile)try{screen.orientation?.unlock?.()}catch{}
}
function openMenu(which='pause'){
 if(scene!=='play'||introduction||help.open||welcome.open||world.info().departing)return
 if(world.info().finished&&which==='pause')which='win'
 if(!pad.hidden)togglePad()
 if(menu==='win')displayStage.stop()
 if(which!=='win')radio.pause()
 menu=which;shade.hidden=false;world.loop(false);page.replaceChildren();page.scrollTop=0
 function add(tag,text='',cls=''){
   const o=document.createElement(tag);o.textContent=text;o.className=cls;page.append(o);return o
 }
 function button(text,fn,primary=false){add('button',text,primary?'primary':'').onclick=fn}
 const {inCanyon,recovered,inBase,inRush,inLab,inCrater,inShip,inDefense,code,phase,stars}=world.info()
 add('small',scoreInfo.score+' points   •   Personal best '+scoreInfo.best)
 add('small',inDefense?'Area 51   /   Launch Defense':inShip?'Area 51   /   UFO Interior':inCrater?'Area 51   /   Crater Chase':inLab?'Area 51   /   Alien Laboratory':inRush?'Area 51   /   Radar Rush':inBase?'Area 51   /   Secret Base':inCanyon?'Area 51   /   Cactus Canyon':'Area 51   /   Crash site')
 const {found,opened,count,fetching,site}=world.info()
 const course=window.options33('area51',grade)[skill]
 function model(){
   const holder=add('div','','hero preview');holder.append(document.createElement('i'))
   const img=document.createElement('img');img.src=portrait(crew);img.alt=names[crew];holder.append(img)
 }
 if(which==='code'){
   add('h2','UFO access')
   add('p','Enter the digits from cells 1, 2 and 3.')
   add('b','Cell code   '+code,'reward')
   const out=add('h3','_   _   _'),pad=add('div','','digits')
   let digits=''
   for(const n of '1234567890'){
     const b=document.createElement('button');b.textContent=n;pad.append(b)
     b.onclick=()=>{
       digits+=n;fx('scan');out.textContent=digits.padEnd(3,'_').split('').join(' ')
       if(digits.length===3){
         if(world.board(digits)){menu='';shade.hidden=true;world.loop(true)}
         else{digits='';out.textContent='Check the order. Try again!';fx('caught')}
       }
     }
   }
   button('Back',closeMenu)
 }else if(which==='controls'){
   add('h2','Controls')
   const action=inDefense?'Fire':inCrater?'Pulse / collect':inCanyon?'Grab':inRush?'':'Use'
   const study=!(inDefense||inCrater||inCanyon||inRush)
   if(mobile)add('p','Stick • Move     Drag • Look     Jump × 2 • Boost')
   else{
     const keys=[['W A S D','Move'],['↔ ↕','Look'],['Space ×2','Jump'],['B','Gear'],['M','Sound']]
     if(action)keys.push(['E',action])
     if(study)keys.push(['H','Hint'],['P','Scratchpad'],['Q','Back'])
     add('div','','keyGrid').innerHTML=keys.map(([k,v])=>'<span><kbd>'+k+'</kbd> '+v+'</span>').join('')
   }
   if(study&&!inShip&&!inLab&&!inBase&&!world.info().site&&world.info().focus<0)
     button('Try moving again',()=>{closeMenu();movementDemo.start(world.viewpoint())})
   if(inDefense)add('p','Dodge red. Fire on gold. For the wave, jump or step beyond the blue lines.')
   if(inShip)add('p','In low gravity, walk and jump toward the raised blue dial. Restore gravity to open the bridge.')
   if(inCrater)add('p','Pulse knocks out nearby bots. Jump onto the striped platforms. The cells hold the code.')
   if(inRush)add('p','Wait for green. Use crates as cover.')
   if(inCanyon)add('p','Leave the pink ring. At the river, jump again in midair.')
   button('Resume',closeMenu,true)
 }else if(which==='win'){
   page.replaceChildren()
   const edition=setTitles[set]
   const kit=gear().filter(g=>g.owned)
   add('small','AREA 51    /    SIGNAL LOST')
   add('h2','Mission complete!','reward')
   add('p',pilot+' and '+names[crew]+' got the pilot home.','victors')
   const hero=add('div','','podium')
   const {score,best,stars}=scoreInfo
   add('strong',score+' points   •   '+stars+' / 6 stars','total')
   add('small',score===best?'Personal best!':'Personal best   '+best)
   add('p',kit.length?'Earned gear   •   '+kit.map(g=>g.title+(g.on?' (on)':'')).join('   /   '):'Explore for hidden stars to unlock gear.','earned')
   const actions=add('div','','nextSteps')
   function option(title,run,primary=false){
     const b=document.createElement('button');b.textContent=title;b.onclick=run
     if(primary)b.classList.add('primary')
     actions.append(b)
   }
   option('Save certificate',()=>certificate({player:pilot,mission:'Area 51 • Signal Lost',grade,course,edition,partner:names[crew],count:log.filter(Boolean).length,stars}),true)
   option('Mission Control',()=>openMenu('report'))
   option('Play again',()=>{closeMenu();scene='movie';play()})
   option('Return to missions',()=>location.assign('../#missions'))
   option('Return to registration',exit)
   viewer.celebrate(crew,kit,hero)
 }else if(which==='report'){
   const data=debrief({
     pilot,grade,skill,subject:'Fractions',adventure:'Area 51: Signal Lost',
     course:grade<4?'Fraction adventure':course,
     edition:setTitles[set],
     finishedAt,duration:Math.max(0,finishedAt-startedAt)
   },log,tasks)
   dashboard(page,data,insights(data,fractionIdeas),()=>openMenu('win'),'mc-area51')
 }else{
   add('h2','Mission paused')
   add('p',pilot+' • Grade '+grade+' • '+setTitles[set]+' • '+names[crew])
   if(inDefense){add('p','Dodge red and fire on gold. Step left then right to beat the shield.')}else if(inShip){add('p',systems[phase].guide)}else if(inCrater){add('p','Jump onto the gold platforms to collect the cells. Pulse nearby bots. Tap your character for the UFO code.')}else if(inRush){
     add('p','Reach the lab. Hide behind crates and machines. Avoid the red and orange circles. Wait for green at lasers. If spotted, try again from your last checkpoint.')
   }else if(inLab){add('p',labStations[phase].guide)
   }else if(inBase){
     add('p',rooms[phase].guide+'. Walk to the glowing equipment. '+(mobile?'Tap the gold action button.':'Click or press E.'))
   }else if(inCanyon){
     add('p',mobile?'Move with the stick, drag to look and tap Jump as you walk. Use Grab close to a part.':'Move with WASD. Drag to look. Jump with Space while walking. Press E by a part to grab it.')
     add('p','Recover the gear, prism and coil. Cross the laser fence when it goes dark, or jump over the beam.')
   }else{
   add('p',mobile?'Slide the left stick to walk. Drag on the right to look around.':'WASD to walk. Drag to look or use the arrow keys. Walk close and click or press E.')
   add('p',mobile?'Walk close and tap the gold button. Tap the equipment or choose Enlarge for bigger controls.':'At a machine, click its controls or adjust with the arrows. Enter confirms. Tab selects a part and E uses it. Q steps back.')
   }
   button('Resume',closeMenu,true)
   button('Audio settings',()=>{closeMenu();id('sound').click()})
   button('Graphics  /  '+(low?'Economy':'High'),()=>{low=world.quality();openMenu()})
   button('Restart crash site',()=>{closeMenu();scene='movie';clearTimeout(reaction);play()})
   button('Exit to registration',exit)
 }
}
id('padBtn').onclick=id('close').onclick=togglePad
// A second finger can jump while the first stays on the stick.
id('jump').onpointerdown=e=>{
 if(e.button===0){e.preventDefault();world.jump()}
}
id('jump').onclick=e=>{if(!e.detail)world.jump()}
id('controls').onclick=()=>openMenu('controls')
id('pause').onclick=()=>openMenu()
id('leave').onclick=back;id('hint').onclick=hint
window.addEventListener('keyup',e=>world?.release(e.key.toLowerCase()))
window.addEventListener('blur',()=>world?.clear())
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!mobile&&current()&&!large.open)openMenu()})
window.addEventListener('keydown',e=>{
 if(viewer.isOpen)return
 if(world?.info().departing){
   if(e.key==='Escape')world.finishFilm()
   return
 }
 const k=e.key.toLowerCase()
 if(scene==='movie'&&k==='escape'&&!rotate.open)crash()
 if(introduction||welcome.open||large.open||rotate.open||id('announce').open||help.open||scene!=='play'||e.ctrlKey||e.metaKey||e.altKey)return
 if(k==='escape'){
   if(menu){if(menu==='report')openMenu('win');else if(menu!=='win')closeMenu()}
   else if(!pad.hidden)togglePad()
   else openMenu()
   return
 }
 if(menu||e.target.tagName==='TEXTAREA')return
 if(k==='p'&&!e.repeat){togglePad();return}
 if(!current())return
 const fn={q:back,h:hint,b:()=>id('avatar').click(),f:()=>id('fullscreen').click(),m:()=>id('sound').click()}[k]
 if(fn){if(!e.repeat)fn();return}
 if((world.info().inBase||world.info().inLab||world.info().inShip)&&world.info().focus>=0){
   if(k==='enter'&&!e.target.closest?.('button,path')){e.preventDefault();if(!e.repeat)operate('submit')}
   return
 }
 if(k===' '&&e.target.closest?.('input,select,button,[contenteditable]'))return
 if(k==='tab'&&world.info().focus<0)return
 if(['tab','enter',' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault()
 if(!mobile&&!world.info().finished&&world.info().focus<0&&tutorial<2&&k==='w'){
   tutorial=2
   $('#guide span').textContent='Walk to the arrow • Drag to look'
 }
 world.key(k,e.repeat)
})
