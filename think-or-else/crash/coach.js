import {renamedProblem} from './instructions.js'
import {energy} from './energy.js'
import {scaffold} from './scaffolds.js'

// Native modal focus keeps pointer and keyboard practice away from machine controls.
export function coach({say,repeat=say,feedback,leave,used,review}){
 const dialog=document.createElement('dialog')
 dialog.id='coach'
 dialog.setAttribute('aria-labelledby','problem')
 dialog.innerHTML=`<header><img alt=""><b></b><button id="review">Briefing</button><button id="readHint" aria-label="Repeat this hint"><svg><use href="#volume"/></svg></button><button id="coachClose">Back to game ×</button></header>
 <h2 id="problem"></h2><nav><button>1 • Think</button><button>2 • Explore</button><button>3 • Try it</button></nav>
 <p id="concept"></p><p id="formula"></p><section><div id="bars"></div><footer><button id="partition"></button><output></output></footer></section>
 <form><label for="guess"></label><div><input id="guess" aria-label="Your count" type="text" inputmode="numeric" maxlength="3" autocomplete="off" required><button class="primary">Check</button></div></form>
 <p role="status"></p><button class="primary" id="nextHint"></button>`
 document.body.append(dialog)
 const get=s=>dialog.querySelector(s),tabs=[...dialog.querySelectorAll('nav button')]
 const form=get('form'),field=get('input'),note=get('[role=status]'),bars=get('#bars'),toggle=get('#partition')
 const formula=get('#formula')
 const more=get('#nextHint'),count=get('output')
 let plan,mem,level,expanded,current,bridging
 function speak(...lines){current=lines;say(...lines)}
 function caption(line){
   if(!dialog.open||!current?.includes(line))return
   if(bridging){
     get('#concept').textContent=plan.controls.includes(line)?line:plan.bridge.join(' ')
   }

 }
 function paint(){
   bars.replaceChildren()
   let marked=0
   const {scale,packed,groups,cracks,marker}=plan
   const check=level===2?plan.steps[mem.part]:null
   const data=check?.view??(expanded&&packed?packed:plan.bars)
   const recount=()=>count.textContent=marked+' marked'
   recount()
   toggle.hidden=level===2||!packed&&!data.some(([,d])=>scale>d)
   toggle.textContent=packed?expanded?'Start again':'Pack rows':expanded?'Big pieces':'Cut smaller'
   bars.classList.toggle('many',data.length>5)
   for(const [idx,[v,d]] of data.entries()){
     const row=document.createElement('div')
     row.className='strip'
     const n=expanded&&scale?scale:d,blue=v*n/d
     const unit=groups&&(!scale||expanded)&&blue%groups===0?blue/groups:1
     // Preserve the original section boundaries in large products.
     // In grouped models each button represents one equal share.
     const dense=n>28&&!groups
     if(dense){
       row.classList.add('dense')
       row.style.setProperty('--sub',n/d)
     }
     row.style.setProperty('--parts',dense?d:n)
     row.dataset.row=idx+1
     if(check?.highlight===idx)row.classList.add('keyRow')
     if(plan.threshold)row.style.setProperty('--cutoff',100*plan.threshold/n+'%')
     if(plan.threshold)row.classList.add('threshold')
     if(plan.mixedSum&&check&&mem.part===0&&v<d)row.classList.add('saved')
     if((plan.match||plan.showSplit)&&expanded)row.style.setProperty('--oldUnit',100/d+'%')
     if((plan.match||plan.showSplit)&&expanded)row.classList.add('renamed')
     if(marker){
       row.classList.add('line')
       const diamond=document.createElement('em')
       diamond.textContent='◆';diamond.style.left=100*marker/n+'%'
       row.append(diamond)
     }
     for(let i=0;i<n;){
       const on=i<blue,width=on?unit:1
       const piece=document.createElement('button')
       piece.style.gridColumn='span '+width
       if(dense){
         piece.style.gridColumn=Math.floor(i/(n/d))+1
         piece.style.gridRow=(i%(n/d))+1
       }
       piece.classList.toggle('lit',on)
       piece.classList.toggle('bundle',!!groups&&on)
       piece.style.setProperty('--step',100/width+'%')
       if((plan.match||plan.showSplit)&&expanded&&i%(n/d)===0)piece.classList.add('boundary')
       piece.setAttribute('aria-pressed','false')
       piece.setAttribute('aria-label','Row '+(idx+1)+', '+(on?'blue':cracks?'cracked':'dark')+' '+(width>1?'group of '+width:'piece '+(i+1)))
       if(!on&&cracks)piece.textContent='ϟ'
       if(groups&&!on)piece.disabled=true
       piece.onclick=()=>{
         const add=piece.getAttribute('aria-pressed')==='false'
         piece.setAttribute('aria-pressed',String(add))
         marked+=add?width:-width;recount();feedback(add?640:410)
       }
       row.append(piece);i+=width
     }
     bars.append(row)
   }
 }
 toggle.onclick=()=>{expanded=!expanded;paint();feedback(530)}
 function checkStep(){
   const i=mem.part
   note.textContent='';field.value=''
   formula.textContent=''
   const check=plan.steps[i]
   if(check){
     expanded=check.expand??true
     paint()
     formula.textContent=check.work
   }
   form.hidden=i===plan.steps.length
   more.hidden=!form.hidden
   if(form.hidden){
     more.textContent='Try the machine →'
     get('section').hidden=true
     formula.textContent=plan.result
     note.textContent='You did it! Now try it on the machine.'
     speak(note.textContent);get('#concept').textContent=plan.controls.join(' ');more.focus()
   }else{
     const text=plan.steps[i].prompt
     get('label').textContent='Step '+(i+1)+' of '+plan.steps.length+' • '+text
     speak(text);if(!matchMedia('(pointer:coarse)').matches)field.focus()
   }
 }
 form.onsubmit=e=>{
   e.preventDefault()
   if(!/^\d+$/.test(field.value.trim())||Number(field.value)!==plan.steps[mem.part].count){
     const step=plan.steps[mem.part]
     note.textContent=step.tip||plan.move
     // Never restart the practice prompt on an incorrect guess. Keep it
     // available alongside the tip for an explicit replay.
     current=[...new Set([note.textContent,step.prompt])]
     const tips=mem.tips??=new Set()
     if(!tips.has(note.textContent)&&note.textContent!==step.prompt){
       tips.add(note.textContent);say(note.textContent)
     }
     field.select();return
   }
   feedback(920);mem.part++;checkStep()
 }
 function show(i){
   bridging=false;mem.level=level=i
   if(!mem.visited.has(i)){mem.visited.add(i);used()}
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
   note.textContent='';formula.textContent=''
   form.hidden=true;more.hidden=false;get('section').hidden=!i
   get('#concept').textContent=i===0?plan.idea:i===1?plan.move:''
   if(!i)formula.textContent=plan.math
   if(i===1){
     expanded=!!plan.showSplit||!!plan.groups&&plan.groups!==1
     formula.textContent=plan.explore
     paint()
   }
   if(i===2&&plan.bridge&&!mem.part){
     bridging=true;expanded=true;paint()
     formula.textContent=plan.steps.at(-1).work
     get('#concept').textContent=plan.bridge.join(' ')
     more.textContent='Practice these steps →'
     speak(...plan.bridge)
   }else if(i===2)checkStep()
   else{
     more.textContent=i?'Try it step by step →':'Show me →'
     speak(get('#concept').textContent)
   }
 }
 tabs.forEach((b,i)=>b.onclick=()=>show(i))
 more.onclick=()=>{
   if(!bridging)return level===2?close():show(level+1)
   bridging=false;get('#concept').textContent='';checkStep()
 }
 get('#coachClose').onclick=close
 get('#readHint').onclick=()=>repeat(...current)
 get('#review').onclick=()=>review(()=>say(...current))
 function close(){dialog.close();leave()}
 dialog.oncancel=e=>{e.preventDefault();close()}
 dialog.onkeydown=e=>{
   if(e.key.toLowerCase()==='h'&&!e.repeat&&level<2){e.preventDefault();show(level+1)}
 }
 return {caption,get open(){return dialog.open},start(t,state,img,canReview,guide=false){
   get('#review').hidden=!canReview
   plan=scaffold(t)
   const machine=t.base?null:energy(t,state)
   plan.action=machine?.action||plan.action
   plan.controls=t.base?t.controls:machine?.split>=0?[machine.action,machine.finish]:[plan.action]
   if(plan.bridge&&machine?.math)plan.bridge.splice(-1,0,renamedProblem(t,machine))
   const whole=t.rows>1,steps=plan.steps
   const top=steps.at(-1).count
   const rest=plan.mixedSum?steps.at(-2).count:top
   const rows=plan.mixedSum?top:steps.at(-2).count
   plan.result=t.choices?'Use the clues to choose a model.':whole?rows+' whole '+(rows===1?'row':'rows')+' + '+rest+'/'+t.n:
     t.denominator?'1/'+top:t.integer?String(top):top+'/'+t.n
   mem=state.coaching??={part:0,level:0,visited:new Set()}
   get('img').src=img;get('b').textContent=(guide?'Squirrel • ':'')+t.label
   get('h2').textContent=t.instruction
   dialog.showModal();show(mem.level)
 }}
}
