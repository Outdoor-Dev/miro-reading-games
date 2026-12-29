import {say} from './instructions.js'
import {teach} from "./teaching.js"
// A model is made of wholes. A row [lit, total] may be subdivided without
// changing its length. Guided checks have no connection to the scoring API.
export function scaffold(t){return t.plan?{...t.plan}:teach(t,modelFor(t))}
function modelFor(t){
 const {n,label:L,skill:k,lit,marker,source=''}=t
 let refs=t.refs||[]
 const step=(prompt,count,work='',tip='',view={})=>({prompt,count,work,tip,...view})
 const model=(idea,move,bars,steps,more={})=>({idea,move,bars,steps,...more})
 const total=d=>step('How many equal pieces make one whole?',d)
 const blue=i=>step('How many pieces are blue?',i)
 const left=i=>step('How many pieces are left?',i)
 const mark='Tap pieces to mark them gold. Tap again to undo.'
 const cut='Switch between the big and small pieces. The blue length stays the same.'
 const group='Tap a group to pick it. Count the gold pieces in your groups.'
 const size=d=>step('How many small pieces fit in one big piece?',d)
 // A denominator describes the whole. Rescale both counts, never just the top.
 function rename(a,b,d,which=''){
   const factor=d/b
   return [
     step('What denominator do you need?',d,which+a+'/'+b+' = □/'+d,'Look at the bottom number on the new scale.',{expand:false}),
     step('What can you multiply '+b+' by to get '+d+'?',factor,b+' × □ = '+d,'Count equal jumps of '+b+' until you reach '+d+'.',{expand:false}),
     step('Now multiply the top by '+factor+' too. What is the new top?',a*factor,a+' × '+factor+' = □   •   '+b+' × '+factor+' = '+d,
       'Each of the '+a+' blue pieces becomes '+factor+' smaller pieces.',{expand:true})
   ]
 }
 const combined=i=>step('How many lit pieces are there altogether?',i)
 const rows=(amount,d)=>Array.from({length:Math.ceil(amount/d)},(_,j)=>[Math.min(d,amount-j*d),d])
 if(t.reverse){
   const a=refs[0][0]
   return model('One tenth covers ten hundredths. Group ten tiny squares into one strip.','Divide the top and bottom by 10. The amount stays the same.',[[a,100]],[
    step('How many hundredths make one tenth?',10,'100 ÷ 10 = □'),
    step('How many full strips are blue?',a/10,a+' ÷ 10 = □','Each strip is a group of ten.',{view:[[a/10,10]]})])
 }
 if(t.splitSum){
   const [[a],[b]]=refs
   return model('A fraction can be built from smaller fractions of the same size.','Mark the pieces already used. Count the rest.',[[a,n]],[
     step('How many pieces are needed in all?',a),step('How many are already there?',b),
     step('How many more pieces do you need?',a-b,b+' + □ = '+a)])
 }
 if(L==='Repair bay')return model('Each cracked cell needs one spare. The blue ones still work.',
   'Tap each crack once. You need a spare for each gold mark.',[[lit,n]],
   [total(n),blue(lit),step('How many cells need a spare?',n-lit,n+' − '+lit+' = □','Cross off the working blue cells. Count the cracks.')],{cracks:true})
 if(L==='Cell census'||k==='parts'||k==='model'||L==='Light sensor'||L==='Intake'){
   const b=lit??refs[0][0],all=L==='Cell census'||source.includes('in all'),dark=source.includes('dark')
   const steps=[blue(b),step('How many pieces are dark?',n-b)]
   if(all)steps.push(step('Add the two counts. How many cells in all?',n))
   else if(!dark)steps.reverse()
   return model(all?'Blue and dark cells both count. Add the two groups to find the whole.':
    t.integer?'Count only the color you need. Mark each cell once.':
    'The bottom number counts all the pieces. The top counts just the color you need.',
    mark,[[b,n]],all||t.integer?steps:[total(n),steps[1]])
 }
 if(marker!=null){
   const right=L==='Return path'
   return model('Each space is one jump. All the jumps from zero to one make a whole.',
     right?'Tap each jump from the diamond to one.':'Tap each jump from zero to the diamond.',[[0,n]],
     [step('How many jumps from zero to one?',n),right?step('How many jumps after the diamond?',n-marker):step('How many jumps to the diamond?',marker)],{marker})
 }
 if(L==='Calibrate'||L==='Beacon feed'||(L==='Emergency power'&&!refs.length)){
   const split=L==='Calibrate',d=split?t.value:L==='Beacon feed'?(n===3?3:2):n,m=split?d:n
   return model(d===2?'Fair shares are the same size. A half is one of two equal shares.':
     L==='Beacon feed'?'Make three equal groups. Light one group.':'The bottom number tells how many pieces make a whole tank.',
     split?'Tap each share once. Count the shares that make a full tank.':group,
     [[m,m]],split?[
       step('If you take one share, how many are left?',d-1,'Set aside one piece.','Mark one piece. Count the pieces without a mark.'),
       step('How many equal pieces make one whole?',d,(d-1)+' + 1 = □','Put back the piece you marked. Count all the equal shares.')
     ]:[step('How many equal shares fill the row?',d,'1/'+d+' of a whole','Count the groups with a gap between them.'),
       step('How many pieces are in one share?',m/d,m+' ÷ '+d+' = □','Tap one group and count its pieces.')],{groups:d})
 }
 if(L==='Night circuit')return model('The dark and lit parts together make one whole.',
   'The blue pieces must go dark. Tap the other pieces to light them.',[[3,n]],
   [total(n),blue(3),left(n-3)])
 if(k==='equiv'||['Mirror circuit','Converter'].includes(L)||L==='Emergency power'&&refs.length===1){
   const [a,b]=refs[0]
   return model('Equivalent fractions cover the same length. Multiply the top and bottom by the same number.',
     cut,refs,rename(a,b,n),{scale:n,match:true})
 }
 if(k==='compare'||['Peak relay','Peak hold','Low voltage'].includes(L)){
   const low=L==='Low voltage',small=source.includes('smaller')
   const counts=refs.map(([a,b])=>a*n/b)
   if(low)return model('Six eighths matches the target. Look for a shorter signal.',
     'Line up the bars. When the wholes match, a longer blue part means a larger fraction.',refs,
     [step('How many eighths equal three fourths?',6,'3/4 = (3 × 2)/(4 × 2)','Double both numbers. The second bar is the target.',{highlight:1}),
      step('How many eighths are on the shorter signal?',Math.max(...counts.filter(x=>x<6)),'□/8 < 6/8','Find the bar that ends before the target line.')],{threshold:6})
   const compare=refs.flatMap(([a,b],j)=>b!==n?rename(a,b,n,'Bar '+(j+1)+'   '):[
     step(['Count the small blue pieces on the first bar.','Count the small blue pieces on the second bar.','Count the blue pieces on the third bar.'][j],
       counts[j],'Bar '+(j+1)+'   •   □/'+n,'Count the lit parts in the outlined row.',{highlight:j,expand:true})])
   compare.push(step(small?'How many small blue pieces on the shortest bar?':'How many small blue pieces on the longest bar?',
     (small?Math.min:Math.max)(...counts),counts.map(c=>c+'/'+n).join('   or   '),small?'Pick the smallest top number.':'Pick the largest top number.'))
   return model('Line up the bars. When the wholes match, a longer blue part means a larger fraction.',
     refs.some(r=>r[1]!==n)?cut:mark,refs,compare,{scale:n})
 }
 if(L==='Pack press'||k==='divide'){
   const [units,d]=t.denominator?source.match(/\d+/g).slice(1).map(Number):t.instruction.match(/\d+/g).map(Number).filter((_,i)=>i!==1)
   if(t.denominator)return model('Share the blue piece equally. Cut every other piece the same way to find the new bottom number.',
     cut,[[1,units]],[{...total(units),expand:false},step('How many small pieces fit in one big piece?',d,'1/'+units+' ÷ '+d,'Each pump takes one share. Give each pump the same amount.'),
     step('How many small pieces now fill the whole?',units*d,units+' × '+d+' = □','Count the new parts in every column. Use this as the bottom number.')],{scale:units*d})
   return model('The bottom number tells you how many packs fit in one whole. Each whole gives that many packs.',
    'Cut the rows into packs. Tap a row to count all its packs.',Array.from({length:units},()=>[1,1]),
    [step('How many packs fit in one whole?',d),step('How many whole rows?',units),step('Multiply. How many packs in all?',units*d,units+' × '+d+' = □','Add '+d+' once for every row.')],{scale:d,groups:1})
 }
 if(L==='Power bank'||t.mixedSum){
   const [[x,a],[y,b]]=[...t.instruction.matchAll(/(\d+) (\d+)\/\d+/g)].map(m=>[+m[1],+m[2]])
   const whole=x+y,top=a+b,extra=Math.floor(top/n),rem=top%n
   const fractions=[[a,n],[b,n]],trade=rows(top,n)
   return model(say.sumMixed,
     'Tap to pack the blue pieces into whole rows. Count the extra pieces separately.',
     [...rows(x*n+a,n),...rows(y*n+b,n)],[
       step('Add the whole numbers. How many whole rows so far?',whole,x+' + '+y+' = □','Save the two part rows for later. Count only full rows.'),
       step('What denominator do you need?',n,a+'/'+n+' + '+b+'/'+n+' = □/□','All pieces have the same size. Keep the bottom number.',{view:fractions}),
       step('How many lit pieces are there altogether?',top,a+' + '+b+' = □   •   Keep '+n+' below','Add the tops only. A fraction can hold more than one whole.',{view:fractions}),
       step('The top is larger than the bottom. How many pieces can you trade for one whole?',n,top+'/'+n+' is improper   •   □/'+n+' = 1','A full row is one whole. How many pieces fill a row?',{view:fractions}),
       step('How many extra pieces are outside the full rows?',rem,top+' − '+n+' = □   •   '+n+'/'+n+' = 1','Trade one full row and count what remains.',{view:trade}),
       step('Add the new whole to the ones you saved. How many wholes now?',whole+extra,whole+' + '+extra+' = □   •   Keep '+rem+'/'+n,
         'Count the full rows. Keep the remaining pieces in their own row.',{view:rows(whole*n+top,n)})
     ],{packed:rows(whole*n+top,n),mixedSum:true})
 }
 if(k==='mixed'||L==='Cell bank'){
   const amounts=k==='mixed'?[parseInt(source.match(/\d+/)[0])]:refs.map(r=>r[0])
   const sum=amounts.reduce((a,b)=>a+b)
   // Begin with loose pieces so regrouping a single improper fraction visibly moves them.
   const loose=amounts.flatMap(a=>rows(a,n))
   if(k==='mixed'){
     const count=loose.length
     loose.forEach((bar,i)=>bar[0]=Math.floor(sum/count)+(i>=count-sum%count?1:0))
   }
   return model('A full row is one whole. Move loose pieces together to make as many full rows as you can.',
    'Tap to pack the blue pieces into whole rows. Count the extra pieces separately.',
    loose,[{...total(n),expand:false},
     ...(k==='mixed'?[]:[step('How many lit pieces are there altogether?',sum,amounts.join(' + ')+' = □','Add the tops of all three packs.',{expand:false})]),
     step('How many whole rows can you fill?',Math.floor(sum/n),sum+' ÷ '+n+' = □ whole rows + leftovers','Make groups of '+n+'. Count the complete groups.'),
     step('How many extra pieces are outside the full rows?',sum%n,sum+' − ('+Math.floor(sum/n)+' × '+n+') = □','Take out the whole rows. Enter zero if no loose pieces remain.')],{packed:rows(sum,n)})
 }
 if(k==='times'||['Beam splitter','Scanner feed','Pump split'].includes(L)||L==='Scanner draw'&&n===10){
   const draw=L==='Scanner draw'
   const [a,b]=draw?[t.start,n]:refs[0]
   const [take,groups]=k==='times'?refs[1]:L==='Pump split'?[1,2]:[2,3]
   const stored=a*n/b,per=stored/groups
   return model(draw?'Share only the stored charge in thirds. The scanner takes one group. Keep the other two.':
     'Start with the stored charge. The bottom number of the share tells how many equal groups to make. The top tells how many to take.',
     group,[[a,b]],[...(b===n?[]:rename(a,b,n)),
       ...(b===n?[step('How many small pieces hold charge?',stored,a+'/'+b+' stored','Count the blue pieces, leaving out the empty part.')]:[]),
       step('How many equal groups do you need?',groups,draw?'Use 1/3 of the charge':L==='Pump split'?'2 pumps':take+'/'+groups+' of '+a+'/'+b,
        'Use the bottom of the share, or the number of pumps.'),
       step('How many pieces in one equal group?',per,stored+' ÷ '+groups+' = □','Share just the stored pieces. Tap one group to mark it.'),
       step(draw?'How many pieces stay lit?':'How many pieces in the groups you need?',per*take,draw?stored+' − '+per+' = □':take+' × '+per+' = □',
         draw?'Take away one group. Leave two groups.':'Tap '+take+' groups. Count the marked pieces for the top number.')],{scale:n,groups})
 }
 if(L==='Solar boost'&&refs.length===1)refs=[[lit,n],...refs]
 if(L==='Beacon reserve')refs=[refs[0],[1,4]]
 if(L==='Scanner draw')refs=[[t.start,n],n===12?[1,6]:[t.start-3,n]]
 if(L==='Reserve'){
   const [begin,...changes]=t.instruction.match(/\d+\/\d+/g).map(f=>f.split('/').map(Number))
   refs=[begin,changes.at(-1)]
 }
 if(refs.length!==2)throw new Error('Missing lesson for '+L)
 const sub=k==='minus'||['Reserve','Beacon reserve','Scanner draw'].includes(L)
 const [a,b]=refs.map(([p,d])=>p*n/d)
 const steps=refs.flatMap(([amount,base],i)=>base===n?
    [step(i?'Count the small blue pieces on the second bar.':'Count the small blue pieces on the first bar.',amount,
     (i?(sub?'Used':'Added'):'Start')+'   •   □/'+n,'Count the highlighted row only.',{highlight:i,expand:true})]:
    rename(amount,base,n,i?'Second   ':'First   ').map(s=>({...s,highlight:i})))
 steps.push({...sub?left(a-b):combined(a+b),work:a+'/'+n+(sub?' − ':' + ')+b+'/'+n+' = □/'+n,
   tip:sub?'Subtract the top numbers. The piece size stays the same.':'Add the top numbers. Keep the same denominator.'})
 if(L==='Headroom')steps.push(step('How many spaces are still empty in one whole?',n-a-b,n+' − '+(a+b)+' = □','The full battery holds '+n+' pieces. Subtract what is lit.',{view:[[a+b,n]]}))
 return model(sub?'Use pieces of the same size. Take the second count away from the first.':
   'Use pieces of the same size. Add the counts. Keep the size of each piece the same.',
   refs.some(r=>r[1]!==n)?cut:mark,refs,steps,{scale:n})
}
