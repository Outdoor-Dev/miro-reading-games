import {starIntro} from './supportText.js'
import {say} from './instructions.js'
import {cue} from './transmissions.js'
// Each state owns its objective and controls. Hints and reactions never change replay.
export const field={
 intro:'Our pilot is missing! Fix the solar array to find a signal.',
 touch:'Push the left stick up to walk. Drag on the right to look around.',
 walk:'Hold W to walk to the gold arrow. Drag to look around.',
 use:'Tap the machine to use it.',
 spare:'The case popped open! Collect the spare cells.',
 grab:'Tap the case to grab all the spares.',
 return:'Take the spares back to the solar array.',
 battery:'Power is flowing! Follow the blue cable to the battery.',
 relay:'The drone spotted us! Get to the power relay.',
 beacon:'An SOS from our pilot! Find the glowing beacon.',
 take:'Tap the beacon to pick it up.',
 unlocked:'Solar fins unlocked! Look at your buddy!',
 help:'Press H for a hint. Press P for the scratchpad.',
 reserve:'Six eighths is the starting level. Take away one band to use one eighth.',
 regroup:'Each full row makes one whole. Put the extra cells together in one row.',
 travel:'Walk with WASD. Drag to look.',
 ending:'The pilot is inside Area 51. Next stop, Cactus Canyon!',
 starInfo:starIntro,
 join:'Type your name. Pick your grade and a buddy. Press launch mission.',
 wrong:'Watch the sparks. Let’s check it together.',
 pad:'Draw or type here. Press Escape to go back.',
 pause:'Press Escape to get back to the mission.'
}
export const quips=[
 ['My whiskers just picked up a distress call.','No claw marks. I promise!','Race you through the canyon!','Yikes! My whiskers curled! Let’s try again.'],
 ['My scanner says our pilot needs help.','No explosions! That’s new.','My scanner says take the shortcut. What could go wrong?','Whoa! My scanner just sneezed! Let’s check.'],
 ['Something stole our pilot. And my snacks!','That was faster than a flying peanut!','Cactus Canyon? Please tell me those are not giant forks!','Zap! Toasted peanuts! Let’s try again.']
]
export function directions({site,near,fetching,opened},task,tutorial){
 const goal=fetching?field.spare:task?.kind==='install'?field.return:[field.intro,field.battery,field.relay,field.beacon][site]
 if(opened)return [say.canyon]
 if(near===3)return [cue.activate]
 if(near>=0)return [goal,near===5?field.grab:field.use]
 if(tutorial===0)return [goal,field.walk]
 return [goal,tutorial===1?field.walk:field.travel]
}
