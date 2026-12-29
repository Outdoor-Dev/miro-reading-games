// Shared analog axes and independent pointer streams. No scene or task IDs.
export function touchControls({surface,stick,action,canMove,look,interact}){
 let left=null,right=null
 const axis={x:0,y:0}
 const knob=stick.firstElementChild
 function center(){
   axis.x=axis.y=0;left=null
   knob.style.transform=''
   stick.classList.remove('held')
 }
 function steer(e){
   const box=stick.getBoundingClientRect(),r=box.width*.35
   const x=e.clientX-box.left-box.width/2,y=e.clientY-box.top-box.height/2
   const mag=Math.hypot(x,y),m=Math.min(mag,r)/(mag||1)
   knob.style.transform='translate('+x*m+'px,'+y*m+'px)'
   // Allow a resting thumb a little play. Normalize diagonals above full travel.
   const strength=Math.max(0,Math.min(1,(mag/r-.13)/.87))/(mag||1)
   axis.x=x*strength;axis.y=-y*strength
 }
 stick.onpointerdown=e=>{
   if(left!==null||!canMove())return
   e.preventDefault();left=e.pointerId;stick.setPointerCapture(left)
   stick.classList.add('held');steer(e)
 }
 stick.onpointermove=e=>{if(e.pointerId===left)steer(e)}
 stick.onpointerup=stick.onlostpointercapture=stick.onpointercancel=e=>{if(left===e.pointerId)center()}
 surface.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='touch'||!canMove()||right)return
   surface.setPointerCapture(e.pointerId)
   right={id:e.pointerId,x:e.clientX,y:e.clientY,dragging:false}
 })
 surface.addEventListener('pointermove',e=>{
   if(right?.id!==e.pointerId||!canMove())return
   const x=e.clientX-right.x,y=e.clientY-right.y
   if(!right.dragging&&Math.hypot(x,y)<9)return
   right.dragging=true;right.x=e.clientX;right.y=e.clientY
   const scale=3.6/Math.max(560,innerWidth)
   look(x*scale,y*scale)
 })
 function end(e){
   if(right?.id!==e.pointerId)return
   const tap=e.type==='pointerup'&&!right.dragging
   right=null
   if(tap&&canMove()&&action.dataset.ready==='yes')interact(e.clientX,e.clientY)
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,end)
 function reset(){center();right=null;finger=null}
 addEventListener('blur',reset);addEventListener('resize',reset)
 document.addEventListener('visibilitychange',reset)
 function prompt(text){
   action.textContent=text||'Use'
   action.disabled=!text
   action.dataset.ready=text?'yes':'no'
 }
 // A Use press must never select a different action if the prompt changes
 // underneath the finger (e.g. walking away or completing a pickup).
 let pressed,finger=null,lastTap=-Infinity
 function activate(label){
   if(!canMove()||label!==action.textContent)return
   if(action.dataset.ready==='yes')interact()
 }
 // A second finger may never generate a compatibility click while walking.
 action.onpointerdown=e=>{
   if(e.pointerType!=='touch'){pressed=action.textContent;return}
   e.preventDefault()
   if(!finger)finger={id:e.pointerId,label:action.textContent}
 }
 action.onpointercancel=e=>{if(finger?.id===e.pointerId)finger=null}
 action.onpointerup=e=>{
   if(e.pointerType!=='touch')return
   lastTap=performance.now()
   if(e.pointerId!==finger?.id)return
   const {label}=finger
   finger=null
   if(action.contains(document.elementFromPoint(e.clientX,e.clientY)))activate(label)
 }
 action.onclick=e=>{
   if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||e.detail&&performance.now()-lastTap<500)return
   activate(e.detail?pressed:action.textContent)
 }
 prompt('')
 return {axis,reset,prompt}
}

export async function fullscreen(landscape){
 const el=document.documentElement
 if(document.fullscreenElement||document.webkitFullscreenElement){
   screen.orientation?.unlock?.()
   return (document.exitFullscreen||document.webkitExitFullscreen).call(document)
 }
 await (el.requestFullscreen||el.webkitRequestFullscreen).call(el)
 if(landscape)try{await screen.orientation?.lock?.('landscape')}catch{/* Browser retains automatic rotation. */}
}
