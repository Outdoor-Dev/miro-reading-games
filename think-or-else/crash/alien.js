// The same three breakaway parts as the original Area 51 pilot.
import {group,oval,cord,link,star,badge,ink,pink,aqua,gold,bolt} from './figures.js'
import * as T from './assets/three.js'
export function alien(){
 const root=new T.Group(),body=group(root,-.32,1.2),head=group(body,0,.6),lime='#299977',suit='#3a395c'
 const pieces=[],eyes=[]
 oval(body,suit,0,-.31,0,.46,.53,.37)
 oval(body,ink,0,-.544,0,.453,.117,.364)
 badge(body,gold,0,-.255,.374,bolt).scale.setScalar(1.23)
 oval(body,aqua,0,.065,0,.452,.132,.384)
 const skull=new T.IcosahedronGeometry(.72,2)
 const pos=skull.attributes.position
 for(let j=0;j<pos.count;j++){
   const y=pos.getY(j)
   pos.setXYZ(j,pos.getX(j)*(1.08+.59*y),y*.93,pos.getZ(j)*.82)
 }
 skull.computeVertexNormals()
 const cranium=oval(head,lime,0,0,0,1);cranium.geometry=cranium.children[0].geometry=skull
 badge(body,'#142142',0,-.4,.375,[[-.32,.23],[0,.07],[.32,.23],[.22,-.16],[-.21,-.16]])
 for(let j=0;j<3;j++)link(body,'#9aa8ae',.012,[-.32+j*.05,-.32,.37],[-.26+j*.05,-.41,.37])

 for(const d of [-1,1]){
   const eye=group(head,.33*d,.012,.522)
   badge(head,'#135559',d*.4,.14,0,[[0,.16],[d*.65,.32],[d*.32,-.23],[0,-.32]],.13)
   badge(eye,ink,0,.08,.105,[[-.24*d,.05],[.24*d,.16],[.27*d,.25],[-.15*d,.18]])
   eye.rotation.z=d*.34;eye.rotation.y=.46*d;eyes.push(eye)
   oval(eye,ink,0,0,0,.252,.154,.081)
   oval(eye,'#acff18',0,0,.075,.13,.112,.04,false)
   oval(eye,ink,0,0,.11,.032,.11,.018,false)
   oval(eye,'#ffffff',-.029,.058,.14,.055,.069,.038,false)
   const feeler=group(head,d*.307,.473)
   cord(feeler,ink,.032,[[0,0,0],[d*.145,.242,0],[d*.218,.353,0]])
   oval(feeler,aqua,d*.218,.353,0,.065,.134,.063)
   const arm=group(body,.372*d,-.151,0)
   link(arm,suit,.142,[0,0,0],[.256*d,-.137,0])
   oval(arm,aqua,.262*d,-.106,.02,.077,.152,.133)
   oval(arm,lime,.417*d,-.073,.012,.14,.141,.091)
   for(let i=-1;i<=1;i++)link(arm,lime,.047,[.42*d,-.07,.01],[(.602+i*.057)*d,.076-i*.121,.05])
   link(body,suit,.145,[d*.199,-.604,0],[d*.237,-.889,.036])
   const boot=group(body,.24*d,-.888,0)
   oval(boot,ink,d*.063,-.03,.113,.206,.128,.262)
   oval(boot,gold,d*.063,-.112,.113,.211,.044,.248)
   if(d===1)pieces.push(arm,feeler,boot)
 }
 const smile=cord(head,ink,.022,[[-.166,-.208,.544],[-.045,-.288,.514],[.071,-.285,.513],[.204,-.184,.531]])
 const mouth=oval(head,'#350e47',0,-.238,.548,.105,.116,.036,false)
 const origins=pieces.map(p=>p.position.clone())
 const splash=group(root)
 const droplets=Array.from({length:13},(_,i)=>oval(splash,'#c3ff17',0,0,0,.046+i%3*.013,.037,.043,false))
 const sparks=Array.from({length:7},()=>star(root,'#fff25e',0,0,0,.09))
 const clamp=x=>Math.max(0,Math.min(1,x))
 return {root,parts:['arm','antenna','boot'],pose(index,good,t,lost=[]){
   const k=good?1-clamp(t*2.5):1-(1-clamp(t*2.9))**3
   const wind=t<0?Math.sin(clamp((t+.39)/.39)*Math.PI):0
   const bounce=Math.sin(clamp((t-(good?.39:0))*2.15)*Math.PI)
   body.position.y=1.2-wind*.13+(good?.31:.08)*bounce
   body.rotation.z=k*.125+bounce*.14-wind*.22
   head.rotation.z=-k*.18+.1*Math.sin(t*6)
   body.scale.set(1-bounce*.07+wind*.14,1+bounce*.04-wind*.16,1)
   eyes[0].scale.y=1-wind*.74
   mouth.visible=!good&&t>=0&&t<.45;smile.visible=!mouth.visible
   eyes[1].scale.y=1-.89*Math.sin(clamp((t-.48)*3.8)*Math.PI)
   pieces.forEach((p,j)=>{
     p.visible=good||!lost.includes(j)||index===j&&t<.54
     p.scale.setScalar(good&&lost.includes(j)?Math.max(.01,Math.min(1,t*3))+.28*Math.sin(Math.PI*clamp((t-.29)*3.8)):1)
     p.position.copy(origins[j]);p.rotation.z=0
     if(index===j){
       p.position.x+=k*[1.13,1.23,1.16][j]
       p.position.y+=k*[.19,-.24,.37][j]+.27*Math.sin(k*Math.PI)
       p.rotation.z=-k*Math.PI*1.78-(good?0:clamp(t*2)*1.5)
     }
   })
   splash.position.set(.085,[1.03,2.22,.36][index],.27)
   splash.visible=!good
   const q=clamp(t*1.36)
   droplets.forEach((o,j)=>{
     o.position.set(q*(.48+(j*11%13)*.082),q*((j%7)*.234-.16)-.89*q*q,.04*j)
     o.scale.set(.055+j%3*.015,.035,.04).multiplyScalar(Math.sin(q*Math.PI))
     o.visible=q>0&&q<1;o.rotation.z=.84-j%4*.31-q
   })
   sparks.forEach((o,j)=>{
     const a=j*6.28/7+t,r=.87+bounce*.32
     o.visible=good&&t>.37&&t<1.22
     o.position.set(-.22+r*Math.cos(a),1.52+r*Math.sin(a),.47)
     o.scale.setScalar(.01+Math.abs(Math.sin((t-.37)*3.7)));o.rotation.z=t*4
   })
 }}
}
