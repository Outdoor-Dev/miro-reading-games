import {deliberate} from '../crash/deliberate.js'
import {adventure} from './adventure.js'
const {depthLabel,model}=adventure.assessment
export function consolePanel(root){
 const reset=deliberate(root)
 return (q,g,level,index,title,verb,submit,preview)=>{
  reset()
  let selected=null
  root.innerHTML='<header><span></span><output>—</output></header><div class="meter"></div><div class="wires"></div><footer><button data-set="submit" disabled></button></footer>'
  root.querySelector('header span').textContent=title
  const meter=root.querySelector('.meter'),wires=root.querySelector('.wires'),commit=root.querySelector('footer button')
  const mode=q.depth?'depth':q.options[0].includes('→')?'order':['channel','chart','reel','sync'][level]
  root.dataset.mechanism=mode
  commit.textContent=verb+'  ›'
  function pick(value,num){
   selected=value
   root.querySelector('output').textContent=value
   meter.replaceChildren()
   for(const digits of model(value)){
    const row=document.createElement('div')
    for(const [v,unit] of digits){
     const cell=document.createElement('div')
     cell.innerHTML='<small>× '+unit+'</small><b>'+v+'</b><i style="--load:'+v*10+'%"></i>'
     row.append(cell)
    }
    meter.append(row)
   }
   commit.disabled=false;preview(num)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)meter.animate([{opacity:.63,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:170})
  }
  meter.innerHTML='<div class="sonogram"><i></i></div><p></p>'
  meter.lastChild.textContent=({depth:'Slide the depth gauge, then fine-tune.',order:'Select a sequence to check its place values.',channel:'Choose a signal. Check the digits, then confirm.',chart:'Pick a reading to mark on the reef chart.',reel:'Select a drum to connect the tow line.',sync:'Choose a time dial to sync.'})[mode]
  if(q.depth){
   wires.innerHTML='<button aria-label="Decrease depth">−</button><input type="range" aria-label="Depth" min="0" max="100" value="0"><button aria-label="Increase depth">+</button>'
   const input=wires.querySelector('input')
   const set=()=>pick(depthLabel(g,input.value),input.value/100)
   input.oninput=set
   wires.firstChild.onclick=()=>{input.stepDown();set()}
   wires.lastChild.onclick=()=>{input.stepUp();set()}
  }else{
   wires.classList.toggle('order',q.options[0].includes('→'))
   q.options.forEach((v,i)=>{
    const b=document.createElement('button')
    b.type='button';b.textContent=v;b.setAttribute('aria-pressed','false')
    b.onclick=()=>{
     for(const a of wires.children)a.setAttribute('aria-pressed',String(a===b))
     pick(v,(i+1)/4)
    }
    wires.append(b)
   })
  }
  commit.onclick=()=>{if(selected!==null&&!commit.disabled){commit.disabled=true;submit(selected)}}
 }
}
