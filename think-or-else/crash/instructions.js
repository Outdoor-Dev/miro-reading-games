// Keep the mathematical decision and the action distinct. Each sentence here
// is also a subtitle and an exact key in the approved companion voice banks.
export const say={
 addStart:'To add fractions, we need a common denominator.',
 subStart:'To subtract fractions, we need a common denominator.',
 convert:'Choose the multiplier on the converter.',
 retry:'Try another multiplier. Multiply the original denominator by your choice. Does it give the denominator you need?',
 equal:'We divided the same amount into smaller equal parts. The total has not changed.',
 add:'Add the numerators and keep the same denominator.',
 subtract:'Subtract the numerators and keep the same denominator.',
 merge:'Tap where the total should end on the bottom bar. Press Merge.',
 drain:'Tap where the remaining charge should end on the bottom bar. Press Drain.',
 match:'Make the bottom bar as long as the colored part above. Tap its last piece, then press Link.',
 route:'Light one switch for each part of your answer. Press Route to send the power.',
 run:'Tap the last switch you need. All the switches up to it will light. Press Route.',
 circuit:'Each switch controls one equal part of the circuit.',
 full:'Each full bar represents one whole charge.',
 mult:'Find a fraction of the blue charge. The lower row divides just that charge into equal groups.',
 larger:'The longer colored section shows the greater fraction.',
 smaller:'The shorter colored section shows the smaller fraction.',
 eqHint:'Multiply the numerator and denominator by the same number to make an equivalent fraction.',
 two:'Use a different multiplier for each fraction. Multiply each numerator by the same number as its denominator.',
 plusWhy:'You added the numerators because both fractions use the same denominator.',
 minusWhy:'You subtracted the numerators because both fractions use the same denominator.',
 pack:'The denominator tells you how many packs fit in each whole. Count the packs in all the wholes.',
 share:'Share the fraction equally. Find the denominator of one pump’s share.',
 shareKey:'Enter the denominator on the keypad. Press Set.',
 mixed:'Group the parts into whole rows. Use one more row for any fraction left over.',
 sumMixed:'Add the whole numbers first. Then add the fractions. Trade a full row of parts for one more whole.',
 regroup:'Each full row is one whole. Group the remaining parts in a single row.',
 product:'Multiply the numerators to count the selected parts. Multiply the denominators to find how many equal parts make a whole.',
 splitCharge:'Divide the blue charge into equal groups. The denominator tells you how many groups to make. The numerator tells you how many to take.',
 sameUnit:'Each space is one equal jump. Start at zero and count the jumps to the diamond.',
 askDark:'What fraction of the cells are dark?',
 askLit:'What fraction of the cells are lit?',
 unsplit:'Choose the number of equal parts. Then press Set.',
 line:'Tap the space where your last jump ends. Then press Set.',
 wrongUnit:'The fractions have different denominators. Rename them using the same denominator before you calculate.',
 wrongTop:'Multiply the numerator by the same number you used for the denominator.',
 low:'Five eighths is less than six eighths. Six eighths is equal to three fourths.',
 canyon:'The gate is open! Walk through it to enter Cactus Canyon.',
}
export function multiplier([v,d],n){
 return 'What number can you multiply both the numerator and denominator of '+v+'/'+d+' by to get a denominator of '+n+'?'
}
export function factorHint(d,n){
 const k=n/d
 return d+' times '+k+' equals '+n+'. Multiply both the numerator and denominator by '+k+'.'
}
export function equivalent([a,d],n){return a+'/'+d+' = '+a*n/d+'/'+n+'.'}
export function arithmetic(t,m){return m.kind==='plus'?say.add:say.subtract}
export function control(t,m){
 if(m.split>=0)return say.convert
 if(m.circuit)return t.n>12?say.run:say.route
 if(m.kind==='plus')return say.merge
 if(m.kind==='minus')return say.drain
 if(m.kind==='equiv')return say.match
 if(m.kind==='line')return say.line
 return m.finish
}
export function reasoning(t,m){
 if(m?.split>=0)return multiplier(m.source[m.split],t.n)
 if(m?.math)return arithmetic(t,m)
 if(m?.kind==='times')return say.mult
 if(m?.kind==='equiv')return say.eqHint
 if(m?.kind==='compare')return t.source.includes('smaller')?say.smaller:say.larger
 if(t.skill==='divide'||t.label==='Pack press')return t.denominator?say.share:say.pack
 if(t.label==='Power bank')return say.sumMixed
 if(t.skill==='mixed'||t.label==='Cell bank')return say.mixed
 if(t.marker!=null&&t.label!=='Return path')return say.sameUnit
}
export function renamedProblem(t,m){
 const [a,b]=m.source.map(([v,d])=>v*t.n/d+'/'+t.n)
 return m.kind==='plus'?'Now add '+a+' and '+b+'.':'Now subtract '+b+' from '+a+'.'
}
