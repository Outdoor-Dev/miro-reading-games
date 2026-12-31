import {voices} from '../crash/crew.js'
export {starIntro as starLine} from '../crash/supportText.js'
export const chapters=[
 ['The Lost Excavation','Sandstorm Run','The sun gate','The Scarab is winding time backwards! Start at the glowing mosaic.','The stone doors are moving. Run for the sun temple!','The bridge is breaking! Jump again in midair to clear the big gaps.','Sun prism','Made it! The prism catches sunlight.'],
 ['Temple of the Sun',"The Pharaoh’s Gauntlet",'The solar array','Aim the mirrors to wake the stone watchers.','Look! A staircase under the pool.','Wait for the gate to lift. Watch the swinging blades!','River key','A river under the sand? We found a hidden kingdom!'],
 ['The Forgotten Kingdom','Flight of the Scarab','The aqueduct','Repair the aqueduct to wake the golden scarab.','The scarab has wings. We can fly it!','Steer toward the blue crystals. Climb and dive to collect their power.','Sky scarab','The scarab brought us to the heart of the pyramid!'],
 ['Chamber of Eternity','Rise of the Guardian','The time lock','The Scarab is stuck at sunset. Align the rings to free it.','Uh oh. We just woke the guardian!','Dodge the golden attacks. Fire at the glowing blue seal!','Golden Scarab','Time is moving again! Let’s get out of here!']
].map(([title,action,goal,arrival,complete,task,reward,result])=>({title,action,goal,arrival,complete,task,reward,result}))
export const titles=chapters.map(c=>c.title),events=chapters.map(c=>c.action)
export const labels=[['Mosaic','Sun dial','Keystone','Winch','Scarab seal','Gate lock'],['Sun prism','East mirror','Lotus lens','Obelisk','West mirror','Wing key'],['Sluice','Floodgate','Water wheel','Canal','Spillway','Scarab dock'],['Orbit','Time dial','Moon ring','Star lock','Sun ring','Scarab seal']]
export const paths=['Sun gate','Hidden stair','Flight arch','Golden Scarab']
export const reactions=[voices[0].slice(3,5),voices[1].slice(1,5),voices[2].slice(1,5)]
export function rescueCall(a){
 return [
 ['The pyramid rose at sunset.',['I tapped the Golden Scarab. In my defense, it looked like a button.','I barely touched that glowing Scarab. Why is the sun going backwards?','I thought the Scarab was an acorn. Now time is running backwards!'][a]],
 ['Four locks • One way out','Four ancient locks control the Scarab. Fix them before the pyramid seals us in!'],
 ['Follow the turquoise light','Look for glowing stone. Move close and use it to rebuild the gate.']
 ].map(([math,line])=>({math,line,bars:[]}))
}
export const adventure={key:'curse',title:'Pharaoh’s Curse',subject:'Geometric reasoning',achievement:'Restored the Golden Scarab and freed the valley',ending:'The curse is broken!'}
adventure.outcomes=[
 ['Mosaic restored','Dial unlocked','Keystone set','Winch released','Scarab awakened','Gate opened'],
 ['Prism powered','East mirror aligned','Lotus lens lit','Obelisk charged','West mirror aligned','Stair revealed'],
 ['Sluice opened','Stream released','Wheel turning','Canal filled','Spillway flowing','Scarab ready'],
 ['Orbit aligned','Dial turning','Moon restored','Stars in place','Sun restored','Scarab awakened']
]
