// Touch Use and canvas taps open equipment on pointerup. Some browsers
// retarget the following click to a control on the newly rendered surface.
// Bind a pointer click to the actual control pressed in this render.
// Keyboard and assistive activations have zero click detail.
export function deliberate(root){
 let pressed
 const control=e=>e.target.closest('button,[role=button]')
 root.addEventListener('pointerdown',e=>{
   pressed=e.button===0&&e.isPrimary?control(e):null
 },true)
 root.addEventListener('pointercancel',()=>{pressed=null},true)
 root.addEventListener('click',e=>{
   const button=control(e),started=pressed
   pressed=null
   if(e.detail&&button&&button!==started){
     e.preventDefault();e.stopImmediatePropagation()
   }
 },true)
 return ()=>{pressed=null}
}
