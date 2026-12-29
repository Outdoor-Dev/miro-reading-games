import {box,label,mat,pi} from './model.js'
// Rows use one shared origin and scale, including after an unsuccessful split.
// Each segment is a real mesh and a direct hit target when editable.
export function energyPanel(t,s,m,{controls:p,button,active,w,h,done}){
 const {kind,rows,split,count,read,circuit}=m
 const y0=h/2-.59,bottom=-h/2+.404,dy=(y0-bottom)/3
 const width=w-1.24,x=-.185,stepHeight=Math.min(.36,dy*.69)
 const blue='!#29baff',gold='!#ffcc47',mint='!#42ffca',dim='!#41365f'
 const txt=(str,x,y,width,height=.244,color='#f9fdff')=>label(p,str,x,y,.396,width,height,color,'#12122d','bold 78px monospace')
 let blink,flow
 const pulsing=[]
 const route=[]
 const charge=[]
 function row(j,v,n,color,sign,text,cmd){
   const y=y0-dy*j,unit=width/n
   const highlight=split===j||kind==='compare'&&s.pick===j
   const rim=box(p,highlight?gold:cmd?'!#b2a7f2':'!#666391',x,y,.297,width+.044,stepHeight+.05,.036)
   if(split===j)blink=rim
   for(let k=0;k<n;k++){
     const on=typeof v==='function'?v(k):k<v
     const cell=box(p,on?color:dim,x+unit*(k-(n-1)/2),y,.33,unit-Math.min(.014,unit*.17),stepHeight,.06)
     if(cmd&&cmd!=='pick'){
       const index=cmd==='level'?k+1:k
       active(cell,cmd+index,cmd==='switch'?'Switch '+(k+1):cmd==='mark'?(count?'Mark cell ':'Toggle group ')+(k+1):'Set '+(k+1)+'/'+n)
     }
     if(cmd==='switch'){
       // Each switch closes a branch to the live bus.
       box(cell,on?'!#fff3a0':'!#9688b9',0,on?.18:-.18,.57,.65,.28,.18)
       const wire=box(p,on?mint:dim,cell.position.x,y-stepHeight*.61,.308,.016,.094,.025)
       if(on)route.push(wire)
     }
     if(s.flow&&!done&&on&&j===2&&kind==='plus')charge.push(cell)
     if(on&&cmd!=='switch')box(cell,'!#caffe8',0,.34,.53,.82,.06,.07)
     if(count&&s.bits.has(k))box(cell,gold,0,0,.56,.6,.19,.12)
   }
   if(cmd==='pick')active(box(p,dim,x,y,.277,width,stepHeight,.016),'pick'+j,'Choose '+text)
   txt(sign,x-width/2-.126,y,.19,.211)
   txt(text,x+width/2+.352,y,.589,.258,highlight?'#ffe563':color.slice(1))
 }
 const a=y0-2*dy
 if(count){
   row(1,t.lit,t.n,blue,'',read,'mark')
   txt('MARKED',0,y0,1.12,.2,'#ffdf68')
 }else if(kind==='line'){
   const left=x-width/2
   box(p,mint,x,y0-dy*.66,.325,width,.026,.03)
   for(let k=0;k<=t.n;k++)box(p,mint,left+width*k/t.n,y0-dy*.66,.33,.015,.129,.035)
   box(p,gold,left+width*t.marker/t.n,y0-dy*.66,.363,.135,.135,.052).rotation.z=pi/4
   txt('0',left,y0,.19,.2);txt('1',left+width,y0,.19,.2)
 }else{
   const pick=kind==='compare'?'pick':null
   row(0,...rows[0],t.label==='Mirror circuit'?gold:blue,pick?'A':'',rows[0].join('/'),pick)
   if(kind==='times'){
     txt('1 group = '+rows[0][0]+'/'+t.n,0,y0-dy,w-.66,.226)
     row(2,k=>s.bits.has(k),rows[1][1],mint,'×',read,'mark')
   }else if(rows[1]){
     row(1,...rows[1],gold,pick?'B':kind==='plus'?'+':'−',rows[1].join('/'),pick)
     if(pick)txt(s.changed?['A','B'][s.pick]+'  →  '+read:'A  /  B',0,a,w-.68)
   }
 }
 if(split>=0){
   const d=(w-.47)/m.factors.length
   for(const k of m.factors)pulsing.push(button('×'+k,(k-3)*d,a,d-.035,'!#a59bff','factor'+k,'Multiply both numbers by '+k))
   txt('OUT  □/'+t.n,.41,bottom,1.09,.232,'#65ffe2')
 }else{
   if(circuit){
     row(2,k=>s.bits.has(k),t.n,mint,'ϟ',read,'switch')
     route.push(box(p,s.changed?mint:dim,x,a-stepHeight*.78,.316,width,.022,.034))
   }else if(!count&&!['times','compare'].includes(kind)){
     const drain=kind==='minus'
     const level=drain&&!s.changed?rows[0][0]:s.v
     row(2,level,t.n,mint,s.flow?'=':'→',drain&&!s.changed?level+'/'+t.n:read,'level')
     if(s.flow&&!done)flow=box(p,'!#ffffbd',x-width/2,a,.39,.052,stepHeight+.04,.026)
   }
   if(!done)button(m.submit,.415,bottom,.987,s.changed?gold:'!#a29cbc','submit')
 }
 if(!done)button('RESET',-.55,bottom,.735,'!#e59dbc','clear','Reset bars')
 else txt('ONLINE',0,bottom,1.18,.242,'#55ffaf')
 return time=>{
   for(const key of pulsing)key.position.z=.344+.015*(1+Math.sin(time*4))
   if(s.flow&&!done&&route.length){
     const next=Math.floor((performance.now()-s.flow)/560*route.length)
     route.forEach((wire,i)=>wire.material=mat(i<=next?gold:mint))
   }
   if(blink)blink.scale.y=stepHeight+.05+.027*(1+Math.sin(time*5))
   if(flow){
     const fraction=Math.min(1,(performance.now()-s.flow)/520)
     flow.position.x=x-width/2+fraction*width*s.v/t.n
     charge.forEach((cell,i)=>{cell.material=mat(i<s.v*fraction?mint:i<rows[0][0]?blue:gold)})
   }
 }
}
