// Each phrase is recorded in all three approved companion voices.
export const cues={
 look:"I'm on the radio. You're the explorer! Drag to look around.",
 stick:"Push the stick up to walk to the glowing mosaic.",
 keys:"Hold W to walk to the glowing mosaic."
}

import {firstSteps as coach} from '../first-steps.js'
export function firstSteps(options){
 const {mobile,radio,say}=options,walk=mobile?cues.stick:cues.keys
 return coach({...options,target:'mosaic',voice:{
  start(){say(cues.look);radio.preload(walk)},
  ready:()=>!radio.busy,
  walk:()=>say(walk),
  replay:stage=>radio.playHint([stage==='look'?cues.look:walk],null,true)
 }})
}
