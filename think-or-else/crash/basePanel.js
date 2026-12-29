import {deliberate} from './deliberate.js'
import {action} from './stationActions.js'
import {picture} from './shareArt.js'
import {method} from './facilityTasks.js'
import {display} from './missions.js'

const names=['CONNECT','SCAN','RELEASE','PRINT']
const colors=['#49f6ff','#92ff86','#ffbe52','#f390ff']
const ticks=(n,lit)=>'<i class="samples">'+Array.from({length:n},(_,i)=>'<i class="'+(i<lit?'lit':'')+'"></i>').join('')+'</i>'
const fraction=r=>r.join('/')
function reference(t){
 if(t.example)return picture(t.example)
 if(t.shape==='disk')return '<i class="coverage" style="--sector:'+360/t.n+'deg;--coverage:'+360*t.lit/t.n+'deg"></i>'
 if(t.shape==='block'&&t.n===4)return '<div class="quarters">'+ticks(4,t.lit)+'</div>'
 if(t.lit!=null)return ticks(t.n,t.lit)
 if(t.reverse)return '<b>'+t.value*10+'/100 = □/10</b><span class="hundred">'+ticks(100,t.value*10)+'</span>'
 if(t.splitSum)return '<b>'+t.refs[0].join('/')+' = '+t.refs[1].join('/')+' + □/'+t.n+'</b>'
 if(t.mixedSum)return '<b>'+t.instruction.split('.')[0]+'</b>'
 if(t.marker)return '<b>0</b><i class="scale">'+ticks(t.n,0)+'<b style="left:'+100*t.marker/t.n+'%">◆</b></i><b>1</b>'
 if(t.skill==='divide')return '<b>'+t.source.replace(' = ?',t.denominator?' = 1/□':' = □ packs')+'</b>'
 if(t.skill==='mixed')return '<b>'+t.source.match(/\d+\/\d+/)[0]+' &nbsp; • &nbsp; '+t.n+' pieces per row</b>'
 const op={plus:'+',minus:'−',times:'×',equiv:'='}[t.skill]
 return t.refs.map(r=>'<span>'+ticks(r[1],r[0])+fraction(r)+'</span>').join('<b>'+op+'</b>')+(t.skill==='equiv'?'<b> = □/'+t.n+'</b>':'')
}
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function radar(n){
 const pt=(i,r)=>[100+r*Math.sin(i*2*Math.PI/n),100-r*Math.cos(i*2*Math.PI/n)].join(' ')
 return '<svg class="sweep" viewBox="-7 -7 214 214" aria-label="Choose radar coverage clockwise">'+
 series(n,i=>'<path tabindex="0" role="button" aria-label="Scan '+(i+1)+'" data-set="unit:'+i+'" d="M100 100 L'+pt(i,99)+' A99 99 0 0 1 '+pt(i+1,99)+' Z"/>')+
 '<circle r="62" cx="100" cy="100"/><circle r="33" cx="100" cy="100"/><path class="start" d="M100 4V100"/>'+
 series(n,i=>'<text x="'+pt(i+.5,80).split(' ')[0]+'" y="'+pt(i+.5,80).split(' ')[1]+'">'+(i+1)+'</text>')+'</svg>'
}
export function basePanel(parent,command){
 const el=document.createElement('section')
 el.id='instrument';el.hidden=true;parent.append(el)
 el.setAttribute('aria-label','Facility controls')
 const disarm=deliberate(el)
 el.onclick=e=>{
   const hit=e.target.closest('[data-set]')
   if(hit)command(hit.dataset.set)
 }
 el.addEventListener('keydown',e=>{
   if(e.target.matches('path')&&['Enter',' '].includes(e.key)){
     e.preventDefault();command(e.target.dataset.set)
   }
 })
 function show(t,s){
   disarm()
   el.hidden=false
   el.style.setProperty('--hue',colors[t.site])
   el.dataset.site=t.site
   const type=method(t),mixed=t.rows>1
   let model='',head=t.choices&&!t.example||type==='compare'?'':reference(t)
   const key=(tag,i,caption)=>'<button data-set="'+tag+':'+i+'">'+caption+'</button>'
   if(t.choices){
     model='<div class="plans">'+t.choices.map((c,i)=>key('choice',i,'ABC'[i]+picture(c,t.skill==='compare'||t.skill==='equiv'))).join('')+'</div>'
   }else if(type==='compare'){
     const signal=([a,d])=>t.site===1
       ?'<i class="coverage" style="--sector:'+360/d+'deg;--coverage:'+360*a/d+'deg"></i>':ticks(d,a)
     model='<div class="signals">'+t.refs.map((r,i)=>key('signal',i,signal(r)+'<strong>'+fraction(r)+'</strong>')).join('')+'</div>'
   }else if(type==='bundles'){
     model='<div class="bundles"><b>Tens</b>'+series(11,i=>key('bundle',i,'10'))+'<b>Ones</b>'+series(9,i=>key('bundle',11+i,'1'))+'</div>'
   }else{
     if(mixed)model='<div class="wholes"><b>Rows</b>'+series(6,i=>key('whole',i,i))+'</div>'
     model+=type==='sweep'?radar(t.n):
       '<div class="nodes '+type+'" style="--cols:'+(t.n>12?t.n/2:t.n)+'">'+series(t.n,i=>key('unit',i,i+1))+'</div>'
   }
   el.innerHTML='<header><b>0'+(t.number||t.site+1)+' &nbsp; / &nbsp; '+t.label+'</b><output></output></header>'+
     (head?'<div class="sample">'+head+'</div>':'')+
     '<div class="actuator">'+model+'</div><footer><button data-set="reset">Reset</button><button data-set="submit">'+(t.choices||type==='compare'?'CONFIRM':action(t,type)?.verb||names[t.site])+'</button></footer>'
   // Let a finger slide around narrow sectors to fine-tune the selection.
   const dial=el.querySelector('.sweep')
   if(dial)dial.onpointerdown=dial.onpointermove=e=>{
     if(!(e.buttons&1)||!e.isPrimary)return
     if(e.type==='pointerdown'){
       if(!e.target.dataset.set)return
       dial.setPointerCapture(e.pointerId)
       command(e.target.dataset.set)
       return
     }
     if(!dial.hasPointerCapture(e.pointerId))return
     const r=dial.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
     if(Math.hypot(x,y)<r.height*.12)return
     const turn=Math.atan2(x,-y)/(Math.PI*2)
     const sector=Math.floor(((turn+1)%1)*t.n)
     if(sector+1!==s.bits.size)command('unit:'+sector)
   }
   paint(t,s)
 }
 function paint(t,s){
   const out=el.querySelector('output')
   const name=t.skill==='compare'?'□':t.denominator?'1/□':t.integer?'□':t.rows>1?'□ + □/'+t.n:'□/'+t.n
   out.textContent=s.changed?(!t.choices&&t.skill==='compare'?fraction(t.refs[s.pick]):display(t,s.v)):name
   el.querySelector('[data-set=submit]').disabled=!s.changed||s.lastTry===s.v
   el.querySelectorAll('[data-set*=":"]').forEach(o=>{
     const [key,i]=o.dataset.set.split(':')
     const on=key==='whole'?s.wholes===+i:key==='signal'||key==='choice'?s.pick===+i:s.bits.has(+i)
     o.setAttribute('aria-pressed',String(on))
   })
 }
 return {show,paint,close(){disarm();el.hidden=true;el.replaceChildren()}}
}
