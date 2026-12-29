// Only a strategy that actually arrives in the visible prompt or a caption
// counts. A replay click, equipment legend and question reading alone do not.
import {energy} from '../energy.js'
import {stepText} from '../stationLesson.js'
import {reasoning,say} from '../instructions.js'
import {baseLines} from '../facilityTasks.js'

export function desertPrompt(t,s){
 if(stepText(t,s).question!==stepText(t,{...s,independent:true}).question)s.autoGuide=true
}
export function captionSupport(t,s,line){
 if(!t||!s||t.kind==='install'||line===t.instruction)return
 const strategy=t.base?baseLines(t)[1]:reasoning(t,energy(t,s))
 if(line===strategy||line===say.addStart||line===say.subStart){
   if(s.replaying)s.replayGuide=true
   else s.autoGuide=true
 }
}
export function saveSupport(row,s){
 row.hints=s.hints
 row.hintsBeforeFirst??=s.hints
 row.guidance=!!s.autoGuide
 row.explainedReplay=!!s.replayGuide
 row.guidedBeforeFirst??=row.guidance||row.explainedReplay
}
