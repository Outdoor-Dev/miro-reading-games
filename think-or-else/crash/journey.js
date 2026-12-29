// Shared station adapters. The original focused banks stay available for assignments.
// Model descriptors are data, so grading and diagnostics never parse rendered artwork.
const shares=['','','halves','thirds','fourths']
const word=['','','half','third','fourth']
const card=(parts,lit,shape='bar',unequal=false)=>({parts,lit,shape,unequal})
const line=(parts,lit)=>card(parts,lit,'line')
const choose=(list,offset)=>list.slice(offset).concat(list.slice(0,offset))
function early(t,j,set){
 const {site,label,number,grade}=t
 const d=2+(j+set)%3,other=d===4?3:d+1,shape=['circle','vertical','bar'][(j+2*set)%3]
 const f=[4,6,8][(set+j)%3],h=f/2,a=1+(set+j)%(f-1)
 let choices,example,skill,concept,instruction,idea,move,n,value,lit,marker,goal,guide,reason
 function pick(...list){
   choices=choose(list,(j*2+set+1)%3)
   n=list.length;value=choices.indexOf(list[0])+1
 }
 function fair(unfair=false){
   skill='parts';concept=unfair?'Unequal shares':'Equal shares'
   instruction=unfair?'Which plan is unfair to the '+d+' crew members?':'Which plan gives '+d+' crew members equal shares?'
   idea='Fair shares cover the same amount of space.'
   move='Count the pieces. Then compare sizes. A bigger piece gives someone extra.'
   pick(card(d,1,shape,unfair),card(d,1,shape,!unfair),unfair?card(d,1,shape==='bar'?'vertical':'bar'):card(other,1,shape))
   guide=d;goal=1
 }
 function equivalent(){
   skill='equiv';concept='Equivalent fractions'
   const b=[2,3,4][(j+set)%3],x=j===8?1:b-1
   instruction='Which strip covers exactly '+x+'/'+b+' of the same whole?'
   idea='Equivalent fractions name the same amount. Compare where the colors end.'
   move='Imagine cutting each piece in two. Each blue piece becomes a pair of smaller pieces.'
   example=card(b,x)
   pick(...[2*x,2*x-1,2*x+1].map(k=>card(2*b,k)))
   guide=b;goal=x
 }
 if(grade===2){
   skill='model';concept='Naming shares';guide=d;goal=1
   idea='A whole split into '+d+' equal pieces makes '+shares[d]+'.'
   move='Count all the pieces first. Then check how many are blue.'
   switch(j){
    case 0:case 7:case 16:fair(j===7);break
    case 1:case 10:case 14:
     instruction='Pick the '+['radar','life tank','gravity plate'][[1,10,14].indexOf(j)]+' with one '+word[d]+' blue.'
     pick(card(d,1,shape),card(other,1,shape),card(d,2,shape));break
    case 2:case 6:case 13:
     concept='Sharing equally';instruction='Share one supply among '+d+' stations. Send one station its fair share.'
     n=d;example=card(d,0,shape);value=1;break
    case 3:case 9:case 15:{
     concept='Same share, different shapes'
     instruction='Which square has the same blue amount as the sample?'
     const k=j===9?1:2
     example=card(4,k,set===1?'bar':'vertical')
     pick(...[k,k+1,k-1].map(x=>card(4,x,'kite')))
     guide=4;goal=k;idea='Equal shares can have different shapes.'
     move='Each square has four equal pieces. Count blue pieces, even when they are triangles.'
     break
    }
    case 4:case 11:case 17:
     concept='Completing a whole';goal=j===4?1:d-1
     example=card(d,goal,shape);n=d;value=d-goal
     instruction='Blue parts are ready. Supply only the missing parts to finish the whole.'
     move='Each dark piece needs one part. Trace just the dark pieces with a finger.';break
    case 5:case 12:
     concept='Making a whole';skill='parts';n=d;value=d;example=card(d,1,shape)
     instruction='One blue piece is one '+word[d]+'. Build a whole with pieces that size.'
     move='Count all pieces, including the blue one. A full set makes one whole.';break
    case 8:
     instruction='Pick a battery with exactly half its power in blue.'
     guide=4;goal=2;idea='Two equal groups make halves.'
     move='Pair each blue piece with a dark one. Check for leftovers.'
     pick(...[2,1,3].map(x=>card(4,x,shape)));break
   }
 }else{
   skill='model';guide=f;goal=a
   idea='The denominator below the line counts all equal parts. The numerator above counts the parts you want.'
   move='Count equal spaces in one whole, then mark the amount the station needs.'
   switch(j){
    case 0:case 6:
     concept='Unit fractions';instruction='One tank feeds '+f+' lines equally. Set the share for one line.'
     n=f;value=goal=1;example=card(f,0,shape)
     idea='A unit fraction is one of the equal pieces of a whole.';break
    case 1:case 10:
     concept='Building fractions';instruction='Set '+a+'/'+f+' of the '+(j===1?'radar sweep.':'oxygen supply.')
     n=f;value=a;example=card(f,0,shape);break
    case 2:case 13:
     concept='Remaining fractions';instruction='Blue fuel is reserved. Load the fraction shown in dark pieces.'
     example=card(f,a,shape);n=f;value=f-a
     move='Use the whole for the bottom number. Count only dark pieces for the top.';break
    case 3:case 7:case 16:
     skill='line';concept=j===16?'Beyond one':'Number lines'
     idea='Count equal jumps from 0 to 1 for the denominator. Keep the same jump size past 1.'
     move='Start at zero. Count spaces, not tick marks. The top number tells how many jumps to make.'
     if(j===3){instruction='Set the fraction marked by the diamond.';marker=a;n=f;value=a}
     else{
       const k=j===16?f+a:a
       instruction='Which diamond marks '+k+'/'+f+'?'
       pick(...[k,k-1,k+1].map(x=>line(f,x)))
       if(j===16)reason='One whole uses '+f+' jumps. How many more jumps reach '+k+'/'+f+'?'
     }
     break
    case 4:case 11:
     concept='One whole';instruction='Which panel has exactly one whole blue?'
     idea='One whole means every equal piece in a single panel.'
     pick(...[f,f-1,h].map(x=>card(f,x,shape)));goal=f;break
    case 5:case 9:case 12:case 17:{
     skill='compare'
     const same=j===5||j===12,more=j<=9
     concept=same?'Comparing like denominators':'Comparing like numerators'
     instruction='Same size tanks. Which has '+(more?'more':'less')+' blue fuel?'
     idea=same?'With equal size pieces, compare how many you have.':'With the same number of pieces, compare the size of each piece.'
     move=same?'Compare the top numbers, then check whether you need more or less.':'More equal parts in a whole means smaller pieces. Check the bottom numbers.'
     const pair=same?[card(f,h+1),card(f,h),card(f,h-1)]:[card(3,2),card(4,2),card(f===4?6:f,2)]
     if(!more)pair.reverse()
     pick(...pair);goal=same?h:2;guide=same?f:4
     break
    }
    case 8:case 14:equivalent();break
    case 15:
     concept='Building fractions'
     instruction='Send '+a+' jumps of 1/'+f+'. Pick the matching signal.'
     pick(...[a,a-1,a+1].map(x=>card(f,x,shape)));break
   }
 }
 const bars=[[goal,guide]]
 if(skill==='equiv')bars.push([0,2*guide])
 if(skill==='compare')bars.splice(0,1,...choices.map(c=>[c.lit,c.parts]))
 const steps=[
   {work:'One whole',prompt:'How many equal pieces in the first practice strip?',count:bars[0][1],tip:'Mark each part once, including any dark ones.'},
   {work:'Trace the parts',prompt:reason||'How many blue pieces in that first strip?',count:bars[0][0],tip:reason?'Count on from one whole to the target.':'Count only the blue parts.'}
 ]
 if(concept==='Completing a whole'||concept==='Remaining fractions'){
   steps.push({work:'Find what is left',prompt:'How many dark parts are still free?',count:guide-goal,tip:'Start with all the parts. Take away the blue ones.'})
 }
 if(concept==='Making a whole'){
   steps.push({work:'Fill every space',prompt:'How many pieces this size fill the whole strip?',count:guide,tip:'Include the blue piece and all the dark ones.'})
 }
 if(skill==='line'){
   steps[1].work='Measure in jumps'
   if(!reason)steps[1].prompt='How many jumps from zero cover the blue length?'
   steps[1].tip='Count each blue space as one jump.'
 }
 if(skill==='compare'){
   const sizes=choices.map(c=>c.lit/c.parts)
   const target=instruction.includes('more')?Math.max(...sizes):Math.min(...sizes)
   const same=choices.every(c=>c.parts===choices[0].parts)
   const bar=choices[sizes.indexOf(target)]
   steps.push({work:'Compare the strips',prompt:(same?'How many blue pieces':'How many equal pieces in all')+' in the strip with '+(instruction.includes('more')?'most':'least')+' blue?',count:same?bar.lit:bar.parts,tip:move})
 }
 if(skill==='equiv')steps.push({work:'Split each piece into two',prompt:'How many little pieces match the blue length?',count:goal*2,tip:'Mark a pair in the lower strip for each blue part above.'})
 const plan={bars,steps,idea,move,math:concept,explore:'Mark pieces to compare.',why:move,answer:label+' online!',retry:()=>move,retryLines:[move]}
 return {site,label,number,grade,base:true,kind:'console',start:0,rows:1,integer:grade===2||!!choices,
  skill,concept,objective:concept,instruction,plan,n,value,example,marker,choices,hints:[idea,move]}
}

export function journey(rows,grade,set,skill,room){
 return rows.map((t,i)=>{
   if(grade<4&&skill==='mix')return early(t,room*6+i,set)
   if(grade>=4&&i%2===0&&['plus','minus','times'].includes(t.skill)){
     const [a,b]=t.refs.map(r=>r.join('/')),unit=['charge','coolant','thrust'][room]
     t.instruction=t.skill==='plus'?'Combine '+a+' and '+b+' of full '+unit+'. Set the total.':
       t.skill==='minus'?'Start with '+a+' of full '+unit+'. Use '+b+' of the full amount. Set what remains.':
       'Route '+a+' of a '+unit+' supply that is '+b+' full. Set the amount sent.'
   }
   return t
 })
}
