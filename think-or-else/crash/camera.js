// Inspection zooms are handled by world.view. Exploration always uses the
// player's actual position and heading, including after the beacon opens.
export function firstPerson(cam,player,yaw,pitch,walkTime){
    cam.position.copy(player);cam.position.y+=Math.sin(walkTime)*.024
    cam.rotation.set(pitch,yaw,0,'YXZ')
}
