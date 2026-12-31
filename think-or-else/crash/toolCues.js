import {helpCue,writeCue,notepad} from './supportText.js'

// Only point to tools. Actual teaching, recording help and grading stay in
// the question handlers. The invitation never takes focus or opens a panel.
const calculation=new Set(['unknown','sum','plus','minus','mixed','times','divide','share','packs','mixedSum','decompose','plusLike','minusLike','plusUnlike','minusUnlike','total','pay','cost','sum'])
export function toolCues(append){
 let introduced=false,timer,lit
 const spoken=new Set()
 function clear(){
  clearTimeout(timer)
  if(lit)delete lit.dataset.tip
  lit=null
 }
 function mark(id,label){
  clear()
  lit=document.getElementById(id)
  lit.style.setProperty("--cue-top",lit.getBoundingClientRect().top>innerHeight/2?"-29px":"calc(100% + 7px)")
  lit.dataset.tip=label
  timer=setTimeout(clear,4200)
 }
 return {
  reset(){clear();introduced=false;spoken.clear()},
  enter(){
   clear()
   if(introduced)return
   introduced=true
   mark('padBtn','Scratchpad')
   append(notepad)
  },
  speaking(line){if(line===notepad&&!document.getElementById("hint").hidden)mark("padBtn","Scratchpad")},
  clear,
  retry(state,skill){
   const n=state.attempts
   if(n>3)return
   const pad=n===2&&calculation.has(skill)
   if(!pad&&state.hints)return
   mark(pad?'padBtn':'hint',pad?'Try writing it out':n===1?'Need a hint?':'Try a hint')
   const line=pad?writeCue:helpCue
   if(n===2&&!spoken.has(line)){spoken.add(line);append(line)}
  }
 }
}
