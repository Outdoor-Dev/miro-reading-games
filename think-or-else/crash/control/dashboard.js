// Receive a finished report, optional theme and observations. Never read the
// live game, persist student data or insert user-provided text as markup.
import {percent} from './results.js'
const icons={
 back:'M20 12H4m7-7-7 7 7 7',
 print:'M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9m-4 4V3m0 4h4',
 solo:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21v-2a7 7 0 0 1 7-6h4a7 7 0 0 1 7 6v2z',
 retry:'M4 11a8 8 0 1 1 2 7M4 4v7h7',
 hint:'M9 17v-2a7 7 0 1 1 6 0v2zM10 21h4',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
 bars:'M4 20V10h3v10zM11 20V4h3v16zM18 20v-7h3v7z',
 star:'M12 2l2.9 6.5L22 10l-5.2 4.7.9 7L12 18l-5.7 3.7.9-7L2 10l7.1-1.5z',
 log:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
 up:'M3 17l6-6 4 4 8-9M15 6h6v6',
 flight:'M3 12 21 3l-8 18-2-7-8-2zm8 2L21 3',
 check:'M5 12l5 5L20 6'
}
function add(parent,tag,cls,text){
 const el=document.createElement(tag)
 if(cls)el.className=cls
 if(text!=null)el.textContent=text
 parent.append(el)
 return el
}
function icon(parent,key){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 24 24')
 svg.setAttribute('aria-hidden','true')
 const path=document.createElementNS(svg.namespaceURI,'path')
 path.setAttribute('d',icons[key])
 svg.append(path);parent.prepend(svg)
}
const ratio=(a,b)=>a+' of '+b
const count=(n,unit)=>n+' '+unit+(n===1?'':'s')
const two=n=>String(n).padStart(2,'0')
function elapsed(ms){
 const s=Math.floor(ms/1000)
 return [Math.floor(s/3600)||null,Math.floor(s/60)%60,s%60].filter(x=>x!==null).map(two).join(':')
}
function header(parent,d,back){
 const s=d.session,head=add(parent,'div','mc-head')
 const nav=add(head,'div','mc-nav')
 const go=add(nav,'button','','Back to celebration')
 icon(go,'back');go.onclick=back
 const print=add(nav,'button','mc-print','Print / Save PDF')
 icon(print,'print');print.onclick=()=>window.print()
 const brand=add(head,'div','mc-brand',s.adventure)
 icon(brand,'flight')
 const title=add(head,'h2','','Mission ')
 add(title,'span','','Control')
 const meta=add(head,'div','mc-meta')
 add(meta,'b','',s.pilot)
 for(const item of ['Grade '+s.grade,s.subject,s.course,s.edition])add(meta,'span','',item)
 const date=new Date(s.finishedAt).toLocaleDateString(undefined,{month:'short',year:'numeric',day:'numeric'})
 const stamp=add(head,'div','mc-stamp',d.total+' questions completed  ·  '+date)
 icon(stamp,'check')
 return title
}
function metrics(parent,d){
 const stats=add(parent,'div','mc-metrics')
 for(const [key,name,value,caption] of [
   ['target','First-try accuracy',d.accuracy+'%',ratio(d.first,d.total)+' correct'],
   ['solo','Independent',d.independent,ratio(d.independent,d.total)+' · '+percent(d.independent,d.total)+'%'],
   ['retry','Support or retries',d.assisted,d.firstSupported+' guided · '+d.retries+' retried'],
   ['hint','Hints used',d.hints,'On '+count(d.hinted,'question')],
   ['time','Mission time',elapsed(d.session.duration),'Includes exploration']
 ]){
   const tile=add(stats,'div','mc-stat mc-'+key)
   icon(add(tile,'div','',name),key)
   add(tile,'strong','',value);add(tile,'span','',caption)
 }
}
function performance(parent,d){
 const chart=add(parent,'section','mc-box breakdown')
 icon(add(chart,'h3','','Skill breakdown'),'bars')
 add(chart,'p','mc-sub','Bars show first-try accuracy, including guided answers.')
 for(const g of d.groups.filter(g=>!g.context)){
   const item=add(chart,'div','mc-row')
   const top=add(item,'div','mc-line')
   add(top,'b','',g.name)
   add(top,'strong','',g.accuracy+'%')
   const bar=add(item,'div','mc-bar')
   bar.setAttribute('aria-hidden','true')
   add(bar,'div').style.width=g.accuracy+'%'
   const notes=add(item,'div','mc-counts')
   add(notes,'span','',ratio(g.first,g.total)+' first try')
   add(notes,'span','',g.independent+' independent')
   if(g.total<3)add(notes,'span','mc-low','Small sample')
 }
 for(const g of d.groups.filter(g=>g.context)){
   add(chart,'p','mc-context','Also counted in totals · '+g.name+' — '+ratio(g.first,g.total)+' first try, '+g.independent+' independent.')
 }
}
function evidence(parent,d,notes){
 const wrap=add(parent,'div','mc-notes')
 const split=add(wrap,'section','mc-box')
 icon(add(split,'h3','','How answers were completed'),'target')
 const bands=add(split,'div','mc-bands')
 bands.setAttribute('aria-hidden','true')
 for(const [key,name,n] of [
   ['solo','First try independently',d.independent],
   ['hint','First try with support',d.firstSupported],
   ['retry','After a retry',d.retries]
 ]){
   add(bands,'div','mc-'+key).style.width=(100*n/d.total)+'%'
   const line=add(split,'div','mc-line mc-key mc-'+key)
   add(line,'span','',name);add(line,'b','',String(n))
 }
 add(split,'p','mc-sub',count(d.automatic,'question')+' with automatic guidance. '+count(d.mistakes,'incorrect attempt')+' in total.')
 const guide=add(wrap,'section','mc-box mc-advice')
 for(const [k,label,text] of [
  ['star','Observed strengths',notes.strength],['retry','Skills to revisit',notes.revisit],['flight','Next practice',notes.next]
 ]){
   const row=add(guide,'div','mc-'+k)
   icon(add(row,'h4','',label),k)
   add(row,'p','',text)
 }
}
function details(parent,d){
 const detail=add(parent,'details','mc-detail')
 const summary=add(detail,'summary','','View detailed results')
 icon(summary,'log');add(summary,'span','',count(d.total,'question'))
 for(const [i,r] of d.rows.entries()){
   const item=add(detail,'section','mc-result')
   add(item,'b','',two(i+1)+'   /   '+r.name+'   ·   '+r.stage)
   add(item,'p','',r.prompt)
   if(r.reference)add(item,'p','mc-sub','Diagram • '+r.reference)
   add(item,'div','','Answers in order  '+r.tries.join(' → ')+'     ·     Correct answer  '+r.correct)
   const notes=[count(r.tries.length,'attempt'),count(r.hints,'hint')]
   if(r.hints)notes.push((r.hintsBeforeFirst||0)+' before first try')
   if(r.guidance)notes.push('Automatic guidance')
   if(r.explainedReplay)notes.push('Strategy replayed')
   if(r.tries.length>1&&r.guidedBeforeFirst)notes.push('Guided before first try')
   notes.push(r.tries.length>1?'Retried':r.guidance||r.explainedReplay||r.hints?'Guided first try':'Independent')
   add(item,'p','mc-sub',notes.join('   ·   '))
 }
 add(parent,'p','mc-foot mc-screen','Expand details to include them when printing. Save before starting another mission. This report stays in this session only.')
}
export function dashboard(page,d,notes,back,theme=''){
 page.replaceChildren()
 const root=add(page,'div','mc '+theme)
 if(d.groups.filter(g=>!g.context).length<=2)root.classList.add('mc-short')
 const title=header(root,d,back)
 metrics(root,d)
 const content=add(root,'div','mc-grid')
 performance(content,d)
 evidence(content,d,notes)
 add(root,'p','mc-foot','Independent means correct on the first try without a hint or a recorded strategy prompt. Reading the question and using the scratchpad do not count as support. Hints count distinct help levels per question and can overlap with automatic guidance. Mission time includes action and pauses, so it does not measure math speed.')
 add(root,'p','mc-foot','These observations describe one mission. '+(notes.limited?'Skills with fewer than three questions offer limited evidence. ':'')+'This is a practice guide, not a standardized assessment.')
 details(root,d)
 title.tabIndex=-1;title.focus({preventScroll:true})
}
