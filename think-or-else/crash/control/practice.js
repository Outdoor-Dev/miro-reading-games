// Evidence rules only. Automatic teaching alone does not imply difficulty.
export function insights({groups,rows=[],session={}},ideas){
 const assessed=groups.filter(g=>!g.context)
 const evidence=assessed.filter(g=>g.total>=3)
 const best=evidence.filter(g=>g.first/g.total>=.75&&g.independent/g.total>=.5)
   .sort((a,b)=>b.independent/b.total-a.independent/a.total||b.first/b.total-a.first/a.total||b.total-a.total)[0]
 // Count distinct questions, not clicks. Extra attempts and deeper hints
 // can break a tie but cannot outweigh a repeated pattern on other items.
 const samples=g=>rows.filter(q=>q.category===g.key)
 const need=g=>samples(g).filter(q=>q.tries.length>1||q.hints>0).length
 const revisit=evidence.filter(g=>need(g)>=2)
   .sort((a,b)=>need(b)/b.total-need(a)/a.total||b.retries/b.total-a.retries/a.total||
     (b.hints+b.mistakes)/b.total-(a.hints+a.mistakes)/a.total||a.independent/a.total-b.independent/b.total)[0]
 const guided=evidence.find(g=>g.automatic&&g.independent<g.total)
 const focus=revisit||guided||best||evidence[0]
 const idea=focus&&ideas[focus.key]
 let next=typeof idea==='function'?idea({grade:session.grade,rows:samples(focus),group:focus}):idea
 if(!revisit&&focus&&focus.total>=6&&focus.independent/focus.total>=.8&&session.edition)
   next='Try the same grade and skill with another question set. Ask the student to explain a solution independently.'
 const strength=best?best.name+' · '+best.first+' of '+best.total+' correct on the first try, including '+best.independent+' independently.':
    evidence.length?'No clear independent pattern yet. Check the first-try and support counts together.':'Too few questions per skill to identify a consistent strength.'
 const check=revisit&&[
   revisit.retries&&revisit.retries+' of '+revisit.total+' needed a retry',
   revisit.hinted&&'hints were used on '+revisit.hinted+' of '+revisit.total
 ].filter(Boolean).join(' and ')
 return {
  strength,
  revisit:revisit?revisit.name+' · '+check[0].toUpperCase()+check.slice(1)+'.':
    guided?'The game supplied guidance. Try a similar question without prompts before drawing conclusions.':'No clear area to prioritize from this sample.',
  next:focus?(next||'Ask the student to explain one '+focus.name.toLowerCase()+' example in their own words.'):'Try another example of a skill shown here before choosing a practice focus.',
  focus:focus?.key,limited:assessed.length-evidence.length
 }
}
