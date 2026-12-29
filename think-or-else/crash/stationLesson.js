import {reasoning,arithmetic,renamedProblem,multiplier,say} from './instructions.js'
import {energy} from './energy.js'
// Keep equipment vocabulary and entry units together for the guide, audio and QA.
import {actionText,switchStrip,display} from './missions.js'
export function stationLesson(t,s){
 const m=energy(t,s);if(m)return {...m,demo:0}
 const {n,rows,kind,marker,label,skill,refs}=t
 const bank=rows>1
 const units=kind==='install'?'Each orange crack marks a broken cell.':
   kind==='replace'?'Each button under the panel orders one spare.':
   bank?'A full row makes one whole. Each switch is one equal part.':
   kind==='split'?'The tank is one whole. The buttons split it into equal parts.':
   kind==='tank'?'Each band is one equal part of the tank. Fill from the bottom.':
   kind==='relay'?'All the switches make one whole. Each switch is one equal part.':
   marker?'The line from zero to one is one whole. Count the spaces.':
   t.denominator?'The top is one. Enter the number of equal parts in a whole.':
   kind==='packs'||skill==='divide'?'Each pack is a piece of one whole. Count the packs.':
   t.lit!=null&&(!refs||skill==='model'||skill==='parts'||label==='Solar boost'&&refs.length===1)?'The panel is one whole. Each cell is one equal part.':
   kind==='console'&&!refs?'Use the keypad to enter your reading.':
   'Each gold bar shows part of a whole. Use the keypad below.'
 const fixed=!t.integer&&!switchStrip(t)&&!bank
 const legend=kind==='install'?'Crack → empty socket → new cell':kind==='replace'?'1 crack = 1 spare':
   bank?'1 row = 1 whole   •   1 switch = 1/'+n:
   kind==='split'?'1 tank = 1 whole':
   kind==='tank'?'1 band = 1/'+n+' of the tank':
   kind==='relay'?'1 switch = 1/'+n+' of a row':
   marker?'1 jump = 1/'+n:
   t.denominator?'One share = 1/□':
   kind==='packs'||skill==='divide'?'Count whole packs':
   t.integer?'Count the cells':fixed?'Enter the top number   □/'+n:''
 let equation=''
 if(label==='Low voltage')equation='3/4 = 6/8   •   Choose a bar below 6/8 from 5/8, 6/8, 7/8 or 8/8.'
 else if(label==='Signal target')equation='3/4 = □/8'
 else if(label==='Power bank')equation=n===8?'1 7/8 + 2 4/8':'1 5/6 + 2 3/6'
 else if(label==='Cell bank')equation=refs.map(r=>r.join('/')).join(' + ')
 else if(label==='Reserve'||label==='Scanner draw'||label==='Beacon reserve'){
   const used=t.instruction.match(/\d+\/\d+/g).at(-1)
   equation=label==='Scanner draw'&&n===10?'9/10 stored  •  Take 1 of 3 groups':
    (label==='Beacon reserve'?'5/6':t.start+'/'+n)+' − '+used+' = □/'+n
   if(label==='Reserve'&&t.start===6)equation='3/4 = 6/8   •   6/8 − 1/8'
 }else if(t.skill&&['plus','minus','times','divide'].includes(skill))equation=t.source.split(' =')[0]
 else if(skill==='compare')equation=refs.map(r=>r.join('/')).join('   or   ')
 else if(skill==='equiv'||label==='Converter'||label==='Mirror circuit')equation=refs[0].join('/')+' = □/'+n
 else if(label==='Beam splitter'||label==='Scanner feed')equation='2/3 of '+refs[0].join('/')+' = □/'+n
 else if(label==='Headroom')equation='8/8 − (2/8 + 3/8)'
 if(kind==='console'&&fixed&&equation&&!equation.includes('□'))equation+='  →  □/'+n
 if(kind==='console'&&marker)equation='0 → ◆  =  □/'+n
 const demo=(bank||kind==='tank'||kind==='relay'||marker||kind==='replace'||t.lit!=null&&!refs&&kind!=='install')?n:0
 return {units,legend,equation,demo,action:actionText(t)}
}

export function renderGuide(el,t,s){
 const {question,action,math}=stepText(t,s)
 el.querySelector('small').textContent=''
 el.querySelector('b').textContent=math||''
 el.querySelector('strong').textContent=question
 el.querySelector('span').textContent=action
}
export function reading(t,s){
 const m=energy(t,s);if(m)return m.read
 if(t.kind==='install')return ''
 if(t.kind==='split')return s.v===1?'1 whole tank':s.v+' equal parts'
 if(s.digits===''&&['console','read','packs'].includes(t.kind)&&!switchStrip(t))
   return t.denominator?'1/□':t.integer?'□':'□/'+t.n
 if(t.rows>1){
   const counts=Array(t.rows).fill(0)
   for(const j of s.bits)counts[Math.floor(j/t.n)]++
   const full=counts.filter(c=>c===t.n).length
   return full+' whole '+(full===1?'row':'rows')+' + '+(s.v-full*t.n)+'/'+t.n
 }
 if(t.kind==='replace')return s.v+(s.v===1?' spare':' spares')
 return display(t,s.v)
}

// The written guide owns the controls. Speech follows the mathematical
// decision, including the reason for renaming a fraction.
function spokenUnits(t,s){
 const {units}=stationLesson(t,s)
 if(t.kind==='replace'||units.startsWith('Use the keypad'))return ''
 if(t.kind==='split')return 'The tank is one whole.'
 if(t.kind==='tank')return 'Each band is one equal part of the tank.'
 return units
}
// Replay follows the learner's current decision, including a second conversion.
// Replay and initial narration never depend on a guessed answer.
export function sequence(t,s={}){
 const m=energy(t,s),units=spokenUnits(t,s)
 const reason=reasoning(t,m)
 const converted=m?.math&&m.source.some(([,d])=>d!==t.n)&&m.split<0
 const problem=converted?renamedProblem(t,m):t.instruction
 const start=m?.split>=0?(m.kind==='plus'?say.addStart:say.subStart):null
 return [...new Set([problem,start,reason,units].filter(Boolean))]
}

export function stepText(t,s={}){
 const m=energy(t,s)
 const {action}=stationLesson(t,s)
 if(!m)return {question:t.instruction,action}
 if(m.split>=0){
   const [v,d]=m.source[m.split]
   return {question:s.independent?t.instruction:multiplier([v,d],t.n),action,math:v+'/'+d+' × □/□ = ?/'+t.n}
 }
 if(m.math){
   const renamed=m.source.map((r,i)=>r[1]!==t.n? r.join('/')+' = '+m.rows[i].join('/'):'').filter(Boolean)
   const question=s.independent?(renamed.length?renamedProblem(t,m):t.instruction):arithmetic(t,m)
   return {question,action,math:renamed.join('   •   ')}
 }
 if(s.independent)return {question:t.instruction,action}
 if(m.kind==='equiv')return {question:say.eqHint,action}
 if(m.kind==='times')return {question:say.mult,action}
 return {question:t.instruction,action}
}

// Share procedures across stations, never across adventure sessions.
// Keep sequences intact for replay and the coach, even during independent work.
export function procedure(t){
 if(t.concept)return t.concept
 if(t.reverse||t.mixedSum||t.splitSum)return t.reverse?'group tenths':t.mixedSum?'regroup sum':'decompose'
 const m=energy(t)
 if(m?.math)return m.kind+(m.split<0?' like':' unlike')
 if(m?.kind==='compare')return 'compare '+(m.source[0][1]===m.source[1][1]?'like':'unlike')
 if(t.skill==='divide')return t.denominator?'share':'packs'
 return m?.kind||t.skill||t.label
}
export function automatic(t,s,lastUnits){
 if(t.kind==='install')return []
 const m=energy(t,s),units=spokenUnits(t,s),lines=sequence(t,s)
 const fresh=units&&stationLesson(t,s).units!==lastUnits&&units!==say.full
 if(s.independent){
   const newControl=fresh&&units!==reasoning(t,m)
   return [...new Set([lines[0],...newControl?[units]:[]])]
 }
 return lines.filter(line=>line!==units||fresh&&!(m?.split>=0))
}
