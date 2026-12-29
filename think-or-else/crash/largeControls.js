import {deliberate} from './deliberate.js'
import {energy} from './energy.js'
import {switchStrip,actionText,submitLabel} from './missions.js'
import {reading,stepText} from './stationLesson.js'
// Enlarged hit targets send the exact same commands as a mesh hit.
// Closing and confirming are distinct. Both views use the same grading path.
export function largeControls({command,task,state}){
 const el=document.createElement('dialog')
 el.id='magnifier'
 el.setAttribute('aria-labelledby','magQuestion')
 el.innerHTML='<header><output></output><button id="magSubmit"></button><button id="magClose">Back ×</button></header><h3 id="magQuestion"></h3><p></p><section></section>'
 document.body.append(el)
 const submit=el.querySelector('#magSubmit')
 submit.onclick=()=>{el.close();command('submit')}
 const panel=el.querySelector('section')
 const disarm=deliberate(el)
 function render(){
   disarm()
   const t=task(),s=state(),n=t.n
   const y=panel.scrollTop
   panel.replaceChildren()
   submit.hidden=t.kind==='install'
   submit.textContent=submitLabel(t)
   submit.disabled=!s.changed
   el.querySelector('h3').textContent=t.instruction
   el.querySelector('p').textContent=t.kind==='tank'?'Tap a level to fill the tank. Press LOCK.':actionText(t)
   el.querySelector('output').textContent=reading(t,s)||((n-t.lit-s.fitted.size)+' spares left')
   function row(cols){
     const line=document.createElement('div')
     line.style.setProperty('--cols',cols)
     panel.append(line)
     return line
   }
   function add(line,cmd,caption,on,disabled=false){
     const b=document.createElement('button')
     if(cmd.startsWith('row'))b.setAttribute('aria-label','Toggle row '+(1+Number(cmd.slice(3))))
     if(cmd.startsWith('bit'))b.setAttribute('aria-label','Switch '+(1+Number(cmd.slice(3))))
     b.textContent=caption;b.dataset.hit=cmd;b.disabled=disabled
     if(on!=null)b.setAttribute('aria-pressed',on)
     b.onclick=()=>{
       command(cmd)
       if(t!==task()||t.kind==='install'&&s.fitted.size===n-t.lit){el.close();return}
       render()
     }
     line.append(b)
   }
   const m=energy(t,s)
   if(m){
     submit.textContent=m.submit
     const step=stepText(t,s)
     el.querySelector('h3').textContent=step.question
     el.querySelector('p').textContent=step.action
     const summary=document.createElement('strong')
     summary.textContent=m.equation||''
     panel.append(summary)
     // Keep the physical reference visible when big controls cover the machine.
     const strips=m.count?[[t.lit,n]]:m.kind==='line'?[[0,n]]:m.kind==='times'?[m.rows[0]]:m.rows
     strips.forEach(([lit,d],i)=>{
       const track=document.createElement('figure')
       track.className='miniRail'
       if(m.split===i)track.classList.add('current')
       const name=m.kind==='line'?'0 → 1':m.count?'Cells':(m.kind==='compare'?(i?'B  ':'A  '):'')+lit+'/'+d
       track.setAttribute('aria-label',name)
       for(let j=0;j<d;j++){
         const cell=document.createElement('i')
         if(j<lit)cell.classList.add('on')
         if(m.kind==='line'&&j+1===t.marker)cell.classList.add('diamond')
         track.append(cell)
       }
       panel.append(track)
     })
     if(m.split>=0){
       const line=row(m.factors.length)
       for(const k of m.factors)add(line,'factor'+k,'×'+k)
     }else if(m.circuit){
       const line=row(Math.min(8,n))
       for(let i=0;i<n;i++)add(line,'switch'+i,'ϟ '+(i+1),s.bits.has(i))
     }else if(m.kind==='compare'){
       const line=row(2)
       m.rows.forEach((r,i)=>add(line,'pick'+i,(i?'B   ':'A   ')+r.join('/'),s.pick===i))
     }else if(m.count||m.kind==='times'){
       const size=m.count?n:m.rows[1][1],line=row(Math.min(size,7))
       for(let i=0;i<size;i++)add(line,'mark'+i,m.count?i<t.lit?'Lit':'Dark':String(i+1),s.bits.has(i))
     }else{
       const line=row(Math.min(8,n))
       for(let i=1;i<=n;i++)add(line,'level'+i,i+'/'+n,s.changed&&s.v>=i)
     }
     add(row(1),'clear','Reset')
   }else if(t.kind==='install'){
     const line=row(Math.min(4,n))
     for(let i=0;i<n;i++){
       const ok=i<t.lit||s.fitted.has(i)
       add(line,'cell'+i,ok?'✓ Lit':s.removed.has(i)?'+ Fit':'ϟ Pull',ok,ok)
     }
   }else if(t.kind==='bank'||t.kind==='relay'||switchStrip(t)){
     for(let r=0;r<t.rows;r++){
       const line=row(n+(t.rows>1?1:0))
       if(t.rows>1)add(line,'row'+r,'▶')
       for(let i=0;i<n;i++){
         const j=r*n+i
         add(line,'bit'+j,s.bits.has(j)?'✓':String(i+1),s.bits.has(j))
       }
     }
   }else if(t.kind==='tank'||t.kind==='split'){
     const split=t.kind==='split'
     const line=row(Math.min(split?6:n,6))
     for(let i=1;i<=(split?6:n);i++)add(line,(split?'cut':'band')+i,split?String(i):i+'/'+n,s.changed&&s.v===i)
     if(!split)add(line,'empty','Empty',s.changed&&!s.v)
   }else{
     const line=row(5)
     for(const d of '1234567890')add(line,'num'+d,d)
     add(line,'clear','DEL')
   }
   panel.scrollTop=y
 }
 el.querySelector('#magClose').onclick=()=>el.close()
 return {get open(){return el.open},show(){render();el.showModal()}}
}
