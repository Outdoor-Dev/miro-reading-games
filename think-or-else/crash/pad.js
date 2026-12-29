// Adapted from scratchTools in area51.html
export function bindPad(notes){
const paper=notes.querySelector('canvas'),ctx=paper.getContext('2d'),[pen,eraser,undo,clear]=notes.querySelectorAll('.penTools button');
 const expand=notes.querySelector('#expandPad')
 expand.onclick=()=>{
   const on=notes.classList.toggle('expanded')
   expand.textContent=on?'Shrink':'Expand'
   expand.setAttribute('aria-pressed',String(on))
 }
 let strokes=[],active=null,erase=false;
 function draw(){
  ctx.clearRect(0,0,paper.width,paper.height);ctx.lineCap=ctx.lineJoin='round';
  for(const s of strokes){
   ctx.globalCompositeOperation=s.erase?'destination-out':'source-over';ctx.strokeStyle='#2c226a';ctx.lineWidth=s.erase?55:6;
   ctx.beginPath();ctx.moveTo(...s.points[0]);ctx.lineTo(s.points[0][0]+.1,s.points[0][1]);for(const pt of s.points)ctx.lineTo(...pt);ctx.stroke()
  }
 }
 const point=e=>{const r=paper.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*720/r.height]};
 paper.onpointerdown=e=>{if(active!==null||e.button!==0)return;active=e.pointerId;paper.setPointerCapture(active);strokes.push({erase,points:[point(e)]});draw()};
 paper.onpointermove=e=>{if(active!==e.pointerId)return;strokes.at(-1).points.push(point(e));draw()};
 paper.onpointerup=paper.onpointercancel=paper.onlostpointercapture=e=>{if(e.pointerId===active)active=null};
 function mode(v){erase=v;pen.setAttribute('aria-pressed',String(!v));eraser.setAttribute('aria-pressed',String(v))}
 pen.onclick=()=>mode(false);eraser.onclick=()=>mode(true);undo.onclick=()=>{if(active===null){strokes.pop();draw()}};clear.onclick=()=>{if(active===null){strokes=[];mode(false);draw();notes.querySelector('textarea').value=''}}
return clear.onclick
}
