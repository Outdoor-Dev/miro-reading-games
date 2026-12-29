import {action} from './stationActions.js'
import {focusTasks} from './missions.js'
import {scaffold} from './scaffolds.js'
import {reasoning} from './instructions.js'
import {energy} from './energy.js'

export const stations=['Security circuit','Radar array','Equipment vault','Badge printer']
export const comms={
 beacon:'The military took our UFO gear! They’re holding our pilot inside the base.',
 start:'Find the blue security circuit. It controls the first door.',
 radar:'The door is open! Set the green radar to hide us from the cameras.',
 vault:'Cameras offline! Find the orange vault and release the flight core.',
 take:'The vault is open. Grab the glowing flight core.',
 card:'Core secured! Find the purple printer and make a clearance card.',
 grab:'Take the card from the printer.',
 exit:'Get to the striped exit. Our pilot is in the lab!',
 star:'Secret star collected!',
 circuit:'Each contact is one equal part. Tap the last contact you need, then connect.',
 sweep:'Each slice is one equal part. Tap the last slice clockwise, then scan.',
 rack:'Each rod holds one equal part. Tap rods to load them, then release.',
 stamp:'Each hole is one equal part. Tap to punch or undo. Then print.',
 mixed:'Set the number of whole rows. Then mark the extra pieces below.',
 bundles:'Load bundles of ten and single units. Tap a bundle or unit again to remove it.',
 compare:'Choose the signal that matches the question. Then confirm.',
}
export const arrivals=[
 'My whiskers are tingling. Our pilot’s gear is in there! Let’s sneak in.',
 'That’s the vault on my scanner! Let’s get our pilot’s gear back.',
 'They locked up our pilot’s gear! Time to go full ninja squirrel!'
]
export const detected=[
 'Busted! Paws on the ground. Run!',
 'They spotted us! My scanner says run!',
 'They see us! Snack break canceled. Run!'
]
// Six decisions per room. The second vault and printer steps power the
// actuator and encode the badge after their hardware checks.
const wing=[
 ['Security circuit',0],['Radar array',1],['Vault lock',2],['Core stabilizer',2],['Badge printer',3],['Clearance seal',3]
]
export function facilityTasks(grade,set,skill,bank,options,layout=wing,start=5){
 const pool=Object.keys(options).filter(k=>k!=='mix')
 return layout.map(([label,site],i)=>{
   const row=i+start
   const k=skill==='mix'?pool[(row+set)%pool.length]:skill
   const [t]=focusTasks([],k,[bank[row]])
   const task={...t,site,label,base:true,number:i+1,objective:options[k],grade}
   if(grade===2)task.shape=['disk','block','bar'][(i+set)%3]
   if(grade===3&&k==='compare'&&i%2){
     const d=[2,3,4][(set+i)%3]
     const refs=[[1,d],[1,d*2]],small=(row+set)%4<2
     if((i+set)%3===1)refs.reverse()
     const source='Which is '+(small?'smaller':'larger')+'? '+refs.map(f=>f.join('/')).join(' or ')
     Object.assign(task,{refs,n:d*2,value:small?1:2,source,instruction:source.replace('? ', ', ')+'?'})
   }
   if(grade===4&&k==='equiv'&&i%2){
     const u=2+(row+set*3)%7
     Object.assign(task,{refs:[[u*10,100]],n:10,value:u,reverse:true,instruction:'Group '+u*10+' hundredths into tenths. How many tenths?'})
   }
   if(grade===4&&k==='plus'&&i%2){
     const d=[6,8,10][(i+set)%3],a=1+set,b=1+(row+set)%3
     Object.assign(task,{n:d,splitSum:true,instruction:'Build '+(a+b)+'/'+d+' in two parts. One is '+a+'/'+d+'. How much is missing?',value:b})
     task.refs=[[a+b,d],[a,d]]
   }
   if(grade===5&&k==='mixed'&&i%2){
     const n=[4,6,8][(i+set)%3],x=1+(row+set)%2,b=2+(i+set)%2,y=1+Math.floor(row/2)%2
     Object.assign(task,{n,rows:6,mixedSum:true,value:(x+y+1)*n+b-1,refs:[[n-1,n],[b,n]],instruction:'Add '+x+' '+(n-1)+'/'+n+' and '+y+' '+b+'/'+n+'. Regroup the pieces.'})
   }
   return task
 })
}
export function method(t){
 if(t.choices)return 'choice'
 if(t.skill==='compare')return 'compare'
 if(t.skill==='divide'||t.n>24||t.n>12&&t.site===1)return 'bundles'
 return ['circuit','sweep','rack','stamp'][t.site]
}
export function controls(t){
 if(t.choices)return ['Tap a model, then confirm.']
 return [...(t.rows>1?[comms.mixed]:[]),action(t,method(t))?.help||comms[method(t)]]
}
export function baseLines(t){
 if(t.plan)return [t.instruction,t.plan.idea,...controls(t)]
 const plan=scaffold(t),m=energy(t)
 // The station has no converter sub-step or multiplication grid.
 const strategy=t.reverse||t.splitSum||t.mixedSum||t.grade===3&&t.skill==="equiv"||t.grade===4&&t.skill==="compare"?plan.idea:t.skill==='times'?plan.move:m?.split>=0?plan.idea:reasoning(t,m)||plan.idea
 return [t.instruction,strategy,...controls(t)].filter(Boolean)
}

// Responses are expressed in the original bank's exact units. No implicit submissions.
export function adjustBase(t,s,cmd){
 const [key,num]=cmd.split(':')
 const j=Number(num)
 const mixed=t.rows>1
 const toggle=bit=>s.bits.has(bit)?s.bits.delete(bit):s.bits.add(bit)
 if(key==='reset'){s.bits.clear();s.pick=null;s.wholes=null;s.extra=0;s.v=0}
 else if(!Number.isInteger(j)||j<0)return false
 else if(t.choices){
   if(key!=='choice'||j>=t.choices.length)return false
   s.pick=j;s.v=j+1
 }
 else if(key==='signal'&&method(t)==='compare'&&j<2){
   const [x,y]=t.refs[j]
   s.pick=j;s.v=x*t.n/y
 }else if(key==='whole'&&mixed&&j<=5){
   s.wholes=j;s.v=j*t.n+(s.extra||0)
 }else if(key==='bundle'&&method(t)==='bundles'&&j<20){
   toggle(j);s.v=[...s.bits].reduce((sum,i)=>sum+(i<11?10:1),0)
 }else if(key==='unit'&&j<t.n&&!['compare','bundles'].includes(method(t))){
   if(t.site<2){
     s.bits=new Set(Array.from({length:j+1},(_,k)=>k))
   }else toggle(j)
   s.extra=s.bits.size;s.v=(s.wholes||0)*t.n+s.extra
 }else return false
 s.changed=s.v>0
 return true
}
