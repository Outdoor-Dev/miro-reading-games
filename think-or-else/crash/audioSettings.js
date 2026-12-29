// The video has a single theme track. In play, ambient sound shares the
// effects bus. The music bus includes its own percussion.
export function mixer(get,save,notify){
 const button=document.getElementById('sound'),panel=document.createElement('section')
 panel.id='mixAudio';panel.hidden=true
 button.setAttribute('aria-label','Audio settings')
 button.setAttribute('aria-controls',panel.id)
 button.after(panel)
 // Preferences are authoritative. A browser can restore an old checkbox
 // value independently of storage when it restores a page or form.
 const enabled={voice:true,fx:true,music:true},controls={},buses={}
 function show(open){
   panel.hidden=!open;button.setAttribute('aria-expanded',String(open))
 }
 function sync(key){
   const on=enabled[key]
   controls[key].defaultChecked=controls[key].checked=on
   if(buses[key])buses[key].gain.setTargetAtTime(+on,buses[key].context.currentTime,.012)
   button.classList.toggle('mute',!Object.values(enabled).some(Boolean))
 }
 for(const [key,label] of [['voice','💬 Narration'],['fx','🔊 Game sounds'],['music','♫ Music']]){
   const row=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox';box.id='listen-'+key
   box.autocomplete='off'
   if(get('sound.'+key)==='off')enabled[key]=false
   controls[key]=box
   row.append(label,box);panel.append(row)
   box.onchange=()=>{
     enabled[key]=box.checked
     save('sound.'+key,enabled[key]?'on':'off');sync(key);notify(key)
   }
 }
 function refresh(){for(const key of Object.keys(controls))sync(key)}
 refresh();show(false)
 window.addEventListener('pageshow',refresh)
 button.onclick=()=>{refresh();show(panel.hidden)}
 document.addEventListener('pointerdown',e=>{if(!panel.contains(e.target)&&!button.contains(e.target))show(false)},true)
 window.addEventListener('keydown',e=>{
   if(!panel.hidden&&e.key==='Escape'){show(false);button.focus();e.stopImmediatePropagation()}
 },true)
 return {refresh,on:key=>enabled[key],bus:key=>buses[key],connect(ctx){
   for(const key of ['music','fx'])if(!buses[key]){
     const node=buses[key]=ctx.createGain()
     node.connect(ctx.destination);sync(key)
   }
 }}
}
