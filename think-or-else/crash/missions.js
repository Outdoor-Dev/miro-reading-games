import {say} from './instructions.js'
import {energy} from './energy.js'
// Inputs are integer detents, physical switches or cell indices. No floating point grading.
// Reference pairs describe actual bars on the machine, in the form [lit, parts].
export function mission(grade, set, spareRoute) {
  const a=set===0, b=set===1, tasks=[]
  function add(site,kind,label,instruction,n,value,hints,extra={}){
    tasks.push({site,kind,label,instruction,n,value,hints,start:0,rows:1,...extra})
  }
  const solar=(label,line,n,value,hints,extra={})=>add(0,'read',label,line,n,value,hints,extra)
  const tank=(label,line,n,value,hints,extra={})=>add(1,'tank',label,line,n,value,hints,extra)
  const relay=(label,line,n,value,hints,refs=[],rows=1)=>add(2,'relay',label,line,n,value,hints,{refs,rows})
  const equal=['The bottom number counts equal pieces in one whole.','Split every piece into the same number of smaller parts. Keep the lit length the same.']
  const sum=['Give both amounts the same size pieces as the gauge.','Count the pieces from both sources together. Keep their size unchanged.']
  const sub=['Use the divisions on the gauge as your common unit.','Rename both amounts in those units. Subtract only the pieces used.']
  const part=['Count the pieces of stored charge first.','Split the stored pieces into equal groups using the bottom number. Take as many groups as the top number says.']
  const light=['Count every equal section for the bottom number.','Count the lit cells for the top number. The bottom counts all cells.']
  const line=['Count spaces between marks, starting at zero.','The bottom number counts all the jumps to 1. Count the jumps up to the diamond for the top.']
  const whole=['One whole fills a row. The next row is another whole.','The bottom number tells how many cells fill one row. Trade that many extra cells for a full row.']
  const pack=['Count packs in one whole unit first.','Each whole gives as many packs as the bottom number. Multiply by the number of wholes.']
  const count=['Count the sections from left to right, including the dark ones.','Tap each cell once to mark it as counted. Count your marks.']
  const frac=(v,n)=>[v,n]
  const n=[0,0,[2,3,4],[3,6,8],[4,8,6],[4,6,8]][grade][set]
  const lit=[0,0,[1,2,2],[1,1,1],[2,3,2],[2,2,2]][grade][set]
  if(grade===2){
    solar('Cell census','Count all the solar cells, even the dark ones.',n,n,count,{integer:true})
    solar('Light sensor','What fraction of the cells are blue?',n,lit,light)
  }else if(grade===3){
    solar('Light sensor','What fraction of the cells are blue?',n,lit,light)
    if(!a)solar('Sun tracker','What fraction is at the diamond?',n,n-1,line,{marker:n-1})
  }else if(grade===4){
    if(a)solar('Mirror circuit','Match the gold half in fourths.',4,2,equal,{refs:[[1,2]]})
    else solar('Solar boost',`Add 2/${n} to the blue ${lit}/${n}. Show the total.`,n,lit+2,sum,{refs:[[2,n]]})
  }else{
    solar('Solar boost',a?'Combine 1/2 solar and 1/4 reserve.':`Combine 1/${n/2} solar and 1/${n} reserve.`,n,3,sum,{refs:[[1,n/2],[1,n]]})
  }

  const sockets=grade===2?4:n, online=grade===2?[2,1,2][set]:lit
  add(0,'replace','Repair bay','How many cracked cells need a spare?',sockets,sockets-online,
    ['Only cracked cells need replacing. Leave the blue ones alone.','Subtract working cells from all sockets. Pick that many spares.'],{integer:true,lit:online})
  add(0,'install','Fit spares','Replace the cracked cells.',sockets,0,[],{lit:online})

  if(grade===2){
    const pieces=[2,4,3][set]
    add(1,'split','Calibrate',['Split the tank into two equal parts.','Split the tank into four equal parts.','Split the tank into three equal parts.'][set],6,pieces,['Each share must be the same size.',a?'Make one share for you and one for your buddy. Check that they match.':'The bottom number tells how many pieces make a whole tank.'],{integer:true,start:1})
  }else if(grade===3&&a){
    tank('Intake','Fill the tank to match the gold bar.',4,3,light,{refs:[[3,4]]})
    tank('Signal rail','Fill the tank to the mark under the diamond.',4,3,line,{marker:3})
    tank('Return path','Fill the tank with the part to the right of the diamond.',6,2,
      ['The entire rail from 0 to 1 is one whole.','Count intervals to the right of the marker. Use all the intervals as the bottom number.'],{marker:4})
  }else if(grade===4){
    if(a){
      tank('Peak hold','Which bar has more power? Fill the tank to match it.',8,5,['Both signals use eighths.','Compare the lengths. A longer lit segment carries more power.'],{refs:[[3,8],[5,8]]})
      tank('Charge mix','Store 1/4 plus 2/4 of a tank.',4,3,sum,{refs:[[1,4],[2,4]]})
    }else{
      const start=b?7:5
      tank('Reserve',`Start at ${start}/${n}. Use 2/${n} of a full tank. Show what’s left.`,n,start-2,sub,{start})
    }
  }else if(grade===5){
    const d=a?8:n, start=a?6:2
    tank('Reserve',a?'Start at 3/4, which is 6/8. Use 1/8 of a full tank. What is left?':`Start at 1/${n/2}. Use 1/${d} of a full tank. Show what’s left.`,d,start-1,sub,{start})
  }

  // Both original field routes are available within the chosen bank.
  function route(spare) {
    if(grade===2) tank('Emergency power',spare?'Charge 1/4 of the battery.':'Fill the tank to 1/2.',spare?4:2,1,['The tank is one whole. Count its equal sections.','The top number tells how many sections to fill. Count up from the bottom.'])
    if(grade===3) tank('Emergency power',spare?'Charge 1/3 of the battery using sixths.':'Store 1/2 of a tank using fourths.',spare?6:4,2,equal,{refs:[[1,spare?3:2]]})
    if(grade===4){
      const d=spare?6:8,v=spare?4:5
      tank('Emergency power',spare?'Load two packs of 2/6 each.':'Store 3/8 plus 2/8 of a tank.',d,v,sum,{refs:[[spare?2:3,d],[2,d]]})
      tank('Scanner draw',`Scanner uses ${spare?'1/6':'2/8'} of a full tank. Set what remains.`,d,3,sub,{start:v})
    }
    if(grade===5){
      const d=spare?10:12,v=spare?9:7
      tank('Emergency power',spare?'Load 2/5 plus 1/2 of a battery.':'Store 1/3 plus 1/4 of a tank.',d,v,sum,{refs:spare?[[2,5],[1,2]]:[[1,3],[1,4]]})
      tank('Scanner draw',spare?'Use 1/3 of the stored charge. Set what remains.':'Use 1/6 of a full tank. Set what remains.',d,spare?6:5,spare?['Only the lit bands hold charge. Share those bands into three equal groups.','The scanner takes one group. Leave the other two groups lit.']:sub,{start:v})
    }
  }
  route(spareRoute ?? b)
  if(grade===2){
    relay('Beacon feed',set===2?'Light one third of the row.':'Light half of the row.',[4,2,3][set],set===2?1:a?2:1,['Imagine sharing the switches fairly.',set===2?'Make three equal groups. Light one group.':'Make two equal groups. Light one group.'])
  }
  if(grade===3){
    if(a)relay('Night circuit','Leave 3/8 of the switches dark. Light the rest.',8,5,['Dark switches are the unlit part.','Count all the switches and subtract the ones that must stay dark.'])
    else{
      relay('Converter',b?'Match 1/3 using sixths.':'Match 1/2 using fourths.',b?6:4,2,equal,[[1,b?3:2]])
      relay('Peak relay','Which bar has the most power? Light that much.',n,n,
        ['Compare equal-sized cells on the three rails.','One whole uses every piece. Its top and bottom numbers match.'],[[n-1,n],[n,n],[2,n]])
    }
  }
  if(grade===4){
    if(a){
      relay('Headroom','Add 2/8 and 3/8. What part is still empty? Light that part.',8,3,
        ['Combine both charges before finding the space left.','Take the combined charge away from 8/8.'],[[2,8],[3,8]])
      relay('Low voltage','The target is 6/8. Which signal is LESS than the target?',8,5,['The relay uses eighths. How many eighths fit in one fourth?','Trade each fourth for two eighths. Pick the signal shorter than three fourths.'],[[5,8],[6,8],[7,8],[8,8]])
      const test=tasks.at(-1)
      test.warmup={...test,label:'Signal target',skill:'equiv',instruction:'First, match 3/4 using eighths.',refs:[[3,4]],value:6,practice:true}
      test.start=6
    }else{
      relay('Cell bank',`Add three packs of ${lit}/${n} each. Each row holds one unit.`,n,lit*3,whole,Array(3).fill(frac(lit,n)),2)
      relay('Power bank',b?'Combine 1 7/8 and 2 4/8 units. Each row holds one.':'Combine 1 5/6 and 2 3/6 units. Each row holds one.',n,b?35:26,whole,[],5)
      relay('Converter',`Match ${lit}/${n} on a rail with ${n*2} equal cells.`,n*2,lit*2,equal,[[lit,n]])
    }
  }
  if(grade===5){
    let d=a?4:n/2
    relay('Beam splitter',`Send 2/3 of the stored ${a?'3/4':'1/'+d} tank.`,d*3,a?6:2,part,[[a?3:1,d]])
    if(a){
      relay('Beacon reserve','Start at 5/6. Use 1/4 of a full tank. Show how much is left.',12,7,sub,[[5,6]])
      relay('Scanner feed','The tank is 3/5 full. Send 2/3 of that to the scanner.',5,2,part,[[3,5]])
    }else{
      relay('Pump split',`Divide 1/${d} equally between two pumps. Show how much one pump gets.`,n,1,['Find the stored amount in the smaller cells first.','Divide those cells into two equal groups. Send just one group.'],[[1,d]])
      relay('Pack press',`Cut 3 whole units into 1/${d} packs. Set the pack counter.`,n,3*d,pack,[[1,1],[1,1],[1,1]],1)
      Object.assign(tasks.at(-1),{kind:'packs',integer:true,n:16})
    }
  }
  tasks.forEach(t=>{if(t.site===0&&t.lit==null)t.lit=lit})
  return tasks
}
// A mixed number is modeled as full units plus at most one partial row.
// Invalid arrangements are a request to regroup, never a graded submission.
export function grouped(t,bits){
 if(t.rows===1)return true
 const sizes=Array(t.rows).fill(0)
 for(const k of bits)sizes[Math.floor(k/t.n)]++
 return sizes.filter(n=>n>0&&n<t.n).length<=1
}
export function display(t,v){
  if(t.choices)return 'Model '+'ABC'[v-1]
  if(t.denominator)return '1/'+v
  if(t.integer)return String(v)
  if(t.rows>1 && v>=t.n)return Math.floor(v/t.n)+(v%t.n?' '+v%t.n+'/'+t.n:'')
  return v+'/'+t.n
}
export function record(task,submission,log,index){
  const submitted=v=>task.base&&!task.choices&&task.skill==='compare'
    ?task.refs.find(([a,d])=>a*task.n===v*d)?.join('/')||display(task,v):display(task,v)
  const row=log[index]??={objective:task.objective,stage:(task.region|| (task.base?'Secret Base':['Solar array','Battery','Relay'][task.site]))+' / '+task.label,prompt:task.instruction+(task.example?' [sample '+task.example.shape+' '+task.example.lit+' blue of '+task.example.parts+']':'')+(task.choices?' ['+task.choices.map(c=>c.shape+' '+c.lit+' of '+c.parts+(c.unequal?' unequal':'')).join(' | ')+']':task.marker!=null?' [mark '+task.marker+' of '+task.n+']':
    task.refs?.length?' ['+task.refs.map(r=>r.join('/')).join(' | ')+']':
    task.lit!=null?' ['+task.lit+' lit of '+task.n+']':''),correct:submitted(task.value),tries:[],hints:0}
  row.tries.push(submitted(submission))
  return submission===task.value
}

// Targeted practice uses exactly the original five desert rows. No distractors are shown.
// Convert the original answer into the units of the installed equipment.
export function focusTasks(base,skill,bank){
 if(skill==='mix')return base
 const adapted=bank.slice(0,5).map(([p,opts,key,hints,model,code],i)=>{
   const answer=opts[key],site=[0,1,1,2,2][i]
   const chunks=answer.split(/[ /]/).map(Number)
   const [top,d]=chunks.slice(-2), unit=chunks.length===1
   const quantity=unit?+answer:top+(chunks.length===3?chunks[0]*d:0)
   const t={site,skill,label:['Solar intake','Feed A','Feed B','Antenna A','Antenna B'][i],
      kind:'console',n:unit?Math.max(10,quantity):d,value:quantity,integer:unit,start:0,rows:1,
      hints:[...hints],cue:'c'+(code-1),source:p,instruction:p}
   const refs=(p.match(/\d+\/\d+/g)||[]).map(f=>f.split('/').map(Number))
   if(skill==='parts'||skill==='model'){
     const lit=model.shaded,total=model.n,all=p.includes('in all'),dark=p.includes('dark')
     t.n=total;t.lit=lit
     if(site>0)t.refs=[[lit,total]]
     t.instruction=skill==='parts'?all?'Count all the equal cells.':dark?'Count the dark cells.':'Count the lit cells.':
       dark?say.askDark:say.askLit
     if(dark)t.cue='r20'
     if(all)t.cue='r3'
   }else if(skill==='line'){
     t.marker=model.at
     t.instruction='What fraction is at the diamond?'
   }else if(skill==='compare'){
     // Both possible inputs are shown on equal-length rails. The output resolution
     // must not change according to which input is correct.
     t.refs=refs;t.n=Math.max(...refs.map(r=>r[1]));t.value=top*t.n/d
     t.instruction=p.replace('? ', ', ')+'?'
   }else if(skill==='mixed'){
     t.rows=6;t.kind='bank'
     t.instruction='Build '+refs[0].join('/')+' as a mixed number. Each row holds 1 whole.'
   }else if(skill==='equiv'){
     t.refs=refs;t.instruction='Match '+refs[0].join('/')+' using '+d+' equal parts.'
   }else if(skill==='divide'){
     const [left,right]=p.split(' =')[0].split(' ÷ ')
     if(unit){
       t.instruction='Cut '+left+' whole units into '+right+' packs. Set the pack count.'
       t.n=120
     }else{
       t.denominator=true;t.value=d;t.n=120;t.integer=true
       t.instruction='Share '+left+' between '+right+' pumps. Set the bottom number for one pump.'
     }
   }else{
     t.refs=refs
     t.instruction='What is '+p.split(' =')[0]+'?'
   }
   if(t.kind==='console'&&!unit&&!t.denominator&&t.n<=12&&site>0){
     t.kind=site===1?'tank':'relay'
   }
   return t
 })
 const repair=base.filter(t=>t.kind==='replace'||t.kind==='install')
 const field=base.filter(t=>['Emergency power','Scanner draw'].includes(t.label))
 return [adapted[0],...repair,...adapted.slice(1,3),...field,...adapted.slice(3)]
}

export const switchStrip=t=>t.kind==='replace'||(t.site===0&&t.marker!=null)

export const submitLabel=t=>({replace:'ORDER',tank:'LOCK',relay:'ROUTE',packs:'CUT',bank:'ROUTE'})[t.kind]||'SET'
export function actionText(t){
 const m=energy(t);if(m)return m.action
 if(t.kind==='install')return 'Tap a crack to pull the cell out. Tap the empty socket to snap a spare in.'
 if(t.marker&&t.site===0)return 'Light one switch for each jump from zero. Press SET.'
 if(t.kind==='tank')return 'Tap or drag to fill the tank. Press LOCK.'
 if(t.kind==='split')return say.unsplit
 if(t.kind==='bank'||t.rows>1)return 'Tap the gold arrow for a whole row. Tap extra switches in one row. Press ROUTE.'
 if(t.label==='Low voltage')return 'Turn off switches to match the shorter signal. Press ROUTE.'
 if(t.kind==='relay')return 'Tap switches to light them. Press ROUTE to send power.'
 if(t.kind==='packs')return 'Enter the number of packs. Press CUT.'
 if(t.kind==='replace')return 'Tap one spare for each crack. Press ORDER.'
 if(t.denominator)return say.shareKey
 if(t.integer)return 'Tap the number on the keypad. Then press SET.'
 return 'Tap the top number on the keypad. Then press SET.'
}

export function voiceCue(t,g,spare){
 if(t.cue)return t.cue
 if(t.label==='Emergency power')return 'r'+(spare?[261,269,273,283]:[25,95,149,207])[g-2]
 if(t.label==='Scanner draw')return 'r'+(spare?[274,285]:[150,209])[g-4]
 return {'Cell census':'r3','Light sensor':'r7','Repair bay':'r17','Sun tracker':'c46','Mirror circuit':'c44',
   'Solar boost':'c47','Signal rail':'c46','Peak hold':'c45','Charge mix':'c47','Reserve':'c48',
   'Beam splitter':'c49','Power bank':'c47','Converter':'c44','Calibrate':'r13','Pack press':'c50','Pump split':'c50',
   'Beacon feed':'r26','Beacon reserve':'c48','Cell bank':'c49','Low voltage':'c45','Scanner feed':'c49'}[t.label]
}
