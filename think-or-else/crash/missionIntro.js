// A narration-driven player. Waiting for the actual clip keeps touch devices,
// reduced motion, mute and replay on the same frame without duration estimates.
export function missionIntro({say,clear}){
 const panel=document.createElement('dialog')
 panel.id='briefing'
 panel.setAttribute('aria-labelledby','briefTitle')
 panel.innerHTML=`<header><small></small><button id="again">↻ Replay</button><button id="skipBrief">Skip →</button></header>
 <h2 id="briefTitle"></h2><div class="scene"><img alt=""><div class="screen"><b></b><div class="drawing"></div></div></div>
 <p aria-live="polite"></p><footer><button id="prevBrief">← Back</button><div class="dots"></div><button class="primary" id="nextBrief">Next →</button></footer>`
 document.body.append(panel)
 const el=s=>panel.querySelector(s)
 let list,index,done
 function close(){
   if(!panel.open)return
   clear();panel.close();const cb=done;done=null;cb()
 }
 function render(){
   const shot=list[index],drawing=el('.drawing')
   el('p').textContent=shot.line
   el('.screen b').textContent=shot.math
   el('.screen').classList.toggle('empty',!shot.bars.length)
   drawing.replaceChildren()
   for(const [v,n,marker] of shot.bars){
     const strip=document.createElement('div')
     strip.className='cells'
     strip.style.setProperty('--n',n)
     strip.setAttribute('role','img')
     strip.setAttribute('aria-label',marker!=null?marker+' jumps of '+n:v+' of '+n+' lit')
     for(let j=0;j<n;j++){
       const part=document.createElement('i')
       part.style.animationDelay=j*105+'ms'
       if(j<v)part.className='blue'
       strip.append(part)
     }
     if(marker!=null){
       strip.classList.add('ruler')
       const pointer=document.createElement('span')
       pointer.textContent='◆'
       pointer.style.setProperty('--jump',100*marker/n+'%')
       strip.append(pointer)
     }
     drawing.append(strip)
   }
   for(const [j,dot] of [...el('.dots').children].entries())dot.classList.toggle('on',j<=index)
 }
 function show(i,manual=false){
   if(i===list.length)return close()
   index=i
   el('#prevBrief').disabled=i===0
   el('#nextBrief').textContent=i===list.length-1?'Done ✓':'Next →'
   el('footer').hidden=list.length===1
   render()
   say([list[index].line],list.length===1?close:null,manual)
 }
 el('#again').onclick=()=>show(index,true)
 el('#prevBrief').onclick=()=>show(index-1)
 el('#nextBrief').onclick=()=>show(index+1)
 el('#skipBrief').onclick=close
 panel.oncancel=e=>{e.preventDefault();close()}
 return {get open(){return panel.open},caption(line){
   if(panel.open&&line===list[index]?.line)render()
 },start({slides,title,face,mode},end){
   done=end;list=slides;index=-1
   el('img').src=face;el('small').textContent=mode
   el('h2').textContent=title
   el('.dots').replaceChildren(...slides.map(()=>document.createElement('i')))
   panel.showModal();show(0)
 }}
}
