import {energy} from './energy.js'
import {energyPanel} from './energyPanel.js'
import * as T from './assets/three.js'
import {group,box,plate,lump,tube,cyl,label,canvas,face,glow,pool,place,pi,tau,bake,mat,disposeTree} from './model.js'
import {display,grouped,switchStrip,submitLabel} from './missions.js'
const ink='#151325',iron='#473f68',trim='#a698be',aqua='!#42fff9',gold='!#ffd154',off='#28213e'
export const sites=[[-3.5,2.1,.35,'Solar array'],[4.13,-.4,-.49,'Battery'],[-1.72,-2.58,.31,'Power relay'],[9.45,-5.85,-1.2,'Signal beacon']]
export function station(world,i){
 const [x,z,angle,name]=sites[i],root=group(world,x,1.48,z)
 root.rotation.y=angle
 const shell=group(root),w=[3.26,2.42,3.3][i],h=[2.09,2.64,2.4][i]
 const main=['#ed8232','#1ba7b4','#de5179'][i]
 pool(world,'#240d34',x,.021,z,w*1.65,2.56,.95)
 pool(world,['#ff981e','#12ddff','#ff338c'][i],x,.026,z+.49,w*1.12,2,.4,true)
 for(let s of [-1,1]){
   let dx=s*(w/2-.38)
   plate(shell,ink,dx,-.89,0,.29,1.17,.41)
   box(shell,trim,dx,-1.1,.18,.15,.48,.11)
   plate(shell,iron,dx,-1.36,.06,.57,.26,1)
   for(let j=-1;j<=1;j++)box(shell,main,dx+.117*j,-1.34,.58,.058,.144,.03).rotation.z=-.36
 }
 plate(shell,ink,0,0,-.15,w+.09,h+.1,.58,.2)
 plate(shell,main,0,0,.072,w,h,.24,.17)
 plate(shell,iron,0,0,.182,w-.2,h-.22,.12,.12)
 plate(shell,ink,0,0,.242,w-.3,h-.32,.045)
 for(let s of [-1,1])for(let y of [-1,1]){
   let dx=s*(w/2-.19),dy=y*(h/2-.19)
   const bolt=cyl(shell,trim,dx,dy,.245,.052,.072,.052,6);bolt.rotation.x=pi/2
   box(shell,ink,dx,dy,.285,.063,.014,.01).rotation.z=.6
 }
 if(i===0){
   const mast=group(shell,-1.35,1,0)
   cyl(mast,iron,0,.3,0,.035,.83);lump(mast,'!#ff4061',0,.74,0,.076,.096,.076);glow(mast,'#ff3261',0,.74,0,.51)
   for(let j=0;j<3;j++)box(mast,trim,0,.58-j*.13,0,.39-j*.052,.035,.04)
 }
 if(i===1){
   for(let s of [-1,1]){
     cyl(shell,ink,.66*s,1.38,0,.23,.21)
     cyl(shell,trim,.66*s,1.49,0,.19,.11)
     tube(shell,main,[[s*.66,1.53,0],[s*1,1.79,-.1],[s*1.42,1.38,0],[s*1.4,.48,0],[s*1.1,.29,0]],.089)
     for(let j=0;j<6;j++)cyl(shell,ink,s*1.4,.63+j*.097,0,.11,.04)
   }
 }
 if(i===2){
   for(let s of [-1,1]){
    for(let j=0;j<7;j++)box(shell,iron,s*1.65,.63-j*.195,0,.29,.119,.58)
    tube(shell,trim,[[s*1.59,.65,.19],[s*1.8,.81,.19],[s*1.82,-.88,.19],[s*1.59,-1,.19]],.049)
   }
 }
 bake(shell)
 // The cabinet never moves to the inspection layer. Only the controls and a
 // recessed instrument face appear in the separate, raycastable close-up.
 const faceplate=group(root)
 plate(faceplate,ink,0,0,.15,w+.04,h+.04,.14,.16)
 plate(faceplate,main,0,0,.205,w,h,.07,.15)
 plate(faceplate,ink,0,0,.238,w-.12,h-.12,.048,.12)
 bake(faceplate)
 const lamp=box(root,'!#ff8535',0,h/2+.056,0,.91,.062,.21)
 const title=label(root,'0'+(i+1)+'  /  '+name.toUpperCase(),0,h/2-.285,.279,w-.66,.202)
 const scan=box(root,'!#ffff91',0,0,.49,.04,.04,.015)
 scan.visible=false
 let sweep=[],blink=0,demo=[],inserted=null,slide=0,clock=0,guide=null,chip=null
 const pointer=group(root)
 for(let s of [-1,1])box(pointer,gold,s*.04,0,0,.113,.037,.024).rotation.z=s*.73
 pointer.visible=false
 let animatePanel
 function animate(dt){
   animatePanel?.(clock)
   clock+=dt
   if(chip&&chip.visible){
     chip.position.z+=dt*1.23;chip.rotation.z+=dt*3
     chip.position.y-=dt*1.21;chip.scale.multiplyScalar(Math.exp(-4*dt))
     if(chip.scale.x<.18)chip.visible=false
   }
   if(sweep.length)guide=sweep[Math.floor(clock*3)%sweep.length]
   if(guide){
     pointer.position.set(guide.position.x,guide.position.y+(guide.userData.cmd.startsWith('cell')?.445:.18)+.039*Math.sin(clock*6),.56)
     pointer.visible=true
   }
   if(slide>0){
     slide=Math.max(0,slide-dt*2.9)
     inserted.position.z=.313+slide*slide*.71
     inserted.rotation.x=-slide*.48
   }
   if(blink<=0||!demo.length){scan.visible=false;return}
   blink=Math.max(0,blink-dt)
   const index=Math.floor((1-blink/3)*demo.length)%demo.length
   const part=demo[index]
   scan.position.set(part.position.x,part.position.y,.487)
   scan.scale.set(i===1&&part.userData.text==='Set level'?1.19:.078,.046,.012);scan.visible=true
 }
 function teach(){blink=3}
 const controls=group(root),screen=group(root),parts=[]
 function active(obj,cmd,text){obj.userData={cmd,text};parts.push(obj);return obj}
 function button(str,dx,dy,bw,col,cmd,detail=str){
   let pad=active(plate(controls,col,dx,dy,.344,bw,.308,.139,.05),cmd,detail)
   label(pad,str,0,0,.073,bw-.054,.234,'#14142b',col.slice(1),'bold 72px monospace')
   return pad
 }
 function rails(t,y,width){
   const bars=t.refs||[]
   let size=width/Math.max(bars.length,1)
   bars.forEach(([v,n],j)=>{
     const x=(j-(bars.length-1)/2)*size,step=(size-.095)/n
     const model=t.skill==='parts'||t.skill==='model'
     for(let k=0;k<n;k++){
       const part=box(controls,k<v?(model?'!#238fff':gold):iron,x+(k-(n-1)/2)*step,y,.303,step*.92,model||t.label==='Intake'?.24:.095,.05)
       if(model)demo.push(part)
     }
     if(!model&&t.label!=='Intake')label(controls,v+'/'+n,x,y+.126,.334,Math.min(.59,size*.96),.155,'#ffda78')
   })
   if(t.marker!=null){
     const len=width-.43
     box(controls,trim,0,y+.056,.32,len,.018,.03)
     for(let k=0;k<=t.n;k++)box(controls,trim,len*(k/t.n-.5),y+.056,.32,.018,.119,.03)
     for(let k of [0,1])label(controls,''+k,(k-.5)*(len+.22),y+.055,.34,.16,.18)
     box(controls,gold,len*(t.marker/t.n-.5),y+.056,.36,.119,.119,.06).rotation.z=pi/4
   }
 }
 function build(t,state,done=false){
   sweep=[];guide=chip=null;pointer.visible=false;disposeTree(controls);parts.length=0;demo=[];slide=blink=0;scan.visible=false
   lamp.material=mat(done?aqua:'!#ff8535')
   animatePanel=null
   title.visible=true
   const m=energy(t,state)
   if(m){
     disposeTree(screen)
     if(m.math||m.kind==='equiv'||m.kind==='times'){
       title.visible=false
       const problem=m.kind==='times'?m.rows[1].join('/')+' of '+m.rows[0].join('/'):
         m.rows.map(r=>r.join('/')).join(m.kind==='plus'?' + ':' − ')
       label(screen,problem+' = '+(state.flow?state.v:'?')+'/'+t.n,0,h/2-.285,.287,w-.58,.231,'#fff3ab','#14102c','bold 77px monospace')
     }
     animatePanel=energyPanel(t,state,m,{controls,button,active,w,h,done})
     return
   }
   const bottom=-h/2+(i===2?.365:.416)
   const strip=switchStrip(t),keypad=!strip&&['console','read','packs'].includes(t.kind)
   const bank=t.kind==='bank'||t.kind==='relay'
   const bw=w-.52
   if(!done&&t.kind!=='install'){
     const name=submitLabel(t)
     const submit=button(name,keypad&&i===1?-.085:0,bottom,i===1?.72:1.03,state.changed?gold:'!#9487a6','submit')
     if(keypad)button('DEL',-w/2+.52,bottom,.49,'!#ff9972','clear','Clear reading')
     if(t.kind==='tank')button('0',-.753,bottom,.345,'!#ff9872','empty','Empty tank')
     if(state.changed)glow(submit,'#ffb437',0,0,-.036,1.41,.14)
   }
   if(strip){
     const spare=t.kind==='replace'
     if(!spare)rails(t,.318,bw)
     const step=bw/t.n
     for(let k=0;k<t.n;k++){
       const x=(k-(t.n-1)/2)*step,lit=state.bits.has(k)
       const knob=active(plate(controls,lit?aqua:iron,x,-.058,.327,step*.9,.287,.1,.036),'bit'+k,spare?'Select spare':'Light jump')
       if(spare){
         plate(knob,ink,0,0,.062,step*.54,.177,.039,.02)
         box(knob,lit?gold:trim,0,0,.091,step*.37,.133,.023)
         box(knob,trim,step*.305,0,.072,.035,.075,.02)
       }else{
         box(knob,lit?ink:trim,0,lit?.057:-.057,.058,step*.65,.088,.048)
         demo.push(knob)
       }
     }
   }
   if(keypad){
     const y=bottom+.38,step=bw/(i===1?5:10)
     for(let j=0;j<10;j++){
       const k=(j+1)%10,x=i===1?(j%5-2)*step:(j-4.5)*step
       const key=active(plate(controls,'#695d9c',x,y+(i===1&&j<5?.31:0),.32,step*.89,.257,.11,.035),'num'+k,'Enter '+k)
       label(key,String(k),0,0,.06,step*.78,.21,'#ffffff','#332851','bold 82px monospace')
     }
     if(t.refs||t.marker)rails(t,h/2-(i===0&&t.lit ? .69 : .85),bw)
     if(!t.lit&&!t.marker&&!t.refs){
       const expr=t.source.split(' =')[0]
       label(controls,expr,0,.32,.325,bw*.86,.31,'#ffda78')
     }
   }
   if(i===0&&!bank&&t.lit!=null&&!t.marker&&(!t.refs||t.label==='Solar boost'&&t.refs.length===1)){
     const repair=['replace','install'].includes(t.kind)
     const aux=t.refs?.length,ht=aux?.21:t.kind==='install'?.78:.436
     for(let k=0;k<t.n;k++){
       const dx=bw/t.n,live=k<t.lit||state.fitted.has(k)||done
       const empty=!live&&state.removed?.has(k)
       const cell=active(plate(controls,empty?ink:live?'#226ae5':'#472341',(k-(t.n-1)/2)*dx,aux?.171:t.kind==='install'?.11:.31,.313,dx-.042,ht,.1,.034),'cell'+k,repair?'Repair cell':'Mark cell')
       demo.push(cell)
       if((t.kind==='install'&&live)||t.kind==='replace')parts.pop()
       if(!live&&t.kind==='install'){
         if(!guide||empty)guide=cell
         cell.userData.text=empty?'Snap in a spare':'Pull out cracked cell'
       }
       if(empty){
         for(const s of [-1,1]){
           box(cell,gold,0,s*.32,.058,dx*.64,.045,.011)
           box(cell,trim,dx*s*.33,0,.057,.024,.63,.011)
         }
         box(cell,aqua,0,0,.07,.145,.043,.014)
         box(cell,aqua,0,0,.07,.043,.145,.014)
         if(state.lastPull===k){
           chip=plate(controls,'#7c264d',cell.position.x,.11,.439,dx-.065,.71,.08)
           tube(chip,'!#ff8c36',[[0,.31,.045],[.06,0,.045],[-.06,-.22,.045]],.018,4)
         }
         continue
       }
       if(!done&&state.lastFit===k){inserted=cell;slide=1}
       box(cell,live?aqua:'!#ff7933',0,-ht*.36,.055,dx*.66,.028,.009)
       if(!live&&repair)tube(cell,'!#ff8841',[[-dx*.19,ht*.45,.06],[.03,ht*.12,.06],[-.037,-ht*.05,.06],[dx*.17,-ht*.35,.06]],.018,6)
       if(live){
        const bolt=box(cell,'!#c3ffff',0,.011,.06,Math.min(.078,ht*.35),Math.min(.078,ht*.35),.008)
        bolt.rotation.z=pi/4
       }
       if(state.marked.has(k)&&!done)lump(cell,gold,0,0,.105,.068,.068,.04)
     }
   }
   if(t.kind==='tank'||t.kind==='split'){
     rails(t,.643,1.93)
     const split=t.kind==='split'
     const n=split?Math.max(state.v,1):t.n,ht=t.refs||t.marker?.865:split?.79:1.18
     const y=ht/2+(split?.04:-.355)
     if(split)for(let j=1;j<=6;j++){
       const key=active(plate(controls,state.changed&&state.v===j?aqua:trim,(j-3.5)*.307,-.209,.336,.274,.256,.084,.045),'cut'+j,'Set divisions')
       label(key,String(j),0,0,.045,.214,.195,'#171124',state.changed&&state.v===j?'#4fffea':'#c2b2e6')
     }
     for(let s of [-1,1])cyl(controls,trim,s*.69,y,.34,.055,ht+.07)
     for(let k=0;k<n;k++){
       const dy=ht/n
       const band=plate(controls,split?'!#30608b':k<state.v?aqua:'!#302845',0,y+(k-(n-1)/2)*dy,.32,1.25,dy*.86,.17,.023)
       box(band,'!#dfffff',-.49,0,.087,.045,dy*.75,.009)
       demo.push(band)
       if(k<state.v&&!split)box(band,'!#b2ffff',0,dy*.32,.089,1.2,dy*.12,.01)
       if(!split)active(band,'band'+(k+1),'Set level')
       box(controls,trim,.802,band.position.y,.316,.089,.02,.04)
     }
     if(!split&&state.v)glow(controls,'#00fff0',0,-.35+ht*state.v/n/2,.46,1.6,.23)
   }
   if(bank){
     rails(t,.504,2.77)
     const many=t.rows>1,ht=many?h-(t.refs?.length?1.65:1.38):.52,dy=ht/t.rows,dx=(bw-(many?.3:0))/t.n
     for(let j=0;j<t.rows;j++){
       const center=i===0 ? .123 : i===1 ? .21 : many&&t.refs?.length ? -.044 : .078
       const y=center+((t.rows-1)/2-j)*dy
       if(many){
         const o=active(plate(controls,gold,-bw/2+.1,y,.326,.195,dy*.84,.1,.022),'row'+j,'Switch whole row')
         label(o,'▶',0,0,.057,.143,dy*.73,'#291138','#ffda4e')
       }
       for(let k=0;k<t.n;k++){
        const id=j*t.n+k,on=state.bits.has(id)
        const bit=active(plate(controls,on?aqua:iron,dx*(k-(t.n-1)/2)+(many?.15:0),y,.346,dx*.88,dy*.8,.104,Math.min(.036,dy*.16)),'bit'+id,'Toggle cell')
        demo.push(bit)
        box(bit,on?'#07576d':'#b6abc9',0,(on?1:-1)*dy*.18,.076,dx*.59,dy*.218,.066)
       }
     }
   }
   if(!done&&t.kind!=='install'){
     if(state.changed)guide=parts.find(p=>p.userData.cmd==='submit')
     else sweep=parts.filter(p=>/^(num|bit|cut|band)/.test(p.userData.cmd))
   }
   disposeTree(screen)
   const y=keypad?bottom+.02:i===0?-.333:-.533
   let read=done?'ONLINE':t.kind==='install'?(t.n-t.lit-state.fitted.size)+' LEFT':display(t,state.v)
   if(bank&&!done&&!grouped(t,state.bits))read=state.v+'/'+t.n
   if(keypad&&!state.changed&&!done)read=t.denominator?'1/_':t.integer?'_':'_/'+t.n
   if(t.kind==='install'&&!done)label(screen,read,0,-.726,.399,1.19,.16,'#ffcd52')
   else label(screen,read,keypad&&!done?w/2-(i===1?.575:.73):0,y,.399,keypad&&!done?(i===1?.522:.82):1.47,keypad?.211:.192,done?'#55ffaf':'#bffeff')

 }
 return {root,parts,build(t,state,done){
   build(t,state,done)
   root.traverse(obj=>obj.layers.set(i+1))
   shell.traverse(obj=>obj.layers.set(0))
   faceplate.traverse(obj=>obj.layers.set(i+4))
 },w,h,title,teach,animate}
}
