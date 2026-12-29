// Fractions policy. No meshes, input bindings or grading live here.
const names={
 'Cell census':'Counting equal parts','Light sensor':'Reading a fraction','Sun tracker':'Number lines',
 'Mirror circuit':'Equivalent fractions','Solar boost':'Adding fractions','Repair bay':'Missing parts',
 'Calibrate':'Equal shares','Intake':'Reading a fraction','Signal rail':'Number lines','Return path':'Distance to one',
 'Peak hold':'Comparing fractions','Charge mix':'Adding fractions','Reserve':'Subtracting fractions',
 'Beacon feed':'Equal shares','Night circuit':'Complements','Converter':'Equivalent fractions',
 'Peak relay':'Comparing fractions','Headroom':'Complements','Low voltage':'Comparing fractions',
 'Cell bank':'Repeated addition','Power bank':'Mixed numbers','Beam splitter':'Fraction of a quantity',
 'Beacon reserve':'Subtracting fractions','Scanner feed':'Fraction of a quantity',
 'Pump split':'Sharing a unit fraction','Pack press':'Dividing into unit fractions'
}
export function skillName(t,grade,options){
 if(t.skill)return options[t.skill]
 if(t.label==='Emergency power')return ['Equal shares','Equivalent fractions','Adding fractions','Unlike denominators'][grade-2]
 if(t.label==='Scanner draw')return t.n===10?'Fraction of a quantity':'Subtracting fractions'
 return names[t.label]||'Repair'
}
// A six-response session. Keep all original items available across rotations.
// The two-part charge and draw scenarios always stay together.
export function selectSession(pool,grade,skill,round,options){
 const field=t=>['Emergency power','Scanner draw'].includes(t.label)
 const pick=(list,i)=>list[i%list.length]
 const rotate=(list,n)=>Array.from({length:n},(_,i)=>pick(list,round+i))
 let tasks=pool
 if(skill!=='mix')tasks=pool.filter(t=>!field(t))
 else if(pool.length>7){
   const solar=pool.filter(t=>t.site===0)
   const extra=pool.filter(t=>t.site===1&&!field(t))
   const power=pool.filter(field),relay=pool.filter(t=>t.site===2)
   if(grade===3)tasks=[...solar,...rotate(extra,2),...power,...relay]
   else{
     const keep=round%3===0||extra.length===0?0:1
     tasks=[...solar,...rotate(extra,keep),...power,...rotate(relay,2-keep)]
   }
 }
 return tasks.map(t=>({...t,grade,objective:skillName(t,grade,options)}))
}
export function practiceAreas(rows){
 return [...new Set(rows.filter(r=>r.tries.length>1||r.hints>=2).map(r=>r.objective))]
}

// Hint timing matters. An independent first attempt stays independent if a
// student later asks for help with a retry.
export function breakdown(rows){
 const skills=new Map()
 for(const row of rows){
   const name=row.objective
   if(!skills.has(name))skills.set(name,{name,total:0,first:0,independent:0,helped:0,retries:0})
   const g=skills.get(name)
   g.total++
   if(row.tries.length===1){
     g.first++
     if(!row.hints)g.independent++
   }
   if(row.hints)g.helped++
   g.retries+=row.tries.length-1
 }
 return [...skills.values()]
}
