// Presentation-free. One row per finished question. Every row has one primary
// category. A separately identified common task still counts in mission totals.
export const percent=(n,total)=>total?Math.round(100*n/total):null
export function summarize(rows){
 const total=rows.length
 const count=test=>rows.filter(test).length
 const first=count(r=>r.tries.length===1)
 const independent=count(r=>r.tries.length===1&&!r.hints&&!r.guidance&&!r.explainedReplay)
 const retries=total-first
 return {total,first,independent,retries,assisted:total-independent,
   firstSupported:first-independent,accuracy:percent(first,total),
   automatic:count(r=>r.guidance),hinted:count(r=>r.hints>0),
   hints:rows.reduce((n,r)=>n+r.hints,0),
   mistakes:rows.reduce((n,r)=>n+r.tries.length-1,0)}
}
export function results(session,entries){
 const rows=entries.filter(r=>r?.tries.length&&r.tries.at(-1)===r.correct)
 const grouped=new Map()
 for(const row of rows){
   if(!grouped.has(row.category))grouped.set(row.category,[])
   grouped.get(row.category).push(row)
 }
 const groups=Array.from(grouped,([key,items])=>({key,name:items[0].name,context:!!items[0].context,...summarize(items)}))
 return {session,rows,groups,...summarize(rows)}
}
