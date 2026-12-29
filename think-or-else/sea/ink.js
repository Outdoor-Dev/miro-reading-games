// Reusable reaction layer. Never consume an equipment click or own task state.
export function splatter(host,tone){
 const film=document.createElement('canvas')
 film.id='slime';film.hidden=true;host.append(film)
 const ctx=film.getContext('2d')
 let frame
 function clear(){cancelAnimationFrame(frame);film.hidden=true}
 addEventListener('pointerdown',clear,true)
 addEventListener('keydown',clear,true)
 function play(index,speed=1){
   clear()
   for(let i=0;i<6;i++)tone(183+39*i,.09,.035,i*.048,'triangle')
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const w=film.width=960,h=film.height=Math.round(960*innerHeight/innerWidth)
   let last=performance.now(),t=0
   const x=w*.565,y=h*[.55,.31,.75][index]
   const blobs=Array.from({length:38},(_,i)=>[Math.cos(i*2.41),Math.sin(i*2.41),48+(i*39%91),.5+(i*13%17)/20])
   const paint=ctx.createLinearGradient(0,0,0,h)
   paint.addColorStop(0,'#080418');paint.addColorStop(.42,'#05030c');paint.addColorStop(1,'#150925')
   function draw(now){
     t+=Math.min(.08,(now-last)/1000)*speed;last=now
     if(t>1.32)return clear()
     film.hidden=false
     const s=Math.min(1,t*4),fall=Math.max(0,t-.34)**1.65*h*2.45
     ctx.clearRect(0,0,w,h)
     ctx.save();ctx.translate(x,y+fall);ctx.scale(s,s)
     ctx.fillStyle=paint;ctx.strokeStyle='#402048';ctx.lineWidth=9
     ctx.beginPath()
     for(let i=0;i<120;i++){
       const a=i*Math.PI/60,r=(.86+.17*Math.sin(a*13+index)+.068*Math.sin(a*19))
       ctx.lineTo(Math.cos(a)*r*1380,Math.sin(a)*r*h*1.52)
     }
     ctx.closePath();ctx.stroke();ctx.fill()
     for(const [dx,dy,r,v] of blobs){
       const bx=dx*r*5.9,by=dy*r*3+fall*(v-1)
       ctx.beginPath();ctx.ellipse(bx,by,r*.47,r*.63+fall*.22,0,0,7)
       ctx.fillStyle='#0e0620c7';ctx.fill();ctx.beginPath()
       ctx.ellipse(bx-6,by-r*.31,r*.18,r*.075,-.5,0,7);ctx.fillStyle='#45346b';ctx.fill()
     }
     ctx.restore()
     if(t>.35){
       ctx.fillStyle=paint
       for(let j=0;j<24;j++){
         const end=fall*(.57+j*7%11*.055)-h*.31
         const length=h*(.24+.31*Math.sin(j*13+index)**2)
         if(end>-length&&end<h+length){
           ctx.beginPath();ctx.roundRect(40*j,end-length,44,length,22);ctx.fill()
           ctx.fillStyle='#594589';ctx.beginPath();ctx.ellipse(40*j+10,end-22,3,9,-.22,0,7);ctx.fill();ctx.fillStyle=paint
         }
       }
     }
     frame=requestAnimationFrame(draw)
   }
   frame=requestAnimationFrame(draw)
 }
 return {play,clear}
}
