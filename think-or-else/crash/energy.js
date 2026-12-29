import {say,control} from './instructions.js'
// One ungraded model drives the machine, large targets and replay. Only an
// explicit confirmation goes through the existing question-bank grader.
import {cue} from './transmissions.js'
export function mode(t){
 const {label,skill,refs}=t
 if(['plus','minus','times','line','compare','equiv','parts','model'].includes(skill))return skill
 if(['Solar boost','Charge mix','Emergency power'].includes(label)&&refs?.length===2)return 'plus'
 if(label==='Solar boost'&&refs?.length===1)return 'plus'
 if(label==='Beacon reserve')return 'minus'
 if(label==='Converter'||label==='Mirror circuit')return 'equiv'
 if(label==='Sun tracker')return 'line'
}
const verbs={plus:'MERGE',minus:'DRAIN',compare:'SEND',times:'SEND',equiv:'LINK',line:'SET',parts:'SET',model:'SET'}
const actions={compare:cue.choose,times:cue.take,parts:cue.count,model:cue.count}
export function energy(t,s={}){
 const kind=mode(t)
 if(!kind)return
 const {n,label}=t
 const math=kind==='plus'||kind==='minus',count=kind==='parts'||kind==='model'
 const source=label==='Beacon reserve'?[...t.refs,[1,4]]:
   label==='Solar boost'&&t.refs.length===1?[[t.lit,n],...t.refs]:t.refs||[]
 const rows=source.map(([v,d],j)=>{
   const k=s.factors?.[j]||1
   return [v*k,d*k]
 })
 const split=math?rows.findIndex(([,d])=>d!==n):-1
 const circuit=t.site===2&&(math||kind==='equiv')
 const units=circuit?say.circuit:count?'The panel is one whole. Each cell is one equal part.':
   kind==='line'?'The line from zero to one is one whole. Count the spaces.':
   kind==='compare'?cue.compare:kind==='times'?say.mult:say.full
 const legend=count?'1 panel = 1 whole':kind==='line'?'1 jump = 1/'+n:
   kind==='times'?'Lower row = blue part only':split>=0?'Split bar '+(split+1)+'  •  Target □/'+n:'1 full bar = 1 whole'
 const out=s.changed?s.v:'□'
 const operation=math?rows.map(r=>r.join('/')).join(kind==='plus'?' + ':' − '):
   kind==='equiv'?rows[0].join('/'):''
 // A tentative reading is a proposal, never a false equality.
 const link=s.changed&&!s.flow?' → ':' = '
 const equation=operation?operation+link+out+'/'+n:
   kind==='times'?rows[1].join('/')+' of '+rows[0].join('/')+link+out+'/'+n:
   kind==='compare'&&s.changed&&rows[s.pick][1]!==n?rows[s.pick].join('/')+' = '+s.v+'/'+n:''
 const base={kind,split,circuit,finish:actions[kind]}
 const finish=control(t,{...base,split:-1})
 const action=control(t,base)
 const read=t.integer?String(out):out+'/'+n
 return {kind,source,circuit,rows,split,units,legend,equation,action,read,submit:circuit?'ROUTE':verbs[kind],count,math,
   factors:[1,2,3,4,5],finish}
}
export function adjust(t,s,cmd){
 const m=energy(t,s),{kind,rows,split,count}=m
 const key=cmd.startsWith('num')?Number(cmd.slice(3)):null
 const delta=cmd==='plus'?1:cmd==='minus'?-1:0
 if(cmd==='clear'){
   Object.assign(s,{changed:false,bits:new Set(),v:0,pick:null,factors:[],digits:''})
   return 'reset'
 }
 if(split>=0){
   const k=key??Number(cmd.replace(/^factor/,''))
   if(!m.factors.includes(k))return
   s.factors??=[];s.factors[split]=k
   const after=energy(t,s)
   return after.split===split?'retry':after.split<0?'same':'next'
 }
 if(m.circuit&&cmd.startsWith('switch')){
   const i=Number(cmd.slice(6))
   if(!Number.isInteger(i)||i<0||i>=t.n)return
   if(t.n>12){
     // Large arrays are wired in sequence. Tapping a terminal connects the run.
     s.bits=new Set(Array.from({length:i+1},(_,k)=>k))
   }else if(s.bits.has(i))s.bits.delete(i);else s.bits.add(i)
   s.v=s.bits.size
 }else if(kind==='compare'){
   const j=key!==null?key-1:delta?Number(delta>0):Number(cmd.replace(/^pick/,''))
   if(j!==0&&j!==1)return
   s.pick=j;s.v=rows[j][0]*t.n/rows[j][1]
 }else if(count||kind==='times'){
   const index=key!==null?key-1:Number(cmd.replace(/^mark/,''))
   const size=count?t.n:rows[1][1]
   if(!Number.isInteger(index)||index<0||index>=size)return
   if(s.bits.has(index))s.bits.delete(index);else s.bits.add(index)
   s.v=s.bits.size*(count?1:rows[0][0])
 }else{
   const v=delta?s.v+delta:key!==null?Number((s.digits||'')+key):Number(cmd.replace(/^level/,''))
   if(!Number.isInteger(v)||v<1||v>t.n){
     if(key===null||!key||key>t.n)return
     s.v=key
   }else s.v=v
   s.digits=key!==null?String(s.v):''
   if(m.circuit)s.bits=new Set(Array.from({length:s.v},(_,k)=>k))
 }
 s.changed=s.v>0
 return 'change'
}
export function wrongColor(t,s){
 if(!['model','parts'].includes(mode(t))||t.source.includes('in all'))return false
 const dark=t.source.includes('dark')
 return [...s.bits].some(j=>(j>=t.lit)!==dark)
}
