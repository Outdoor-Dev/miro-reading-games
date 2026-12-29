import {say,factorHint} from './instructions.js'
// Enrich the exact partitions and integer checks used by the interactive coach.
// math = the near-equipment worked line. The spoken cue and linked drawing
// together refer to the actual question. No hint writes to the equipment.
import {display,actionText} from './missions.js'
const f=r=>r.join('/')
export function teach(t,p){
 const {n,skill:k,label:L,kind,value}=t
 const {bars,steps}=p
 const [first,second]=bars
 const [a,b]=first
 const result=display(t,value)
 const low=L==='Low voltage',small=t.source?.includes('smaller')
 const example=bars.map(f).join('  •  ')
 let math=example,explore='',why='',answer=result,trap='',likely,showSplit=false
 const diff=bars.find(([,d])=>d!==n)
 const factor=diff?n/diff[1]:1
 const scaleCue=diff&&Number.isInteger(factor)&&factor>1?
    'What can you multiply '+diff[1]+' by to get '+n+'?':''
 const rename=([v,d])=>v+'/'+d+' = '+v*n/d+'/'+n
 const trade=say.eqHint
 if(t.reverse||t.splitSum){
   math=t.reverse?a+'/100 = □/10':a+'/'+n+' = '+t.refs[1][0]+'/'+n+' + □/'+n
   why=t.reverse?'Grouping changes the piece size but keeps the total length.':'The pieces are all the same size, so the bottom stays the same.'
   answer=math.replace('□',value)
 }else if(kind==='replace'){
   math=n+' cells − '+a+' working = □ spares'
   explore='1 crack → 1 spare'
   why='Each spare replaces exactly one cracked cell.'
   answer=n+' − '+a+' = '+value+' spares'
   likely=a;trap='Those are the working cells. Look for orange cracks instead.'
 }else if(k==='parts'||k==='model'||['Cell census','Light sensor','Intake'].includes(L)){
   const dark=t.source?.includes('dark'),all=L==='Cell census'||t.source?.includes('in all')
   const color=dark?'dark':'lit'
   math=all?'lit + dark = all cells':t.integer?'Count only the '+color+' cells':color+' pieces / '+n+' equal pieces'
   if(L==='Intake')math='gold pieces / '+n+' equal pieces'
   explore=all?'□ lit + □ dark = □ cells':n+' equal cells   •   '+color+' only'
   why=all?'Both colors belong to the same whole.':t.integer?'You counted just the group we needed.':'The top counts the chosen pieces. The bottom counts them all.'
   answer=all?a+' + '+(b-a)+' = '+b:value+' '+color+' out of '+n+(t.integer?'':' = '+result)
   if(!all){likely=n-value;trap=dark?'Check the dark pieces. Leave the blue ones out.':'Check the blue pieces. Leave the dark ones out.'}
   if(!t.integer)p.idea='The denominator, the bottom number, counts every equal piece. The numerator, the top number, counts just the pieces we want.'
 }else if(t.marker!=null){
   const right=L==='Return path'
   math=right?'◆ → 1   •   □/'+n:'0 → ◆   •   □/'+n
   explore=n+' spaces   •   1 jump = 1/'+n
   p.idea='Zero is where we start. Count the spaces, not the marks. Each jump here is 1/'+n+'.'
   why='Each space counts as one jump. Zero is the starting point.'
   likely=value+1;trap='You may have counted the starting mark. Start counting on your first jump.'
   answer=value+(value===1?' jump':' jumps')+' of 1/'+n+' = '+result
 }else if(kind==='split'||L==='Beacon feed'||L==='Emergency power'&&!t.refs?.length){
   const d=p.groups
   math='1 whole → '+d+' equal shares'
   explore=kind==='split'?'Each share is 1/'+d:n+' pieces ÷ '+d+' equal groups'
   p.idea='Imagine sharing one whole among '+d+' friends. Everyone needs the same amount.'
   why='The shares match in size. Together they make one whole.'
   answer=kind==='split'?d+' equal parts   •   Each is 1/'+d:n+' pieces in '+d+' equal groups   •   '+value+' per group'
 }else if(p.match){
   math=f(first)+' = □/'+n+'   •   '+b+' × □ = '+n
   p.idea='Equivalent fractions cover the same length. '+scaleCue
   p.move=trade
   explore='('+a+' × '+factor+') / ('+b+' × '+factor+') = □/'+n
   why=say.equal
   answer=rename(first)
   likely=a;trap=say.wrongTop
   showSplit=true
 }else if(low||k==='compare'||['Peak hold','Peak relay'].includes(L)){
   math=low?'3/4 = 6/8   •   Which bar is shorter?':example
   explore=bars.map(([v,d])=>v*n/d+'/'+n).join('  •  ')
   if(!low){
    p.idea=diff?'Use equal wholes and compare the same size pieces. '+scaleCue:
     small?'The pieces are the same size. Which bar has fewer blue pieces?':'The pieces are the same size. Which bar has more blue pieces?'
    p.move=diff?trade:'Start each bar at the same edge. Tap its blue pieces to compare the lengths.'
   }
   why=low?say.low:small?say.smaller:say.larger
   answer=low?'5/8 < 6/8 = 3/4':result+(small?' is smaller':' is larger')
   if(second&&!bars[2]){likely=bars.reduce((s,[v,d])=>s+v*n/d,0)-value;trap=small?'That is the longer bar. We need the shorter one.':'That is the shorter bar. We need the longer one.'}
   showSplit=!!diff
 }else if(k==='divide'||L==='Pack press'){
   const units=t.denominator?b:bars.length,d=t.denominator?p.scale/b:p.scale
   math=t.denominator?'1/'+units+' ÷ '+d+' = 1/□':units+' ÷ 1/'+d+' = □ packs'
   explore=t.denominator?units+' × '+d+' pieces in a whole':units+' rows × '+d+' packs in each'
   p.idea=t.denominator?say.share:say.pack
   why=t.denominator?'Each pump gets one tiny piece. We counted how many fit in a whole.':'Dividing by a unit fraction counts how many small pieces fit.'
   answer=math.replace('□',value)
   showSplit=true
 }else if(p.packed){
   const total=bars.reduce((sum,[v])=>sum+v,0)
   math=p.mixedSum?t.instruction.match(/\d+ \d+\/\d+/g).join(' + '):k==='mixed'?total+'/'+n+'   •   '+n+' pieces per whole':bars.map(f).join(' + ')
   explore=p.mixedSum?steps[0].work+'   •   '+steps[1].work:total+' ÷ '+n+'   •   full rows and leftovers'
   if(!p.mixedSum)p.idea='A whole row has '+n+' equal pieces. Make as many full rows as you can. Keep the extra pieces in one row.'
   why='Each full row is one whole. Leftover pieces keep their original size.'
   answer=total+'/'+n+' = '+result
 }else if(p.groups){
   const draw=L==='Scanner draw',pump=L==='Pump split'
   const take=draw?1:pump?1:k==='times'?t.refs[1][0]:2
   math=draw?'9/10 − (1/3 of 9/10)':pump?f(first)+' ÷ 2':take+'/'+p.groups+' of '+f(first)
   explore=draw?'9 lit ÷ 3   •   Keep 2 groups':pump?'Share '+f(first)+' between 2 pumps':a+' × '+take+' on top   •   '+b+' × '+p.groups+' on bottom'
   if(L==='Scanner feed')explore='3 blue fifths → 3 equal groups   •   Take 2 groups'
   if(!draw&&!pump)p.idea=say.splitCharge
   if(pump)p.idea='Both pumps get an equal share of the blue piece. Cut every piece in half to see the new unit.'
   p.move=draw?'Mark one group for the scanner. Count only the blue pieces left over.':pump?'Tap one blue group. Only that share goes to your pump.':say.product
   why=draw?'You took a share of the stored charge, not of the whole tank.':pump?'The two pump shares together equal the original charge.':'Taking a fraction of the blue part gives the product.'
   answer=math+' = '+result
 }else if(L==='Night circuit'){
   math='8/8 − 3/8   •   Leave 3 dark'
   why='The lit and dark switches together make a whole row.'
   answer='3/8 dark + 5/8 lit = 1'
   likely=3;trap='Three should stay dark. Light just the rest.'
 }else{
   const sub=k==='minus'||['Reserve','Beacon reserve','Scanner draw'].includes(L)
   const sign=sub?' − ':' + ',head=L==='Headroom'
   const same=bars.map(([v,d])=>v*n/d+'/'+n).join(sign)
   math=bars.map(f).join(sign)+' = □/'+n
   explore=same+' = □/'+n
   if(head){math='8/8 − ('+bars.map(f).join(sign)+')';explore='First find the lit part. Then count what is empty.'}
   if(diff){
    p.idea='Denominators are the bottom numbers. We need equal-sized pieces. '+scaleCue
    const both=bars.every(r=>r[1]!==n)
    p.move=both?say.two:factorHint(diff[1],n)
    explore=bars.filter(r=>r[1]!==n).map(([v,d])=>{
      const k=n/d
      return v+'/'+d+' = ('+v+' × '+k+') / ('+d+' × '+k+')'
    }).join('   •   ')
    if(!both){likely=sub?a-second[0]:a+second[0];trap=say.wrongUnit}
    p.bridge=bars.filter(r=>r[1]!==n).map(r=>rename(r)+'.')
    p.bridge.push(sub?say.subtract:say.add)
    showSplit=true
   }else{
    p.idea=head?'First combine both charges. Then subtract the lit part from one whole.':
      sub?say.subtract:say.add
    p.move=sub?'Mark the pieces you use on the first row. Count the blue pieces left.':'Count the blue pieces on both bars. Each bar is one whole.'
   }
   const last=steps.at(head?-2:-1)
   last.prompt=sub?'Now the denominators match. Subtract the tops. How many pieces are left?':'Now the denominators match. Add the tops. How many pieces in all?'
   why=head?'The empty part and the stored charge make one whole.':sub?say.minusWhy:say.plusWhy
   answer=(head?math:same)+' = '+result
 }
 if(t.grade===5&&['plus','minus'].includes(k))p.idea='Estimate first. Is each bar closer to 0, half or 1? '+p.idea
 if(t.grade===4&&k==='compare')p.idea='Use half a bar as a benchmark. '+p.idea
 if(t.grade===3&&k==='equiv')p.idea='Equivalent means the same amount. Match the length, even when the pieces are smaller.'
 if(t.grade===2&&k==='model')p.idea='Share one whole into equal pieces. The bottom counts all pieces. The top counts the ones you need.'
 if(p.mixedSum)p.move+=' Every '+n+' pieces make one whole. Keep the extra pieces in their own row.'
 p.math=math;p.explore=explore||math;p.showSplit=showSplit
 p.why=why;p.answer=answer
 p.retry=v=>trap&&v===likely&&likely!==value?trap:
   !t.integer&&t.rows===1&&v===n&&value!==n?'That fills a whole. Check which part the question asks for.':p.idea
 p.retryLines=[trap,p.retry(n)].filter(Boolean)
 p.action=actionText(t)
 // Every guided prompt has a spoken recovery cue and a visible calculation.
 for(const s of steps){
   if(!s.work)s.work=math
   if(!s.tip)s.tip=p.move
 }
 return p
}
