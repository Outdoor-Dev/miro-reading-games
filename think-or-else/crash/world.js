import {takeStar} from './franchise.js'
import {impactView,stride} from './impact.js'
import {departure,duration} from './departure.js'
import {demonstrations} from './demos.js'
import {defense} from './defense.js'
import {launchArt} from './launchArt.js'
import {spaceship} from './ship.js'
import {shipArt} from './shipArt.js'
import {chase} from './crater.js'
import {craterArt} from './craterArt.js'
import {origin,laboratory} from './expedition.js'
import {laboratoryArt} from './labArt.js'
import {motion} from './motion.js'
import {rushState,entry,finish} from './rush.js'
import {rushArt} from './rushArt.js'
import {facilityState,doors,portals} from './facility.js'
import {facilityArt} from './facilityArt.js'
import {landscape} from './trailArt.js'
import {trailState,floor,parts as salvage} from './trail.js'
import {touchControls} from './touch.js'
import {firstPerson} from './camera.js'
import {trailhead,pass,threshold} from './canyon.js'
import {inkPass,lighting} from './comic.js'
import * as T from './assets/three.js'
import {group,place,plate,box,cyl,lump,label,glow,pool,V,pi,tau,range,mat} from './model.js'
import {desert} from './desert.js'
import {sites,station} from './equipment.js'
import {effects,supply} from './events.js'
const clamp=T.MathUtils.clamp
export function createWorld(canvas,gui){
 function lowPower(){
   const gl=document.createElement('canvas').getContext('webgl2'),ext=gl?.getExtension('WEBGL_debug_renderer_info')
   const soft=ext && /swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
   gl?.getExtension('WEBGL_lose_context')?.loseContext()
   return soft
 }
 const renderer=new T.WebGLRenderer({canvas,antialias:!lowPower(),alpha:false,powerPreference:'high-performance'})
 const desertScene=new T.Scene()
 let extra=null,roomArt,labView,craterView,shipView,launchView,code=""
 let film,outro=null,travel=0
 let rush=null,course=null,arrival=0
 let base=null,lab=null,announced=false
 let scene=desertScene,trail=null,terrain=null,lastCue=''
 const eyes=new T.PerspectiveCamera(63,1,.045,150),ray=new T.Raycaster()
 let cam=eyes
 eyes.rotation.order='YXZ'
 eyes.layers.enableAll()
 for(const layer of [4,5,6])eyes.layers.disable(layer)
 const inspection=eyes.clone()
 const draw=inkPass(renderer,eyes)
 ray.layers.enableAll()
 const obstacles=[],animate=desert(scene,obstacles,sites[3],sites[2])
 const machines=sites.slice(0,3).map((_,i)=>station(scene,i))
 const events=effects(scene,machines,sites[3]),canyon=trailhead(scene)
 let cinema=0,opened=false
 const star=group(scene,6.6,1.22,2.13)
 obstacles.push([supply[0],supply[1],.8])
 let fetching=false,count=0,foot=0
 const target=()=>opened?pass:fetching?supply:sites[site]
 let shape=new T.Shape()
 for(let i=0;i<=8;i++){
   let a=i*pi/4,r=i%2?.16:.54
   shape[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)
 }
 const starGeo=new T.ExtrudeGeometry(shape,{depth:.08,bevelThickness:.04,bevelSize:.04,bevelSegments:2})
 place(star,new T.Mesh(starGeo,mat('!#ffde41')))
 glow(star,'#ffbb00',0,0,0,2.2,.88)
 const beacon=group(scene,sites[3][0],0,sites[3][1])
 beacon.rotation.y=sites[3][2]
 for(let [h,r,c] of [[.15,.65,'#322046'],[.28,.58,'#d85833'],[.42,.49,'#51436a']])cyl(beacon,c,0,h,0,r,.21)
 for(let i=0;i<4;i++){
   const wing=group(beacon);wing.rotation.y=i*pi/2
   plate(wing,'#a984b0',0,.71,-.398,.26,.74,.15)
   box(wing,'!#ffb345',0,.86,-.486,.15,.13,.04)
 }
 const gem=group(beacon,0,.88,0)
 for(let s of [1,-1])cyl(gem,'!#57fff8',0,.17*s,0,.01,.36,.274,6).rotation.z=s<0?pi:0
 glow(gem,'#43ffff',0,0,.15,1.7,.92)
 label(beacon,'BEACON',0,.39,.58,.83,.2)
 const beaconGlow=pool(scene,'#3ffffd',beacon.position.x,.02,beacon.position.z,3,3,.62,true)
 const sparks=Array.from({length:28},()=>lump(scene,'!#ffda39',0,0,0,.023,.059,.021))
 const player=V(),keys=new Set()
 const eyeHeight=1.78,gravity=motion.gravity
 let lift=0
 const along=()=>player.x-pass[0],across=()=>player.z-pass[1]
 function warning(msg=''){
   const el=gui.hazard
   if(el.textContent!==msg){el.textContent=msg;el.hidden=!msg;el.classList.toggle("safe",!!rush&&/^(Green|In cover|LAB)/.test(msg))}
 }
 const hud=gui.hazard.parentElement
 const impact=impactView(hud)
 const demo=demonstrations(hud,gui.mobile)
 let jumps=0,grace=0,buffer=0,accident=null
 const crate=(x,z)=>Math.abs(x+6)<.99&&Math.abs(z-4.6)<.85
 const ground=()=>eyeHeight+(extra?extra.deck(along()-origin,across()):rush?rush.deck(along()-entry,across()):base?base.deck(along(),across()):trail?floor(along(),across()):crate(player.x,player.z)?.91:0)
 function jump(){
   if(!run||paused||finished||focus>=0||gui.blocked()||accident||rush?.caught||arrival)return
   if(player.y===ground()||grace>0)jumps=0
   else if(!jumps)jumps=1
   if(jumps>=2){buffer=motion.buffer;return}
   lift=jumps?motion.boost:motion.launch
   if(jumps&&trail&&!base&&along()>27)demo.done('double')
   if(extra?.inside)demo.done('float')
   gui.sound(jumps?'boost':'jump');jumps++;grace=buffer=0
 }
 function landJump(){
   player.y=ground();lift=0
   if(jumps)gui.sound('land')
   jumps=0
   if(buffer>0)jump()
 }
 function clearFlight(){
   impact(0);hud.classList.remove('wet','lifted');accident=null
   jumps=lift=buffer=grace=0
 }
 function recover(kind){
   const wet=kind==='wet',s=along(),v=across()
   const bank=wet?(s<32.15?29:34):s
   accident={wet,bank,v:wet?0:v,age:0,y:player.y}
   hud.classList.add(kind);if(wet)gui.sound('splash')
   keys.clear();point=null;touch.reset()
 }
 function rescue(dt){
   const a=accident
   a.age+=dt
   const t=Math.min(1,a.age/(a.wet?motion.swim:motion.lift))
   if(!a.wet){
     const h=clamp(Math.min(t*3,(1-t)*4),0,1)
     player.y=eyeHeight+1+(a.y-eyeHeight-1)*(1-t)+(2.95+(a.y-eyeHeight-1)*(t-1))*Math.sin(h*pi/2)
   }
   if(t===1){
     player.set(pass[0]+a.bank,eyeHeight+1,pass[1]+a.v)
     clearFlight();keys.clear();touch.reset();gui.sound('land')
   }
 }
 let returnView=null
 let yaw=0,pitch=0,site=0,focus=-1,found=false,finished=false,time=0,run=false,paused=false,low=!renderer.getContext().getContextAttributes().antialias
 let shake=0,last=0,near=-1,point=null,hover=null,walkTime=0
 const touch=touchControls({
   surface:canvas,stick:gui.stick,action:gui.action,
   canMove:()=>run&&!paused&&focus<0&&!finished&&!accident&&!rush?.caught&&!gui.blocked(),
   look:(dx,dy)=>{yaw-=dx;pitch=clamp(pitch-dy,-1.56,1.56)},
   interact:(x,y)=>use(null,x,y)
 })
 const commandIndex=()=>machines[focus]?.parts.findIndex(o=>o===hover)??-1
 const info=()=>({site,focus,near,found,finished,opened,fetching,count,inCanyon:!!trail&&!base,inBase:!!base&&!rush&&!extra,departing:outro!=null,inDefense:extra?.kind==='defense',lane:extra?.lane,lock:extra?.lock,bossOpen:extra?.open,percent:extra?.percent,inLab:extra?.kind==='lab',inShip:extra?.kind==='ship',floating:!!extra?.inside,inCrater:extra?.kind==='crater',code:extra?.code||code,fuel:extra?.bag?.size,nextCell:extra?.kind==='crater'?extra.target.name:'',unlocked:extra?.unlocked,inRush:!!rush,checkpoint:rush?.checkpoint,phase:extra?.phase??base?.phase,stars:base?.stars.size||0,recovered:trail?[...trail.bag]:[]})
 function resize(){
   const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight
   if(w<2||h<2)return
   eyes.aspect=inspection.aspect=w/h
   renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((low?340000:1800000)/w/h)))
   renderer.setSize(w,h,false)
   eyes.updateProjectionMatrix()
   if(cam===inspection)frameInspection()
 }
 resize();window.addEventListener('resize',resize)
 let searchStart=0,nextPulse=0,assistance=0
 function aim(){
   if(extra){
     const p=extra.target
     yaw=Math.atan2(along()-origin-p.s,across()-p.v);pitch=extra.kind==='defense'?.16:-.11;return
   }
   if(rush){yaw=-pi/2;pitch=-.13;return}
   if(base){
     const {s,v}=base.target
     const gate=doors.find(d=>along()<d&&s>d||along()>d&&s<d)
     yaw=Math.atan2(along()-(gate??s),across()-(gate?portals[doors.indexOf(gate)]:v));pitch=-.09
     return
   }
   if(trail){
     const goal=trail.goal(along(),across())
     yaw=Math.atan2(along()-goal.s,across()-goal.v);pitch=-.16
     return
   }
   if(site===3)assistance=3
   const [x,z]=target();yaw=Math.atan2(player.x-x,player.z-z);pitch=-.055
 }
 function view(){
   firstPerson(eyes,player,yaw,pitch,walkTime)
   if(accident&&!accident.wet&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
     eyes.rotateZ(.19*Math.sin(4*pi*accident.age/motion.lift))
   eyes.updateMatrixWorld()
   if(cam===inspection)frameInspection()
 }
 function frameInspection(){
   const {root,h,w}=machines[focus],a=root.rotation.y
   const wide=innerWidth>innerHeight,aspect=inspection.aspect
   const dist=gui.mobile()?Math.max((h+.12)/(wide?.74:.38),(w+.27)/aspect/(wide?.554:.89)):Math.max((h+.15)/.616,(w+.27)/aspect/(innerWidth>760?.55:.78))
   inspection.fov=54;inspection.position.copy(root.position).add(V(Math.sin(a)*(dist+.26),.012,Math.cos(a)*(dist+.26)))
   inspection.rotation.set(0,a,0,'YXZ')
   inspection.updateProjectionMatrix()
   // Only the control layer sits beside the guide. Its inverse is also used
   // for picking, including immediately after a resize while play is paused.
   if(innerWidth>760||gui.mobile()){
     const upright=gui.mobile()&&innerHeight>=innerWidth
     inspection.projectionMatrix.elements[8]=(upright?0:gui.mobile()?-.374:-.356)
     if(gui.mobile())inspection.projectionMatrix.elements[9]=(upright?.13:Math.min(.16,52/innerHeight))
     inspection.projectionMatrixInverse.copy(inspection.projectionMatrix).invert()
   }
   inspection.updateMatrixWorld()
 }
 // One return point per deliberate interaction, including multi-question
 // stations. A rebuild, retry or guided practice must never replace it.
 function setFocus(i){
   if(i>=0&&!returnView) returnView={position:player.clone(),yaw,pitch,walkTime,lift,fov:eyes.fov,zoom:eyes.zoom}
   if(i<0&&returnView){
     player.copy(returnView.position)
     ;({yaw,pitch,walkTime,lift}=returnView)
     eyes.fov=returnView.fov;eyes.zoom=returnView.zoom
     returnView=null
   }
   cam=i<0||base?eyes:inspection
   focus=i;travel=0
   if(cam===inspection){
     inspection.layers.set(i+1);inspection.layers.enable(i+4)
   }
   keys.clear();touch.reset();point=null
   eyes.updateProjectionMatrix()
   view()
 }
 function switchView(i){
   touch.prompt('');near=-1;canvas.title='';setHover(null)
   setFocus(i);gui.focus(i)
 }
 function allowed(x,z){
   if(extra)return extra.allowed(x-pass[0]-origin,z-pass[1],player.y-eyeHeight)
   if(rush)return rush.allowed(x-pass[0]-entry,z-pass[1],player.y-eyeHeight,true)
   if(base)return base.allowed(x-pass[0],z-pass[1],player.y-eyeHeight)
   if(trail)return trail.allowed(x-pass[0],z-pass[1],player.y-eyeHeight)
   const gate=threshold(x,z,cinema)
   if(!gate.allowed)return false
   if(!gate.aisle&&(Math.hypot(x,z)>13.1||crate(x,z)&&player.y<eyeHeight+.909||obstacles.some(([u,v,r])=>!(u===-6&&v===4.6)&&Math.hypot(x-u,z-v)<r+.27)))return false
   return sites.every(([u,v,a],i)=>{
     const dx=x-u,dz=z-v
     return Math.abs(dx*Math.cos(a)-dz*Math.sin(a))>[1.98,1.77,2.07,.89][i]||Math.abs(dx*Math.sin(a)+dz*Math.cos(a))>.87
   })
 }
 function move(dt){
   if(focus>=0||finished||rush?.caught||arrival||accident)return
   // Integrate the canyon in small increments even when a school laptop drops frames.
   if(trail&&dt>.017){
     const steps=Math.ceil(dt*60)
     for(let i=0;i<steps;i++)move(dt/steps)
     return
   }
   buffer=Math.max(0,buffer-dt)
   grace=player.y===ground()&&!lift?motion.grace:Math.max(0,grace-dt)
   if(lift||player.y>ground()){
     const pull=extra?.inside?motion.floatGravity:gravity
     player.y+=lift*dt-pull*dt*dt/2
     lift-=pull*dt
     if(trail&&!base&&player.y<eyeHeight-.52){recover('wet');return}
     if(player.y<=ground())landJump()
     const ceiling=extra?.inside?7:rush&&Math.abs(along()-entry-198)<.6?1+rush.gap-.32:base?5.55:trail&&along()>41?4.6:Infinity
     if(player.y>ceiling){player.y=ceiling;lift=Math.min(lift,0)}
   }
   const down=k=>Number(keys.has(k))
   yaw+=(down('arrowleft')-down('arrowright'))*dt*1.85
   pitch=clamp(pitch+(down('arrowup')-down('arrowdown'))*dt*1.31,-1.56,1.56)
   const f=down('w')-down('s')+touch.axis.y,r=down('d')-down('a')+touch.axis.x
   const speed=extra?.hit ? stride(extra.hit) : base?.slowed ? .29 : trail?.slowed&&!lift&&Math.abs(across())<4.6 ? .36 : 1
   const k=dt*speed*(keys.has('shift')&&!(trail&&!base&&along()>28&&along()<41)?5.75:3.9)/Math.max(1,Math.hypot(f,r))
   const dx=k*(r*Math.cos(yaw)-f*Math.sin(yaw)),dz=k*(-f*Math.cos(yaw)-r*Math.sin(yaw))
   // Keep sprint steps shorter than the smallest solid radius on slow frames.
   const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.2))
   for(let i=0;i<steps;i++){
     const slope=base&&!rush&&!extra&&!lift&&Math.abs(player.y-ground())<.001
     if(allowed(player.x+dx/steps,player.z))player.x+=dx/steps
     if(slope&&Math.abs(ground()-player.y)<.1)player.y=ground()
     if(allowed(player.x,player.z+dz/steps))player.z+=dz/steps
   }
   if((f||r)&&player.y===ground()){
    walkTime+=dt*10;foot-=dt
    if(foot<=0){gui.sound('step');foot=keys.has('shift')?.26:.39}
   }
 }
 function setHover(o){
   if(hover===o)return
   if(hover){hover.scale.copy(hover.userData.size);hover.position.z-=.035}
   hover=o
   if(o){o.userData.size=o.scale.clone();o.scale.multiplyScalar(1.055);o.position.z+=.035}
   canvas.style.cursor=o?'pointer':focus>=0?'default':'grab'
 }
 function probe(x,y){
   if(focus<0||base)return null
   machines[focus].root.updateMatrixWorld(true) // Consecutive clicks can arrive before the next render.
   ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},inspection)
   return ray.intersectObjects(machines[focus].parts,false)[0]?.object??null
 }
 function enterPass(){
   terrain??=landscape(desertScene.userData.sky)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     canvas.animate([{opacity:.32},{opacity:1}],{duration:420,easing:'ease-out'})
   }
   warning();code='';extra=null;rush=null;arrival=0;base=null;announced=false;scene=terrain.scene;demo.reset();trail=trailState();lastCue='';near=-1
   gui.way.hidden=true;gui.prompt.textContent='';touch.prompt('')
   gui.enter('cactus-canyon')
 }
 function trailGuide(pickup=-1){
   const s=along(),v=across(),feet=player.y-eyeHeight
   demo.show(!accident&&s>27&&s<39?'double':'')
   near=trail.nearby(s,v,feet)
   const cue=trail.cue(s,v,feet)
   const key=[cue,near,trail.bag.size].join('/')
   if(lastCue!==key){
     const text=near<0?'':'Grab '+salvage[near].name
     touch.prompt(text)
     gui.prompt.textContent=gui.mobile()||!text?'':'Click or E   •   '+text
     gui.prompt.parentElement.classList.toggle('near',!!text)
     gui.route(cue,near,pickup,trail.bag.size)
     lastCue=key
   }
 }
 function enterLab(){
   roomArt=labView??=laboratoryArt()
   arrival=0;rush=null;extra=laboratory();near=-2
   scene=roomArt.scene;gui.enter('alien-lab')
 }
 function enterCrater(){
   extra=chase();roomArt=craterView??=craterArt()
   scene=roomArt.scene;near=-2;warning();gui.enter('crater')
 }
 function enterShip(){
   extra=spaceship();roomArt=shipView??=shipArt()
   scene=roomArt.scene;near=-2;warning();gui.enter('ship')
 }
 function enterDeck(){
   extra=defense();roomArt=launchView??=launchArt();near=-2
   film??=departure(roomArt);film.reset()
   scene=roomArt.scene;near=-2;warning();gui.enter('defense')
 }
 function roomGuide(){
   if(focus>=0)return
   const detect=()=>extra.near(along()-origin,across(),player.y-eyeHeight,yaw)
   let hit=detect()
   if(hit===9){
     takeStar(extra.kind,()=>{extra.star=true},gui.bonus)
     hit=detect()
   }
   if(hit===near)return
   near=hit
   const field=extra.kind==='crater'
   const text=extra.kind==='defense'?(near>=0?'Fire!':''):field?(near===7?'Keypad':near>=0?'Take cell':'Pulse'):near<0?'':near===7?'Exit':near===6?'Get pack':'Use '+extra.target.name
   touch.prompt(text)
   gui.prompt.textContent=gui.mobile()||!text||field&&near<0?'':'Click or E   •   '+text
   hud.classList.toggle('near',near>=0)
 }
 function roomUse(x,y){
   if(focus>=0||finished)return
   roomGuide()
   if(extra.kind==='defense'){
     extra.fire(along()-origin,across(),gui.sound,yaw)
     roomGuide();return
   }
   if(extra.kind==='crater'){
     if(near===7)gui.enter('code')
     else if(near>=0){extra.bag.add(near);gui.enter('cell')}
     else{extra.fire(along()-origin,across(),player.y-eyeHeight,gui.sound);demo.done('pulse')}
     roomGuide();return
   }
   if(x!=null&&near>=0){ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},eyes);if(!roomArt.hit(near,ray))return}
   if(near<0)return
   keys.clear();touch.reset();touch.prompt('');point=null
   gui.prompt.textContent='';hud.classList.remove('near')
   if(near===7&&extra.opened===1)enterCrater()
   else if(near===6){extra.phase++;gui.enter('pack')}
   else if(extra.target.station!=null){setFocus(extra.target.station);gui.focus(focus)}
   near=-2;if(!finished)roomGuide()
 }
 function baseGuide(){
   if(focus>=0)return
   let hit=base.near(along(),across())
   if(hit>=7){
     takeStar(hit-7,()=>base.stars.add(hit-7),gui.bonus)
     hit=base.near(along(),across())
   }
   if(hit===near)return
   near=hit
   const text=near<0?'':(base.target.station==null?'Take ':'Use ')+base.target.name
   touch.prompt(text)
   gui.prompt.textContent=gui.mobile()||!text?'':'Click or E   •   '+text
   gui.prompt.parentElement.classList.toggle('near',!!text)
 }
 function leaveInstrument(){
   setFocus(-1);near=-2
   gui.focus(-1);extra?roomGuide():baseGuide()
 }
 function guide(){
   let tip=''
   if(focus<0){
     const [x,z,,name]=target(),dist=Math.hypot(player.x-x,player.z-z)
     const delta=see(x,z)
     if(!found&&!finished&&Math.hypot(player.x-star.position.x,player.z-star.position.z)<1.36)
       takeStar('desert',()=>{found=true},gui.collect)
     const prior=near
     near=finished?-1:opened?-1:dist<(fetching?2.22:site===3?2.29:3.12)&&(site===3||delta>.35)?(fetching?5:site):-1
     if(prior!==near){
       gui.proximity(near)
       touch.prompt(near<0?'':near===5?'Get spares':near===3?'Activate':'Use '+name.toLowerCase())
     }
     const p=V(x,fetching?2.48:[3.46,3.96,3.48,2.55][site],z).project(eyes)
     const right=Math.sin(Math.atan2(x-player.x,player.z-z)+yaw)>0
     const edge=delta<0||Math.abs(p.x)>.88
     if(site===3&&!opened&&near<0){
       // Simulation time stops while help or the scratchpad is open.
       const elapsed=time-searchStart
       const level=elapsed>=40?3:elapsed>=23?2:elapsed>=10?1:0
       if(level>assistance){assistance=level;gui.clue(level)}
       if(time>=nextPulse){
         const strength=clamp((12-dist)/9.7,0,1)
         nextPulse=time+1.48-strength*1.11
         gui.ping(strength,Math.sin(Math.atan2(x-player.x,player.z-z)+yaw))
       }
     }
     gui.way.hidden=finished||near!==-1||site===3&&assistance<3
     gui.way.firstElementChild.hidden=edge||site<3
     gui.way.style.left=clamp(edge?(right?93:7):50+p.x*50,gui.mobile()?22:7,gui.mobile()?78:93)+'%'
     gui.way.style.top=clamp(delta<0?50:50-p.y*50,gui.mobile()?34:21,gui.mobile()?63:71)+'%'
     gui.way.lastElementChild.textContent=(edge?(right?'→ ':'← '):'')+name+' · '+Math.ceil(dist)+' m'
     if(!gui.mobile()&&near!==-1)tip='Click or E   •   '+(near===5?'Grab spare cells':site===3?'Activate beacon':'Use '+name.toLowerCase())
   }else{
     if(hover)canvas.title=hover.userData.text
     else canvas.title=''
   }
   if(gui.prompt.textContent!==tip){gui.prompt.textContent=tip;gui.prompt.parentElement.classList.toggle('near',!!tip)}
 }
 function see(x,z){return Math.cos(Math.atan2(player.x-x,player.z-z)-yaw)}
 function finishFilm(){
   if(outro==null)return
   outro=null;gui.enter('complete')
 }
 function tick(now){
   if(!run||paused||gui.suspended())return
   const elapsed=(now-last)/1000,dt=clamp(elapsed,0,.15);last=now;time+=dt
   if(outro!=null){
     const was=outro;outro+=dt
     if(was<2.5&&outro>=2.5)gui.sound('ignite')
     if(was<6.7&&outro>=6.7)gui.enter('liftoff')
     if(was<10&&outro>=10)gui.sound('charge')
     film.draw(outro,eyes);draw(scene,cam,low)
     if(outro>=duration)finishFilm()
     return
   }
   if(opened)cinema+=dt
   if(opened&&!terrain)terrain=landscape(desertScene.userData.sky)
   if(extra){if(focus<0)warning(extra.update(dt,gui.sound,along()-origin,across(),player.y-eyeHeight,yaw))}
   else if(base)base.update(dt)
   else if(trail)trail.update(dt)
   else canyon(time,cinema)
   impact(extra?.hit)
   if(accident)rescue(dt);else move(dt)
   // Only visual feedback advances while a laboratory or ship puzzle is open.
   if(base&&focus>=0)travel+=(gui.travel()-travel)*(1-Math.exp(-dt*17))
   if(extra){
     if(extra.kind==='crater'&&along()-origin>105.75)enterShip()
     if(extra.kind==='ship'&&along()-origin>155)enterDeck()
     if(extra.kind==='defense'){
       if(extra.won&&!finished){
         roomArt.animate(extra);finished=true;outro=0;touch.reset();keys.clear();point=null
         gui.prompt.textContent='';warning();gui.enter('departure');return
       }
       if(extra.phase!==extra.shown){extra.shown=extra.phase;gui.enter('wave')}
     }
     demo.show(extra.kind==='crater'&&extra.near(along()-origin,across(),player.y-eyeHeight)<0?'pulse':extra.inside?'float':'')
     view();roomGuide();roomArt.animate(extra,along()-origin,across(),travel)
     draw(scene,cam,low);return
   }
   if(!trail&&opened&&threshold(player.x,player.z,cinema).inside)enterPass()
   if(trail&&!base&&trail.bag.size===3){
     if(along()>32)lab??=facilityArt()
     if(!announced&&along()>38.5){
       announced=true;gui.approach()
     }
     if(along()>43.4){
       base=facilityState();scene=lab.scene;near=-2
       gui.enter('secret-base')
     }
   }
   if(base&&!rush&&base.phase===6){
     course??=rushArt()
     if(along()>entry+.5){
       rush=rushState();scene=course.scene;near=-1
       gui.prompt.textContent='';touch.prompt('');gui.enter('radar-rush')
     }
   }
   if(rush){
     const s=along()-entry
     if(!arrival)warning(rush.tick(dt,s,across(),(type,arg)=>{
       if(type==='reset'){
         player.set(pass[0]+entry+arg,eyeHeight+1,pass[1]);clearFlight()
         keys.clear();touch.reset();point=null
       }
       gui.rushEvent(type,arg)
     }))
     view();course.animate(rush,along()-entry)
     draw(scene,cam,low)
     if(!finished&&s>=finish){
       if(!arrival){warning();keys.clear();touch.reset();gui.rushEvent('lab')}
       arrival+=dt
       if(arrival>2.2)enterLab()
     }
     return
   }
   if(base){
     warning(focus<0?base.sense(dt,along(),across(),gui.sound):'')
     view();baseGuide();lab.animate(base,travel)
     draw(scene,cam,low)
     return
   }
   if(trail){
     const cue=trail.attack(dt,along(),across(),gui.sound)
     if(trail.slowed&&!accident)recover('lifted')
     warning(accident?.wet?'Splash! Free bath!':cue)
     view();trailGuide();terrain.animate(trail)
     draw(scene,cam,low)
     return
   }
   view();guide();gui.steps?.(dt,near===0);animate(time,site);events(dt,time,site,fetching,count,opened,focus,eyes);machines.forEach(m=>m.animate(dt))
   beaconGlow.visible=site===3;gem.visible=site===3&&!opened;gem.position.y=1.32+Math.sin(time*3)*.125;gem.rotation.y=time*1.5
   star.visible=!found;star.rotation.y=time*1.76;star.position.y=1.32+Math.sin(time*2)*.112
   shake=Math.max(0,shake-dt)
   for(let o of sparks){
     o.visible=shake>0
     if(o.visible){o.position.addScaledVector(o.userData.v,dt);o.userData.v.y-=dt*7;o.rotation.z+=dt*6}
   }
   lighting.value=site/3;draw(scene,cam,low)
 }
 function loop(active){
   paused=!active;touch.reset();keys.clear();point=null;last=performance.now()
   renderer.setAnimationLoop(active?tick:null)
 }
 function use(command,x,y){
   if(paused||!run||finished||rush||accident)return
   if(extra)return roomUse(x,y)
   if(base){
     if(focus>=0||near<0||base.locked)return
     if(x!=null){
       ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},eyes)
       if(!lab.hit(near,ray))return
     }
     keys.clear();touch.reset();touch.prompt('');point=null
     gui.prompt.textContent='';gui.prompt.parentElement.classList.remove('near')
     if(base.target.station!=null){
       setFocus(base.target.station)
       gui.focus(focus)
     }else{
       base.advance();gui.pickup(base.phase)
     }
     near=-2;baseGuide();return
   }
   if(trail){
     if(near>=0&&!trail.bag.has(near)){
       const item=near
       trail.bag.add(item);trailGuide(item)
     }else gui.routeHelp()
     return
   }
   if(focus>=0){
    if(command)gui.command(command)
    return
   }
   if(x!=null&&near>=0&&near<3){
     ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},eyes)
     if(!ray.intersectObject(machines[near].root,true).length)return
   }
   if(near>=0){keys.clear();touch.reset();touch.prompt('')}
   if(near===5){
    fetching=false;near=-1;keys.clear();gui.collectSpare(count)
   }
   else if(near===3){
     opened=true;assistance=0;near=-1;keys.clear();gui.unlock()
   }
   else if(near===site)switchView(site)
   else gui.help()
 }
 canvas.onpointerdown=e=>{
  if(e.button||accident||paused||finished||point||gui.blocked()||(focus<0&&e.pointerType==='touch'))return
  const target=probe(e.clientX,e.clientY)
  point={initial:target?.userData.cmd,dragBand:target?.userData.text==='Set level'?target.userData.cmd:null,x:e.clientX,y:e.clientY,moved:0,id:e.pointerId};canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
   if(paused||finished||base&&focus>=0||(point&&point.id!==e.pointerId))return
   if(focus>=0){
     const hit=probe(e.clientX,e.clientY),cmd=hit?.userData.cmd
     if(point?.dragBand&&cmd?.startsWith('band')&&cmd!==point.dragBand){
       point.dragBand=cmd;point.moved=8;use(cmd)
     }else setHover(hit)
     return
   }
   if(point&&point.id===e.pointerId){
     const dx=e.clientX-point.x,dy=e.clientY-point.y
     // A click cannot also be a look gesture. Apply the entire drag once
     // it clears the same tolerance that pointerup uses for activation.
     if(point.moved<7&&Math.abs(dx)+Math.abs(dy)<7)return
     point.x=e.clientX;point.y=e.clientY;point.moved=7
     yaw-=dx*.0045;pitch=clamp(pitch-dy*.0045,-1.56,1.56)
   }
 }
 canvas.onpointerup=e=>{
   if(point?.id===e.pointerId&&point.moved<7){
     const cmd=probe(e.clientX,e.clientY)?.userData.cmd
     if(e.pointerType==='touch'&&focus>=0&&cmd!==point.initial&&!point.dragBand){point=null;return}
     if(!point.dragBand||cmd?.startsWith('band'))use(cmd,e.clientX,e.clientY)
   }
   if(point?.id===e.pointerId)point=null
 }
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(point?.id===e.pointerId)point=null}
 function key(k,repeat){
   if(paused||finished||accident)return
   if(focus<0){
     if(repeat)return
     keys.add(k)
     if(k===' '&&!repeat)jump()
     if(k==='e'&&!repeat)use()
   }else{
     if(base)return
     const parts=machines[focus].parts
     if(k==='tab'){
       setHover(parts[(commandIndex()+1)%parts.length]);return
     }
     if(repeat&&['enter','e',' '].includes(k))return
     if(!repeat&&/^[0-9]$/.test(k)){use('num'+k);return}
     if(k==='backspace'){use('clear');return}
     const cmd={arrowleft:'minus',arrowdown:'minus',arrowright:'plus',arrowup:'plus',enter:'submit',e:hover?.userData.cmd,' ':hover?.userData.cmd}[k]
     if(cmd)use(cmd)
   }
 }
 // A short real-time shot. Stop drawing once the dust settles.
 let frameId
 function land({paused,approach,impact}){
   loop(false);run=false;scene=desertScene;extra=null;rush=null;arrival=0;base=null;trail=null;cam=eyes
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   let elapsed=0,prior=0,hit=false
   for(const o of sparks)o.visible=false
   star.visible=gem.visible=false
   lighting.value=0
   const renderFlight=stamp=>{
     const dt=prior?clamp((stamp-prior)/1000,0,.28):0
     prior=stamp
     if(paused()){frameId=requestAnimationFrame(renderFlight);return}
     elapsed+=dt
     const air=Math.max(0,1-elapsed/2.12),since=elapsed-2.12
     if(!hit&&since>=0){
       hit=true;impact()
       for(const o of sparks){
         o.layers.set(0);o.material=mat('!#ffda39');o.visible=true
         o.position.set(range(-3,4),.68,-7)
         o.userData.v=V(range(-10,10),range(3,11),range(1,7))
         o.scale.set(.051,.23,.05)
       }
     }
     for(const o of sparks)if(o.visible){
       o.position.addScaledVector(o.userData.v,dt);o.userData.v.y-=dt*15
       o.rotation.z+=dt*6;o.visible=since<1.07&&o.position.y>.05
     }
     cam.fov=57
     cam.position.set(0,4.25,9)
     cam.lookAt(-12*air,4.5+16*air,-14)
     if(!reduced&&hit&&since<.52)cam.position.y+=.23*Math.sin(57*since)*(1-since/.52)
     cam.updateProjectionMatrix()
     animate(elapsed,0,elapsed)
     draw(scene,cam,low)
     if(elapsed<3.55)frameId=requestAnimationFrame(renderFlight)
   }
   approach();frameId=requestAnimationFrame(renderFlight)
 }
 return {key,info,viewpoint:()=>({x:player.x,z:player.z,yaw,pitch}),resize,jump,land,finishFilm,
   board(digits){
     if(extra?.kind!=='crater'||extra.bag.size!==3||digits!==extra.code.replaceAll(' ',''))return false
     extra.unlocked=true;code=extra.code;gui.sound('hatch');gui.enter('board');return true
   },
   engage(){if(base&&!extra)base.checks++},
   unlockRoom(){if(extra){extra.phase++;gui.sound(extra.phase===6?'power':'insert')}else base.advance();leaveInstrument()},
   replayRush(){
     if(!base||!finished)return
     extra=null;scene=course.scene;touch.prompt('');gui.prompt.textContent='';near=-1;clearFlight();warning()
     player.set(pass[0]+entry+2,ground(),pass[1]);yaw=-pi/2;pitch=-.15
     lift=walkTime=foot=arrival=0;rush=rushState();finished=false
     gui.enter('radar-rush')
   },
   replayPass(){
     if(!trail||!finished)return
     // Only the player's explicit Replay action may reset a completed course.
     finished=false;lift=walkTime=foot=0
     player.set(pass[0]+.35,eyeHeight,pass[1]);yaw=-pi/2;pitch=-.12
     enterPass();view();trailGuide()
   },
   teach:()=>machines[focus]?.teach(),loop,release:k=>keys.delete(k),clear:()=>{keys.clear();touch.reset();point=null},aim,
   init(tasks){
     cancelAnimationFrame(frameId)
     for(const o of sparks){o.visible=false;o.scale.set(.023,.059,.021)}
     extra=null;rush=null;arrival=0;base=null;trail=null;scene=desertScene;cam=eyes;touch.prompt('')
     outro=null;code='';warning();returnView=null;eyes.fov=63;eyes.zoom=1;eyes.updateProjectionMatrix()
     clearFlight();player.set(0,eyeHeight,9);yaw=0;pitch=.038;site=0;focus=near=-1;finished=found=false;shake=time=0
     run=true;cinema=0;opened=false;fetching=false;count=foot=0;setHover(null)
     machines.forEach((m,i)=>{const t=tasks.find(t=>t.site===i);m.build(t,{v:t.start,marked:new Set(),fitted:new Set(),bits:new Set()})})
     gui.focus(-1);loop(true);tick(last)
   },
   order(n){fetching=true;count=n;switchView(-1)},
   refresh(t,state,done){
     setHover(null);machines[t.site].build(t,state,done)
     if(done){
       site++;switchView(-1)
       if(site===3){
         searchStart=time;nextPulse=time;assistance=0
         gui.way.hidden=true
       }
     }
   },
   back(){if(focus>=0)base?leaveInstrument():switchView(-1)},
   stop(){loop(false);run=false},
   get low(){return low},quality(){low=!low;resize();return low},
   spark(k,n){
    shake=k==null?.57:.23
    const root=machines[focus].root
    const origin=root.localToWorld(V(k==null?0:(k-(n-1)/2)*2.74/n,k==null?-.29:.11,.54))
    for(let o of sparks){
      if(k==null){
        o.material=mat(range(0,1)>.5?'!#85f7ff':'!#ff72be')
        o.scale.set(.012,.092,.012)
      }else{
        o.material=mat('!#ffda39');o.scale.set(.023,.059,.021)
      }
      o.layers.set(focus+1);o.position.copy(origin)
      o.userData.v=V(range(-2,2),range(1,3),range(0,1.4))
    }
   }
 }
}
