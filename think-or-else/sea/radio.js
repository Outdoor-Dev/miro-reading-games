import {pickups,familyLength} from '../crash/pickups.js'
// One voice at a time, including manual replay. Never choose a speaker based
// on what has downloaded. Missing data leaves the matching caption in place.
import {sizes,takes} from './speech/index.js'

export function source(actor,line){
 if(pickups[actor][line]){
  const [start,size]=pickups[actor][line]
  return {url:'../crash/assets/family.bin',start,size,length:familyLength,gain:1}
 }
 const entry=takes[actor][line]
 if(entry){
  const [id,start,size,gain]=entry,[length,version]=sizes[id]
  return {url:'./speech/'+id+'.bin?v='+version,start,size,length,gain}
 }
}

export function channel({cast,context,muted,active,caption}){
 const files=new Map(),buffers=new Map(),presented=new WeakSet()
 let token=0,node=null,timer,requested=false,current=null,objective=[],queue=[],done
 const cue=(text,actor=cast())=>({text,actor})
 function fetchBank({url,length}){
  if(!files.has(url)){
   if(files.size>=7)files.delete(files.keys().next().value)
   const job=fetch(url).then(async r=>{
    if(!r.ok)throw Error(url)
    const data=await r.arrayBuffer()
    if(data.byteLength!==length)throw Error('Incomplete '+url)
    return data
   }).catch(()=>{files.delete(url);return null})
   files.set(url,job)
  }
  return files.get(url)
 }
 function decode(ctx,{actor,text}){
  const key=actor+'|'+text
  if(!buffers.has(key)){
   const src=source(actor,text)
   if(!src)return Promise.resolve(null)
   if(buffers.size>=16)buffers.delete(buffers.keys().next().value)
   buffers.set(key,fetchBank(src).then(async bytes=>{
    if(!bytes)throw Error(src.url)
    const buffer=await ctx.decodeAudioData(bytes.slice(src.start,src.start+src.size))
    if(src.gain!==1)for(let i=0;i<buffer.numberOfChannels;i++){
     const data=buffer.getChannelData(i)
     for(let j=0;j<data.length;j++)data[j]*=src.gain
    }
    return buffer
   }).catch(()=>{buffers.delete(key);return null}))
  }
  return buffers.get(key)
 }
 function clear(){
  token++;clearTimeout(timer)
  if(node){node.onended=null;node.stop();node.disconnect();node=null}
  current=null;queue=[];done=null;active(false);requested=false
 }
 async function run(){
  const seq=++token
  current=queue.shift()
  if(!current||muted()&&!requested){const end=done;clear();end?.();return}
  const ctx=context()
  if(ctx?.state==='suspended')await ctx.resume().catch(()=>{})
  if(token!==seq)return
  const buffer=ctx?.state==='running'&&await decode(ctx,current)
  if(token!==seq)return
  if(!buffer){run();return}
  node=ctx.createBufferSource()
  node.buffer=buffer;node.connect(ctx.destination)
  node.onended=()=>{
   if(token!==seq)return
   node.disconnect();node=null;active(false)
   timer=setTimeout(run,65)
  }
  node.start(ctx.currentTime+.065)
  timer=setTimeout(()=>{if(seq===token){active(true);caption(current.text,current.actor)}},65)
  if(queue.length)decode(ctx,queue[0])
 }
 function play(list,end,manual=false){
  clear();requested=manual;queue=list.slice();done=end;run()
 }
 return {
  clear,mute:clear,pause:clear,resume(){},
  get speaking(){return !!node},
  get busy(){return !!current},
  get currentLine(){return current?.text},
  preload(text){const src=source(cast(),text);if(src)fetchBank(src)},
  playHint(lines,end,manual){play(lines.map(t=>cue(t)),end,manual)},
  set(lines,{after,quiet}={}){
   objective=lines.map(t=>cue(t))
   if(quiet){clear();return}
   // Keep the chapter hand-off audible even if the swimmer is already at the exit.
   if(after&&current?.text===after&&!muted()){queue=objective.slice();return}
   play(objective)
  },
  question(q){
   objective=[cue(q.prompt,2)]
   if(q.guidance)objective.push(cue(q.tips[0],2))
   if(presented.has(q)){clear();return}
   presented.add(q);play(objective)
  },
  read(lines,manual=false){play(lines.map(t=>cue(t,2)),null,manual)},
  replay(){play(objective,null,true)},
  append(text,actor=cast()){
   if(muted()||requested||current?.text===text||queue.some(c=>c.text===text))return
   if(!current)play([cue(text,actor)])
   else queue.push(cue(text,actor))
  }
 }
}
