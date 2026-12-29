// Website links use grades 2–5 and sets 1–3. Use the games' existing controls
// after registration initializes. Never submit, choose a buddy or start play.
addEventListener('DOMContentLoaded',()=>{
 const params=new URLSearchParams(location.search)
 const grade=params.get('grade'),focus=params.get('focus'),set=params.get('set')
 if(!/^[2-5]$/.test(grade))return
 document.querySelectorAll('#grades button')[Number(grade)-2]?.click()
 const skill=document.getElementById('skill')
 if(focus&&Array.from(skill.options).some(o=>o.value===focus)){
  skill.value=focus
  skill.dispatchEvent(new Event('change',{bubbles:true}))
 }
 if(/^[1-3]$/.test(set))document.querySelectorAll('#sets input[name="edition"]')[Number(set)-1]?.click()
},{once:true})
