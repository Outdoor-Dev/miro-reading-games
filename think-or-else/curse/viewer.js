import * as T from '../crash/assets/three.js'
import {crewFigure} from './figures.js'

// Only one small transparent WebGL surface is needed for character close-ups.
export function stage(){
 let renderer,last,frame
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-2,2,2,-2,.1,30)
 cam.position.set(0,2.44,9)
 function stop(){cancelAnimationFrame(frame);scene.clear();renderer?.domElement.remove()}
 return {stop,show(host,root,height,center,animate){
   stop()
   renderer??=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
   host.append(renderer.domElement);scene.add(root)
   cam.lookAt(0,center,0)
   const canvas=renderer.domElement
   last=performance.now()
   let w=0,h=0
   function draw(now){
     if(w!==host.clientWidth||h!==host.clientHeight){
       w=host.clientWidth;h=host.clientHeight
       const size=Math.max(height,height*.84*h/Math.max(w,1))*.5
       cam.top=size;cam.bottom=-size;cam.right=size*w/Math.max(h,1);cam.left=-cam.right
       cam.updateProjectionMatrix()
       renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,940/Math.max(w,h,1)))
       renderer.setSize(Math.max(1,w),Math.max(1,h),false)
     }
     const ongoing=animate(Math.min(.08,(now-last)*.001))
     last=now
     if(ongoing===false){stop();return}
     renderer.render(scene,cam);if(ongoing==='hold')return;frame=requestAnimationFrame(draw)
   }
   canvas.setAttribute('aria-hidden','true');draw(last)
 }}
}
export function characterViewer(display,onClose){
 const box=document.createElement('dialog')
 box.id='viewer';box.setAttribute('aria-labelledby','viewerTitle')
 box.innerHTML=`<div class="hangar"></div>
 <div class="viewTitle" id="viewerTitle">Character viewer</div>
 <button id="viewBack" autofocus>Back to game <b>×</b></button>
 <div class="deck"></div><div class="turn" tabindex="0" role="group" aria-label="Drag or use arrow keys to turn your character"></div>
 <div class="agentTag"><small></small><h2></h2><p></p></div>
 <section class="locker"><h3>Gear</h3><div></div></section>
 <div class="spinBar"><button id="spin"></button><button id="dance">Dance</button><span>Drag to turn</span></div>`
 document.body.append(box)
 const get=s=>box.querySelector(s),turn=get('.turn'),spin=get('#spin')
 const cast=[],reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let model,angle,auto,drag,time,items,change
 function rotate(on){
   auto=on;spin.textContent=auto?'Ⅱ  Pause spin':'↻  Auto spin'
   spin.setAttribute('aria-pressed',String(auto))
 }
 let dance=0
 get('#dance').onclick=()=>{dance=2.9;angle=0;rotate(false)}
 spin.onclick=()=>rotate(!auto)
 turn.onpointerdown=e=>{
   if(drag||e.button)return
   turn.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,x:e.clientX};rotate(false)
 }
 turn.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return
   angle+=(e.clientX-drag.x)*6.28/turn.clientWidth;drag.x=e.clientX
 }
 turn.onpointercancel=turn.onlostpointercapture=turn.onpointerup=e=>{if(drag?.id===e.pointerId)drag=null}
 box.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();rotate(false);angle+=(e.key==='ArrowLeft'?-1:1)*.23
   }
 }
 function sync(){
   for(const [key,part] of Object.entries(model.gear))part.visible=items.some(item=>item.key===key&&item.owned&&item.on)
   for(const item of items){
     const btn=get('[data-gear="'+item.key+'"]')
     btn.disabled=!item.owned;btn.setAttribute('aria-pressed',String(item.owned&&item.on))
     btn.querySelector('small').textContent=item.owned?(item.on?'✓ Equipped':'Equip'):'✦ '+(item.required-items.filter(i=>i.owned).length)+' more'
   }
 }
 function close(){
   if(!box.open)return
   display.stop();drag=null;box.close();onClose()
 }
 get('#viewBack').onclick=close
 box.oncancel=e=>{e.preventDefault();close()}
 return {get isOpen(){return box.open},close,celebrate(index,kit,host){
   const hero=cast[index]??=crewFigure(index)
   for(const [k,o] of Object.entries(hero.gear))o.visible=kit.some(g=>g.on&&g.key===k)
   let t=0
   hero.root.rotation.y=0
   display.show(host,hero.root,4.52,1.71,dt=>{
     t+=dt
     hero.animate(reduce.matches?.5:t,reduce.matches?0:2.9-t%2.9,reduce.matches)
     if(reduce.matches)return 'hold'
   })
 },open({index,name,player,gear,toggle}){
   items=gear;change=toggle
   get('.locker h3').textContent='Gear • '+items.filter(i=>i.owned).length+' / 6 ✦'
   model=cast[index]??=crewFigure(index)
   get('.agentTag small').textContent='CREW  /  0'+(index+1)
   get('.agentTag h2').textContent=name;get('.agentTag p').textContent=player
   get('.locker div').replaceChildren()
   for(const item of items){
     const btn=document.createElement('button')
     btn.dataset.gear=item.key
     btn.innerHTML='<i></i><span><b></b><small></small></span>'
     btn.querySelector('b').textContent=item.title
     btn.onclick=()=>{items=change(item.key);sync()}
     get('.locker div').append(btn)
   }
   sync();dance=0;angle=-.24;time=0;rotate(!reduce.matches)
   box.showModal()
   display.show(turn,model.root,4.08,1.68,dt=>{
     time+=dt
     if(auto)angle+=dt*.51
     model.root.rotation.y=angle;dance=Math.max(0,dance-dt);model.animate(reduce.matches?.5:time,dance,reduce.matches)
   })
 }}
}
