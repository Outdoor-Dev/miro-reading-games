// Android can report the old layout during fullscreenchange, then send only
// a visual viewport or screen orientation event. Coalesce those signals and
// settle again after browser chrome has moved. Do not rewrite the player state.
export function watchSurface({mobile,orient,world,restore}){
 let frame,mid,late,full=false,wasPortrait=false
 const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
 function update(){
   if(!mobile())return
   const landscape=innerWidth>innerHeight
   if(!landscape)wasPortrait=true
   if(active())full=true
   if(landscape&&wasPortrait&&full&&!active()){
     full=false;restore()
   }
   orient()
   world()?.resize()
 }
 function settle(){
   cancelAnimationFrame(frame);clearTimeout(mid);clearTimeout(late)
   frame=requestAnimationFrame(update)
   mid=setTimeout(update,170)
   late=setTimeout(update,680)
 }
 for(const event of ['resize','pageshow','orientationchange'])window.addEventListener(event,settle)
 screen.orientation?.addEventListener?.('change',settle)
 window.visualViewport?.addEventListener('resize',settle)
 for(const event of ['fullscreenchange','webkitfullscreenchange','visibilitychange'])document.addEventListener(event,settle)
 return {
   pressed(){full=false;wasPortrait=false},
   settle
 }
}
