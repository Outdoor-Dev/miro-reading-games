// Both encounters use the same short, non-displacing hit response. The
// simulation clock drives movement and feedback together, including pause.
export const hitTime=.72
export const stride=remaining=>remaining>0?.22+.78*(1-remaining/hitTime)**2:1
export function impactView(hud){
 const edge=document.createElement('div')
 edge.id='impact'
 edge.hidden=true
 edge.setAttribute('aria-hidden','true')
 hud.prepend(edge)
 return remaining=>{
   if(!remaining){if(!edge.hidden)edge.hidden=true;return}
   edge.hidden=false
   edge.style.opacity=String(Math.min(1,remaining*2.7))
 }
}
