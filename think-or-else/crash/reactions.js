// Keep the breakaway rig in a separate display. No reaction advances a
// question, edits an answer or owns a score event.
export function reactions({display,figure,hud,tone,effect}){
 const host=document.createElement('div'),veil=document.createElement('button')
 host.id='reaction';host.hidden=true
 host.innerHTML='<div></div><b></b>'
 veil.type='button';veil.id='skipGag';veil.hidden=true
 veil.setAttribute('aria-label','Skip reaction')
 hud.append(veil,host)
 const stage=host.firstElementChild,title=host.lastElementChild
 const guide=hud.querySelector('#guide'),comms=hud.querySelector('#comms')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let model,next=0,skip=null
 function clear(){
   skip=null;effect?.clear();veil.hidden=true
   host.hidden=true;hud.classList.remove('reacting')
 }
 let onRetry
 function stop(){onRetry=null;if(!host.hidden)display.stop();clear()}
 function position(){
   if(host.hidden||host.dataset.beat!=='side')return
   const r=guide.getBoundingClientRect(),w=innerWidth,h=innerHeight
   const top=document.body.classList.contains('touch')?56:12
   const limit=Math.min(h-6,comms.getBoundingClientRect().top||h-6)
   const above=r.top-top,below=limit-r.bottom
   const size=Math.min(h*.32,w*.226,Math.max(above,below)-6)
   const x=.18*w,y=(above>below?r.top-size/2-4:r.bottom+size/2+4)
   host.style.transform='translate(-50%,-50%) translate('+(x-w/2)+'px,'+(y-h/2)+'px) scale('+Math.max(0,size/host.offsetHeight)+')'
 }
 const observer=new ResizeObserver(position)
 for(const o of [guide,comms,hud])observer.observe(o)
 function place(){
   skip=null;effect?.clear();veil.hidden=true;host.dataset.beat='side'
   position()
   const notify=onRetry;onRetry=null;notify?.()
 }
 // The synthetic click following the answer touch can land on the new veil.
 // Only a fresh press or an accessible keyboard activation may dismiss it.
 veil.onpointerdown=e=>{e.preventDefault();skip?.()}
 veil.onclick=e=>{if(!e.detail)skip?.()}
 addEventListener('keydown',e=>{
   if(!skip||e.repeat||!['Escape','Enter',' '].includes(e.key))return
   e.preventDefault();e.stopImmediatePropagation();skip()
 },true)
 function play(index,good,lost,repeat=false,resting=false){
   model??=figure()
   effect?.clear()
   host.hidden=false;host.style.transform='';host.style.opacity='1'
   host.dataset.part=model.parts[index]
   host.dataset.result=good?'recovery':'pop'
   host.dataset.beat=good?'regrow':'windup'
   title.textContent=good?['ARMED AGAIN!', 'SIGNAL BACK!', 'BOOT UP!'][index]:['I WAS USING THAT!', 'THERE GOES WI-FI!', 'MY GOOD BOOT!'][index]
   hud.classList.add('reacting')
   const still=reduced.matches,fast=repeat?1.4:1
   let age=0,splashed=false,popped=false
   veil.hidden=still||resting
   skip=still||resting?null:()=>{if(good)stop();else{age=3;splashed=popped=true;place()}}
   if(good){tone(566,.14,.046);tone(875,.17,.047,.23);tone(1250,.24,.05,.4)}
   if(resting)place()
   display.show(stage,model.root,3.52,1.47,dt=>{
     age+=dt*(good?1:fast)
     if(good){
       if(age>(still?.64:1.43)){clear();return false}
       host.style.opacity=still?'1':String(Math.min(1,(1.43-age)*3))
       model.pose(index,true,still?.82:age,lost)
       return
     }
     if(resting||still||age>2.15){
       model.pose(index,false,1.62,lost);place();return 'hold'
     }
     const t=age-.39
     model.pose(index,false,t,lost)
     if(!popped&&t>=0){
       popped=true;host.dataset.beat='detach'
       tone(746,.085,.06);tone(232,.19,.056,.074)
     }
     // The first isolated part is visible for several frames before impact.
     if(!splashed&&t>=.39){
       splashed=true;host.dataset.beat='splash';effect?.play(index,fast)
     }
     if(age>=1.51&&host.dataset.beat==='splash')host.dataset.beat='drip'
   })
 }
 return {stop,get busy(){return !!skip},
   restore(state){if(host.hidden&&state?.gag!=null)play(state.gag,false,state.lost,false,true)},
   miss(state,ready){
     onRetry=ready
     const lost=state.lost??=[]
     const index=state.gag=next++%3
     // Two detachable props at most. The first stays gone until correction.
     if(lost.length===2)lost.pop()
     if(lost[0]===index)state.gag=next++%3
     lost.push(state.gag)
     play(state.gag,false,lost,state.attempts>1)
   },
   correct(state){onRetry=null;if(state.gag!=null)play(state.gag,true,state.lost)}
 }
}
