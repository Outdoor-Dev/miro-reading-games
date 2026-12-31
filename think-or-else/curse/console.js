import {outlines,degrees} from './course.js'
const teal='#53f8e1',gold='#ffda65',blue='#2992b9'
const svg=(body,view='-125 -110 250 220')=>'<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="'+teal+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
const path=(d,c=teal,fill='none',extra='')=>'<path d="'+d+'" stroke="'+c+'" fill="'+fill+'" '+extra+'/>'
const dot=(x,y,r=5,c=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="none" fill="'+c+'"/>'
const txt=(x,y,t,size=14,c='white')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="middle" stroke="none">'+t+'</text>'
const pts=f=>{
 const raw=outlines[f],center=[0,1].map(i=>(Math.min(...raw.map(p=>p[i]))+Math.max(...raw.map(p=>p[i])))/2)
 return raw.map(p=>p.map((a,i)=>(a-center[i])*24))
}
function outline(f,v={}){
 const a=pts(f),d='M'+a.join(' L')+(v.open?'':v.curved?' Q-126,0 '+a[0]:' Z')
 let out=path(d,teal,v.open?'none':'#106483')
 if(v.marks)a.forEach(([x,y],i)=>{
 const [h,k]=a[(i+1)%3],[u,w]=a[(i+2)%3]
 const angle=Math.round(Math.acos(((h-x)*(u-x)+(k-y)*(w-y))/(Math.hypot(h-x,k-y)*Math.hypot(u-x,w-y)))*180/Math.PI)
 out+=v.marks==='angle'?txt(x*1.23,y*1.28+4,angle+'°',13):txt((x+h)*.66,(y+k)*.66+4,Number((Math.hypot(h-x,k-y)/24).toFixed(2)),14)
 })
 return '<g transform="rotate('+(v.rotate||0)+')">'+out+'</g>'
}
const ray=(a,r)=>[r*Math.cos(degrees(a)),-r*Math.sin(degrees(a))]
function angle(v,turn){
 const a=turn??v.a, R=v.ruler?100:80
 let out='',labels=''
 if(v.dial&&!v.b){
   out+=path('M'+ray(0,80)+' L'+ray(a,80),'#3493a6')
   for(let j=0;j<12;j++)out+=path('M'+ray(j*30,87)+' L'+ray(j*30,93),'#648893')
 }else if(v.tile&&a<180)out+=path('M0 0L80 0 '+ray(a,80)+' Z','#137286','#0b384c')
 if(v.ruler){
 out+=path('M-108 0 A108 108 0 0 1 108 0 H-108',teal,'#113455')
 for(let i=0;i<=180;i++){
  out+=path('M'+ray(i,107)+' L'+ray(i,i%10?i%5?103:100:96),'#c5edff','none','stroke-width="'+(i%10?.5:1.25)+'"')
  if(!(i%10)){const [x,y]=ray(i,86);labels+=txt(x,y+3,i,8.2)}
 }
 }
 out+=path('M'+R+',0 L0,0 '+ray(a,R),teal,'none','stroke-width="2"')
 if(v.b){
 out+=path('M0 0 L'+ray(v.b,72),gold)
 out+=txt(0,28,v.part?'Whole '+a+'°  •  First '+v.b+'°':'First '+v.b+'°  +  Next '+(a-v.b)+'°',13)
 }else out+=path('M32 0 A32 32 0 '+(a>180?1:0)+' 0 '+ray(a,32),gold)
 if(v.b){
  out+=path('M27 0 A27 27 0 0 0 '+ray(v.b,27),gold)
  out+=path('M'+ray(v.b,37)+' A37 37 0 0 0 '+ray(a,37),'white')
  if(v.part){const [x,y]=ray((v.b+a)/2,57);labels+=txt(x,y+4,'x',15)}
 }
 out+=dot(0,0,3)+'<g style="paint-order:stroke" class="scaleLabels">'+labels+'</g>'
 return svg('<g transform="rotate('+(v.rotate||0)+')">'+out+'</g>',v.ruler?'-114 -112 228 122':undefined)
}
function solid(f){
 const ring=(y,ry=14)=>'<ellipse cx="0" cy="'+y+'" rx="61" ry="'+ry+'" fill="#3eb4bc" fill-opacity=".55"/>'
 const face=(points,color)=>path('M'+points+'Z',teal,color)
 const shadow=(d)=>path(d,'#e0ffe5','none','stroke-dasharray="4 6" stroke-width="1.5"')
 if(f==='sphere')return svg(ring(0,61)+path('M-40 -15Q-34 -35 -17 -38','white'))
 if(f==='cylinder')return svg(face('-61 -53V53Q0 82 61 53V-53','#167da1')+ring(-53)+shadow('M-61 53Q0 24 61 53'))
 if(f==='cone')return svg(face('0 -80L-61 53Q0 82 61 53Z','#16869e')+shadow('M-61 53Q0 24 61 53'))
 if(f.includes('pyramid'))return svg(face('0 -82L-78 38 0 74','#1ba6a0')+face('0 -82L0 74 78 38','#115579')+shadow(f.startsWith('square')?'M-78 38L0 2 78 38M0 2V-82':'M-78 38H78'))
 return svg(f.startsWith('tri')?face('-50 -28L-90 61H-8','#1ba6a0')+face('-50 -28L40 -66 82 23 -8 61','#115579')+shadow('M-90 61L0 23 40 -66M0 23H82'):face('-84 -31H32V61H-84','#157579')+face('32 -31L82 -66V26L32 61','#104369')+face('-84 -31L-34 -66H82L32 -31','#48a387')+shadow('M-84 61L-34 26V-66M-34 26H82'))
}
function lineArt(f,rot=0){
 const arrow=path('M59 -9L74 0 59 9',gold)
 let d=f==='point'?dot(0,0,6):['line','segment','ray'].includes(f)?path('M-74 0 H74',gold)+(f==='line'?'<g transform="rotate(180)">'+arrow+'</g>':dot(-74,0))+(f==='segment'?dot(74,0):arrow):
 f==='parallel'?path('M-75 -23H75M-75 23H75',gold):path('M-74 0H74M'+(f==='perpendicular'?'0 -74V74':'-42 -74L42 74'),gold)
 if(!['point','line','ray','segment'].includes(f)){
   const pair=(x,y,deg)=>'<g transform="translate('+x+' '+y+') rotate('+deg+')">'+path('M-11 -6L0 0 -11 6',gold)+'</g>'
   if(f==='parallel')for(const y of [-23,23])d+=pair(-75,y,180)+pair(75,y,0)
   else {const p=f==='perpendicular'?0:42,r=Math.atan2(74,p)*180/Math.PI;d+=pair(74,0,0)+pair(-74,0,180)+pair(p,74,r)+pair(-p,-74,r+180)}
 }
 return svg('<g transform="rotate('+rot+')">'+d+'</g>')
}
const dirs=['horizontal','falling','vertical','rising']
function pins(arr){return arr.map(([x,y],i)=>'<circle data-pin="'+i+'" role="button" tabindex="0" aria-label="Pin '+(i+1)+'" cx="'+x+'" cy="'+y+'" r="10" stroke="transparent" fill="#fea" fill-opacity=".24" stroke-width="7"/>'+dot(x,y,4)).join('')}
export function consolePanel(root){

  // Ignore a compatibility click from the same finger that opened this seal.
  let armed=false
  root.onpointerdown=()=>{armed=true}
  root.onpointercancel=()=>{armed=false}
  root.addEventListener("click",guard,true)
  function guard(e){if(e.detail>0&&!armed){e.preventDefault();e.stopImmediatePropagation()}armed=false}
 return function open(q,g,s,i,label,verb,submit,preview){
  const v=q.visual,t=q.tool
  armed=false
  let value=null,chosen=[],num='',d=0
  root.innerHTML='<header>'+label+'<output>—</output></header><div class="bench"><div class="diagram"></div><div class="keys"></div></div><footer><button type="button">Reset</button><button data-set="submit" disabled>Set seal</button></footer>'
  const $=sel=>root.querySelector(sel), board=$('.diagram'), keys=$('.keys'), check=$('[data-set]'), out=$('output')
  function change(val,show=val){
   value=val;check.disabled=val==null;out.textContent=show??'—';preview(.5)
  }
  function btn(text,fn,host=keys){
   const el=document.createElement('button');el.innerHTML=text;el.type='button';el.onclick=fn;host.append(el);return el
  }
  $('footer button').onclick=()=>open(q,g,s,i,label,verb,submit,preview)
  check.onclick=()=>{if(value!=null&&!document.querySelector('#mummy:not([hidden]):not(.aside)')){check.disabled=true;submit(value)}}
  function hit(cb){
   board.onclick=e=>{const p=e.target.dataset.pin;if(p!=null)cb(+p)}
   board.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();board.onclick(e);board.querySelector('[data-pin=\"'+e.target.dataset.pin+'\"]')?.focus()}}
  }
  board.classList.add(t)
  if(t==='trace'||t==='fold'){
   const trace=t==='trace',P=trace?pts(v.form).map(([x,y])=>[x*Math.cos(degrees(v.tilt))-y*Math.sin(degrees(v.tilt)),x*Math.sin(degrees(v.tilt))+y*Math.cos(degrees(v.tilt))]):Array.from({length:8},(_,i)=>ray(-45*i,92))
   keys.innerHTML=trace?'Tap each corner in order, then tap the first one again.':'Tap a pin on the rim, then its opposite. Try a fold.'
   const paint=()=>board.innerHTML=svg((trace?'':outline(v.form))+(chosen.length?path('M'+chosen.map(j=>P[j]).join(' L'),gold)+dot(...P[chosen[0]],7):'')+pins(P))
   paint()
   hit(j=>{
    if(value!=null)return
    if(trace){
     if(chosen.includes(j)&&j!==chosen[0])return
     if(j===chosen[0]&&chosen.length<3)return
     chosen.push(j)
     if(chosen.length>1&&j===chosen[0]){
      const ok=chosen.length===P.length+1&&chosen.slice(1).every((x,n)=>[1,P.length-1].includes(Math.abs(x-chosen[n])))
      change(ok?q.correct:'Other outline','Closed')
     }
    }else{
     if(!chosen.length)chosen.push(j)
     else if(Math.abs(chosen[0]-j)===4){const a=dirs[j%4];chosen.push(j);change(v.valid.includes(a)?q.correct:a,a)}
     else chosen=[j]
    }
    paint()
   })
  }else if(t==='map'||v.scale){
   let pic=''
   for(let z=0;z<7;z++){
    const x=z*28-84,y=-x
    pic+=path('M'+x+' -84V84M-84 '+y+'H84',z?'#2c5576':teal,'none','stroke-width="'+(z?1:2)+'"')
    pic+=txt(x,99,z*v.scale,12)+txt(-99,y+4,z*v.scale,12)
   }
   pic+=txt(97,86,'x')+txt(-83,-94,'y')
   const point=(x,y)=>dot(x*28-84,84-y*28,6)
   if(v.point)pic+=point(v.x,v.y)+txt(v.x*28-84,71-v.y*28,'P',13,gold)
   if(t==='map')pic+=pins(Array.from({length:49},(_,i)=>[i%7*28-84,84-Math.floor(i/7)*28]))
   board.innerHTML=svg(pic)
   if(t==='map'){
    keys.innerHTML=v.table?'<b>East &nbsp; | &nbsp; North<br>'+v.x*v.scale+' &nbsp; | &nbsp; '+v.y*v.scale+'</b>':'Tap a grid intersection.'
    function set(x,y){board.innerHTML=svg(pic+point(x,y));change('('+x*v.scale+', '+y*v.scale+')')}
    hit(j=>set(j%7,Math.floor(j/7)))
    for(const [l,a,b] of [['←',-1,0],['→',1,0],['↑',0,1],['↓',0,-1]])btn(l,()=>{const [x,y]=(value?.match(/\d+/g)||[0,0]).map(k=>k/v.scale);set(Math.max(0,Math.min(6,x+a)),Math.max(0,Math.min(6,y+b)))})
   }else if(v.key)out.textContent='x east · y north'
  }else if(t==='line'){
   const parallel=v.choices.length===3
   let a=null,b=null
   board.innerHTML=svg(dot(0,0))
   if(parallel){
    keys.innerHTML='Turn the line.'
    function set(){const f=v.choices[d];board.innerHTML=lineArt(f);change(f,'Turn '+(d+1))}
    btn('Rotate ↻',()=>{d=(d+1)%3;set()})
   }else{
    keys.innerHTML='Set both ends.'
    function set(){
     const f=a&&b?'line':a||b?'ray':'segment'
     board.innerHTML=lineArt(f,a?180:0)
     change(f,'Path')
    }
    btn('Left arrow',()=>{a=!a;set()});btn('Right arrow',()=>{b=!b;set()})
    btn('Two endpoints',()=>{a=b=false;set()});btn('Just a dot',()=>{a=b=false;board.innerHTML=lineArt('point');change('point','Dot')})
   }
  }else if(t==='turn'){
   board.innerHTML=angle(v,0)
   const set=n=>{d=Math.max(0,Math.min(180,Math.round(n)));board.innerHTML=angle(v,d);change(String(d),d+'°')}
   const drag=e=>{const el=board.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse());set(Math.atan2(Math.max(0,-p.y),p.x)*180/Math.PI)}
   board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);drag(e)}
   board.onpointermove=e=>{if(board.hasPointerCapture(e.pointerId))drag(e)}
   keys.innerHTML='Drag the ray or use steps.'
   for(const n of [-10,10,-1,1])btn((n>0?'+':'')+n+'°',()=>set(d+n))
  }else if(t==='number'||t==='equation'){
   board.innerHTML=angle(v)
   if(t==='equation'){
    keys.innerHTML='Build □ + x = □'
    for(const n of [v.a,v.b].sort((x,y)=>i%2?y-x:x-y))btn(n,()=>{if(chosen.length===2)chosen=[];chosen.push(n);change(chosen.length===2?chosen.join(' + x = '):null,chosen.join(' + x = ') + (chosen.length===1?' + x = ?':''))})
   }else{
    keys.classList.add('digits')
    for(const l of '1234567890⌫')btn(l,()=>{num=l==='⌫'?num.slice(0,-1):(num+l).slice(0,3);change(num?String(+num):null,num?num+'°':'—')})
   }
  }else if(v.pictures){board.hidden=true;keys.classList.add('pictures')}
  else if(v.form)board.innerHTML=svg(outline(v.form,v)+(v.line?path('M'+ray(-45*dirs.indexOf(v.line),94)+' L'+ray(180-45*dirs.indexOf(v.line),94),gold,'none','stroke-dasharray="6 4"'):''))
  else if(v.path)board.innerHTML=lineArt(v.path,v.rotate)
  else if(v.solid)board.innerHTML=solid(v.solid)
  else if(v.clue)board.textContent=v.clue
  else board.innerHTML=angle(v)
  if(t==='pick')for(const answer of q.options){
   const b=btn(v.pictures?svg(outline(answer)):answer,()=>{
    for(const c of keys.children)c.setAttribute('aria-pressed',String(c===b))
    change(answer,v.pictures?'Tile '+(q.options.indexOf(answer)+1):'Selected')
   })
   b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',v.pictures?'Tile '+(q.options.indexOf(answer)+1):answer)
  }
 }
}
