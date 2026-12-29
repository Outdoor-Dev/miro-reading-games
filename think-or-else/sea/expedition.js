// Captions are also the stable keys for Bermuda recordings.
export const chapters=[
 {depth:'Sunlit shallows',arrival:'We’re on the bridge. Start with the green sonar to find the boats.',
  complete:'Systems online! The signal leads through the reef. Head to the dive lock.',
  action:'Reef Rush',task:'Steer through six gold rings to power our scanner. Dodge the pink jellies!',
  reward:'Pearl scanner',result:'Pearl scanner online!'},
 {depth:'Blue reef',arrival:'Coral Canyon! Use our pearl scanner to chart a safe way down.',
  complete:'Route mapped! We need our flashlight down there. Swim through the arch.',
  action:'Shark Pursuit',task:'Dodge the shark’s red target! Follow the gold rings to our flashlight.',
  reward:'Dive light',result:'Got the light! Let’s dive!'},
 {depth:'Midnight wreck',arrival:'A shipwreck! Shine your light on the rig. Free the cable to tow the boats.',
  complete:'Cable free! The winch needs three gears. Swim to the salvage bay.',
  action:'Salvage Operation',task:'Pilot the yellow sub. Follow the dots to three gold gears. Avoid pink jellies!',
  reward:'Tow winch',result:'Winch repaired!'},
 {depth:'Time abyss',arrival:'The Time Vortex! The boats are in a time loop. Fix the clocks to free them.',
  complete:'Time’s moving forward! Swim through the loop to rescue the crews.',
  action:'Final Rescue',task:'Hook each boat. Tow it to the green cross. Dodge the pink mines!',
  reward:'Three crews safe',result:'Three crews safe! Tomorrow’s call is gone. You did it, Captain!'}
]
export const greetings=[
 'My whiskers just picked up a distress call.',
 'Goggles on! I checked the engines. Mostly.',
 'Snack break later! We’ve got a ship to fix.'
]
export const starLine='Six secret stars are hidden on this adventure! Walk or swim into one to unlock a new look for your buddy.'
export const discovery='Look up! Is that a giant squid?'
export const controls=[
 ['Press Space near a gear to pull it in.','Tap Magnet near a gear to pull it in.'],
 ['Press Space beside the boat to hook it.','Tap Hook beside the boat.']
]
export const reactions=[
 ['No claw marks. I promise!', 'Smooth sailing!', 'Right on target!', 'One more like that and I’m putting you in charge.'],
 ['Confirmed. My scanner agrees.', 'All systems go!', 'That worked! Who needs a manual?', 'No explosions! That’s new.'],
 ['Yes! Snack break?', 'Boom! That’s how we do it.', 'That was faster than a flying peanut!', 'You earned a cookie. I ate it for safekeeping.']
]
export function rescueCall(actor){
 const twist=['I checked twice. It’s dated tomorrow! Even I can’t do that.', 'It’s dated tomorrow! Did we just get a call from the future?', 'It’s dated tomorrow! I haven’t even packed tomorrow’s snacks!'][actor]
 return [
  ['3 boats missing',greetings[actor]+' Three boats vanished in the Bermuda Triangle. '+(actor?'We caught their distress call.':'It came from those boats!')],
  ['Signal date • Tomorrow',twist],
  ['Restore the sub','Let’s find those boats and bring everyone home. First, get the submarine working. Start with the green sonar!']
 ].map(([math,line])=>({math,line,bars:[]}))
}
// Short second beats. Speak once on arrival, retain both beats for replay.
export const orientationCues=[
 ['Walk to the green sonar and press E.','Move to the green sonar with the stick, then tap Use.'],
 ['Hold Space to rise, or C to dive.','Hold Up to rise, or Down to dive.'],
 ['Press L to switch your flashlight on or off.','Tap Light to switch your flashlight on or off.']
]
export const steering=['Use the arrow keys to steer.','Steer with the left stick.']
