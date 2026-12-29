import {pickups,familyLength} from './pickups.js'
import {profiles} from './speechMix.js'
import {tracks} from './tracks.js'
import {speakerFor} from './lessonVoices.js'

// A stock offset alone is not clearance. Old banks include other actors'
// performances and retired cuts. Only play exact, mastered allowlist entries.
export function recording(line,speaker){
 const {cuts,gains}=profiles[speaker]
 if(Object.hasOwn(cuts,line))return {extra:true,entry:cuts[line],gain:1}
 const entry=tracks[line]?.[speaker]
 if(entry&&Object.hasOwn(gains,entry[0]))return {extra:false,entry,gain:gains[entry[0]]}
}

function playable(line,speaker){
 const entry=pickups[speaker][line]
 return entry?{entry,gain:1,pickup:true}:recording(line,speaker)
}

// One unlocked output shared with effects. Cache a few decoded clips, not the
// entire bank. In-flight decoding never takes ownership of a newer objective.
export function dialogue({asset,cast,section=()=>null,muted,caption,active,context=()=>null}){
 let explicit=false,channel,serial=0,queue=[],objective=[],done,delay,paused=false,loaded
 // A fresh exercise owns its automatic lines, even if the student leaves
 // the panel, clears a converter or returns after an animation.
 const presented=new WeakMap()
 let questionAudio=false,performer
 const decoded=new Map(),introductions=new Map()
 // Keep companion banks and load guide banks on demand. Never decode a stale
 // offset against a different revision, actor or incomplete download.
 const files=new Map()
 function load(speaker,extra,pickup=false){
   if(loaded!==cast()){loaded=cast();files.clear()}
   const path=pickup?'assets/family.bin':'assets/'+(extra?'production':'crew')+speaker+'.bin'
   if(!files.has(path)){
     const job=fetch(asset(path)).then(async response=>{
       if(!response.ok)throw Error(path)
       const data=await response.arrayBuffer()
       if(data.byteLength!==(pickup?familyLength:extra?profiles[speaker].size:profiles[speaker].stockSize))throw Error(path)
       return data
     }).catch(()=>{if(files.get(path)===job)files.delete(path);return null})
     files.set(path,job)
   }
   return files.get(path)
 }
 function preload(){
   const i=cast()
   return Promise.all([load(i,true),load(i,false)])
 }
 function level(line,speaker){
   return playable(line,speaker).gain
 }
 async function bytes(line,speaker){
   const clip=playable(line,speaker)
   if(!clip)throw Error('Missing voice clip')
   const {entry:[offset,size],extra}=clip
   if(introductions.has(line)){
     try{
       const r=await fetch(asset(introductions.get(line)))
       if(r.ok){const data=await r.arrayBuffer();if(data.byteLength===size)return data}
     }catch{/* The matching bank also contains the greeting. */}
   }
   const data=await load(speaker,extra,clip.pickup)
   if(!data)throw Error('Unavailable voice clip')
   return data.slice(offset,offset+size)
 }
 function prepare(ctx,line,speaker){
   const key=speaker+'|'+line
   if(!decoded.has(key)){
     if(decoded.size>=10)decoded.delete(decoded.keys().next().value)
     const pending=bytes(line,speaker).then(b=>ctx.decodeAudioData(b)).then(buffer=>{
       // Apply once to the cached float samples, before the output can clip.
       const gain=level(line,speaker)
       if(gain!==1)for(let n=0;n<buffer.numberOfChannels;n++){
         const samples=buffer.getChannelData(n)
         for(let j=0;j<samples.length;j++)samples[j]*=gain
       }
       return buffer
     })
       .catch(()=>{decoded.delete(key);return null})
     decoded.set(key,pending)
   }
   return decoded.get(key)
 }
 function silence(){
   clearTimeout(delay)
   if(channel){
     channel.onended=null
     if(channel.stop){channel.stop();channel.disconnect()}
     else{channel.onplaying=channel.onerror=null;channel.pause()}
     channel=null
   }
   active(false)
 }
 function clear(){questionAudio=false;explicit=false;serial++;queue=[];silence();done=null;paused=false}
 async function run(){
   if(paused)return
   if(!queue.length){explicit=false;const end=done;done=null;end?.();return}
   const token=++serial,line=queue[0],owner=cast(),speaker=speakerFor(owner,section(),line)
   performer=speaker
   let ended=false
   const stale=()=>ended||token!==serial||paused||cast()!==owner
   const next=()=>{
     if(stale())return
     ended=true;silence();queue.shift()
     delay=setTimeout(run,145)
   }
   let fallbackStarted=false
   function fallback(){
     if(stale()||fallbackStarted)return
     fallbackStarted=true
     silence();caption(line)
     // An unavailable recording stays captioned, even on devices with TTS.
     delay=setTimeout(next,Math.max(1600,line.length*58))
   }
   if((!explicit&&muted())||!playable(line,speaker))return fallback()
   try{
     const ctx=context()
     if(ctx&&ctx.state!=='closed'){
       if(ctx.state!=='running')await ctx.resume().catch(()=>{})
       if(stale())return
       const buffer=ctx.state==='running'&&await prepare(ctx,line,speaker)
       if(stale())return
       if(buffer){
         const node=ctx.createBufferSource()
         node.buffer=buffer;node.connect(ctx.destination);node.onended=next
         channel=node
         // Preserve the encoded start. Give mobile audio output time to wake
         // before the first consonant, even when the clip has no lead-in.
         node.start(ctx.currentTime+.14)
         delay=setTimeout(()=>{if(!stale()){caption(line);active(true)}},140)
         if(queue[1])prepare(ctx,queue[1],speakerFor(owner,section(),queue[1]))
         return
       }
     }
     const data=new Uint8Array(await bytes(line,speaker))
     if(stale())return
     let binary=''
     for(let i=0;i<data.length;i+=8192)binary+=String.fromCharCode(...data.subarray(i,i+8192))
     const clip=channel=new Audio('data:audio/mpeg;base64,'+btoa(binary))
     clip.volume=Math.min(1,level(line,speaker))
     clip.onplaying=()=>{if(!stale()){caption(line);active(true)}}
     clip.onended=next;clip.onerror=fallback
     await clip.play()
   }catch{fallback()}
 }
 function play(list,end,requested=false){clear();explicit=requested;queue=[...list];done=end;run()}
 return {
   preload,clear,playHint:play,
   get speaker(){return performer},
   // Carry successful math feedback into the next objective without changing replay.
   lead(lines){play([...lines,...objective])},
   introduce(line,path){introductions.set(line,path);play([line])},
   set(list,extras=[],end){objective=[...list];play([...list,...extras],end)},
   hasQuestion:owner=>presented.has(owner),
   question(owner,list,lines,carry){
     if(!presented.has(owner))presented.set(owner,new Set())
     const seen=presented.get(owner)
     const fresh=lines.filter(line=>{
       if(!line||seen.has(line))return false
       seen.add(line);return true
     })
     this.phase([...new Set(list)],fresh,carry)
     questionAudio=true
   },
   phase(list,lines,carry){
     objective=[...list]
     // Fast walkers can cross a threshold before the companion finishes a sentence.
     if(carry&&queue[0]===carry)queue=[carry,...lines]
     else play(lines)
   },
   finishLine(allowed){
     if(!allowed.includes(queue[0]))clear()
     else queue.splice(1)
   },
   get currentLine(){return queue[0]},
   remember(list){objective=[...list]},
   replay(requested=false){play(objective,done,requested)},
   read(lines){play(lines,null,true)},
   append(...lines){
     const idle=!queue.length
     for(const line of lines)if(!explicit&&!queue.includes(line))queue.push(line)
     if(idle&&queue.length){clearTimeout(delay);run()}
   },
   arrive(list){
     objective=[...list]
     // Arriving at the target shouldn't cut off the current story sentence.
     if(queue.length&&list.length>1&&queue.includes(list[0]))queue=[...queue.slice(0,queue.indexOf(list[0])+1),list.at(-1)]
     else play(list.slice(-1))
   },
   pause(){
     // A scratchpad or pause menu should not rewind a spoken question.
     if(questionAudio)clear()
     paused=true;serial++;silence()
   },
   resume(){if(paused){paused=false;run()}},
   mute(){if(questionAudio){clear();return}explicit=false;if(queue.length&&!paused){serial++;silence();run()}},
   get speaking(){return !!channel},
   get objective(){return [...objective]}
 }
}
