// Eight curling tentacles. The loose arm travels in stage space before the ink arrives.
import {group,oval,cord,badge,ink,cream,gold,aqua} from '../crash/figures.js'
import * as T from '../crash/assets/three.js'
export function octopus(){
 const root=new T.Group(),body=group(root,-.12,1.42),head=group(body,0,.34)
 const red='#fb385b',orange='#ff7044',rose='#bc1d6a',lilac='#ffaccb'
 oval(head,red,0,.06,0,.84,.88,.74)
 oval(head,orange,0,.17,.05,.795,.8,.7,false)
 oval(head,red,0,-.29,0,.92,.54,.71)
 for(let i=0;i<7;i++)oval(head,i%2?gold:rose,(i-3)*.16,.64+.1*Math.cos(i*1.8),.44,.08,.09,.09,false)
 const eyes=[]
 for(const s of [-1,1]){
  const eye=group(head,s*.37,.01,.59)
  oval(eye,cream,0,0,0,.345,.39,.17)
  oval(eye,'#472480',-s*.035,0,.133,.211,.264,.08)
  oval(eye,ink,-s*.04,.015,.18,.176,.22,.08)
  oval(eye,'white',-.088,.108,.25,.067)
  oval(eye,aqua,.042,-.076,.25,.038)
  const brow=group(head,s*.39,.415,.72)
  cord(brow,ink,.052,[[-.21,-.035,0],[0,.04,0],[.2,-.02,0]])
  eyes.push({eye,brow,s})
  oval(head,'#ff9a75',s*.64,-.327,.5,.14,.06,.054,false)
 }
 const mouth=group(head,0,-.44,.66)
 oval(mouth,'#781444',0,0,0,.22,.17,.064)
 oval(mouth,lilac,0,-.08,.05,.14,.07,.03,false)
 cord(mouth,cream,.033,[[-.13,.081,.06],[0,.06,.08],[.13,.081,.06]])
 // Jaunty sailor cap
 const hat=group(head,-.28,.81,.04);hat.rotation.z=.28
 oval(hat,'#15305a',0,0,0,.53,.145,.5)
 oval(hat,cream,0,.15,-.03,.5,.208,.44)
 oval(hat,'#286b91',0,.042,.017,.49,.1,.45)
 oval(hat,gold,0,.105,.453,.11,.12,.052)
 const arms=[]
 for(let i=0;i<8;i++){
  const s=i%2?-1:1,k=i>>1
  const arm=group(body,s*(.55-.136*k),-.09-k*.06,(k-1)*.19)
  const a=arm.position.clone(),joints=[]
  const path=new T.CatmullRomCurve3([new T.Vector3(),new T.Vector3(s*(.52-.12*k),-.46,.07),new T.Vector3(s*(1.06-.2*k),.04-.29*k,.17),new T.Vector3(s*(.87-.24*k),.38-.43*k,.24)])
  let parent=arm,prev=new T.Vector3()
  for(let j=0;j<12;j++){
   const v=path.getPoint((j+1)/12),delta=v.clone().sub(prev),w=.195-.011*j
   const next=group(parent,...prev.toArray().map(()=>0))
   const l=oval(next,k<2?orange:red,...delta.clone().multiplyScalar(.5).toArray(),w,w+delta.length()*.31,w,j%4===0)
   l.rotation.z=-Math.atan2(delta.x,delta.y)
   if(j%2===1)oval(next,lilac,0,-.022,w*.93,w*.48,w*.37,w*.23,false)
   parent=group(next,...delta.toArray());prev=v;joints.push(next)
  }
  arms.push({arm,a,joints,s})
 }
 return {parts:['tentacle'],root,pose(_,good,t){
  const ease=v=>Math.min(1,Math.max(0,v)),u=ease(good?t/.66:t/.67)
  const kick=good?Math.sin(Math.PI*u):Math.sin(Math.PI*ease((t+.39)/.39))
  body.scale.set(1+kick*.096,1-kick*.17,1)
  body.position.y=1.42+(good?.32*Math.sin(t*Math.PI*2.5)*Math.exp(-t):-.17*kick)
  head.rotation.z=good?.2*Math.sin(t*9):t<0?kick*.2:-.17
  hat.position.y=.81+Math.sin(u*Math.PI)*.35
  for(const {eye,brow,s} of eyes){
   brow.rotation.z=s*(good?-.32:t<0?.35:-.42)
   eye.scale.y=good&&t>.65&&t<.88?.17:t<0?1-.48*kick:1
   eye.rotation.z=s*.08
  }
  mouth.scale.set(good?1.28:.78,good?.96:t<0?.55:1.18,1)
  for(const [i,{arm,a,joints,s}] of arms.entries()){
   arm.position.copy(a);arm.visible=true;arm.rotation.z=.09*Math.sin(t*5+i)
   joints.forEach((o,j)=>o.rotation.z=.046*Math.sin(6*t+i+j*.41))
   if(!i){
    if(good){
     const grow=ease(t/.51)
     arm.scale.setScalar(.001+grow+.28*Math.sin(grow*Math.PI))
     arm.rotation.z=1.6*(1-grow)+.36*Math.sin(t*9)
    }else{
     arm.scale.setScalar(1);arm.visible=t<.77
     if(t>=0){arm.position.x+=u*1.72;arm.position.y+=Math.sin(u*Math.PI)*.93-u*.18;arm.rotation.z=u*4.5}
    }
   }
  }
 }}
}
