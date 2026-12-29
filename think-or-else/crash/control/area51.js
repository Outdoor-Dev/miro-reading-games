// A read-only adapter over the task already used by the grader. No parsing
// of voice lines, regeneration, or inference from the child's submitted value.
import {results} from './results.js'
const topics={
 fair:'Recognizing equal and unequal shares',shares:'Making equal shares',names:'Naming fractional shares',
 shapes:'Equal shares in different shapes',whole:'Building and completing a whole',
 parts:'Counting equal parts',model:'Reading and building fractions',unit:'Unit fractions',
 line:'Fractions on a number line',compare:'Comparing fractions',equiv:'Equivalent fractions',
 plus:'Adding fractions',minus:'Subtracting fractions',mixed:'Mixed numbers',times:'Multiplying fractions',
 divide:'Dividing with unit fractions',repair:'Counting missing cells',
 decompose:'Finding a missing addend',reverse:'Grouping hundredths into tenths',
 mixedSum:'Adding and regrouping mixed numbers',convert:'Writing fractions as mixed numbers',
 share:'Sharing a unit fraction equally',packs:'Finding how many unit fractions fit'
}
const concepts={
 'Equal shares':'fair','Unequal shares':'fair','Sharing equally':'shares','Naming shares':'names',
 'Same share, different shapes':'shapes','Completing a whole':'whole','Making a whole':'whole',
 'Unit fractions':'unit','Building fractions':'model','Remaining fractions':'whole','One whole':'whole',
 'Number lines':'line','Beyond one':'line','Comparing like denominators':'compare',
 'Comparing like numerators':'compare','Equivalent fractions':'equiv'
}
const equipment={
 'Cell census':'parts','Light sensor':'model','Repair bay':'repair',Calibrate:'shares',
 'Beacon feed':'shares',Intake:'model','Signal rail':'line','Sun tracker':'line','Return path':'line',
 'Night circuit':'whole',Converter:'equiv','Peak relay':'compare','Mirror circuit':'equiv',
 'Peak hold':'compare','Low voltage':'compare','Charge mix':'plus','Solar boost':'plus',
 'Cell bank':'plus','Power bank':'mixed',Reserve:'minus',Headroom:'whole',
 'Beam splitter':'times','Scanner feed':'times','Beacon reserve':'minus','Pump split':'divide','Pack press':'divide'
}
export function classify(t,skill){
 let key=t.skill||equipment[t.label]
 if(t.concept)key=concepts[t.concept]||t.concept
 if(t.label==='Emergency power')key=({2:'shares',3:'equiv',4:'plus',5:'plus'})[t.grade]
 if(t.label==='Scanner draw')key=t.n===10?'times':'minus'
 if(skill!=='mix'&&t.skill){
   if(t.reverse)key='reverse'
   else if(t.splitSum)key='decompose'
   else if(t.skill==='mixed')key=t.mixedSum?'mixedSum':'convert'
   else if(t.skill==='divide')key=t.denominator?'share':'packs'
   else if(['plus','minus'].includes(t.skill)&&t.refs?.length===2){
     const same=t.refs[0][1]===t.refs[1][1]
     return {category:key+(same?'Like':'Unlike'),name:topics[key]+' with '+(same?'like':'unlike')+' denominators'}
   }
 }
 return {category:key||t.objective,name:topics[key]||t.objective,context:key==='repair'}
}
export function debrief(session,log,tasks){
 return results(session,log.map((r,i)=>r&&({...r,...classify(tasks[i],session.skill),tries:[...r.tries]})))
}
