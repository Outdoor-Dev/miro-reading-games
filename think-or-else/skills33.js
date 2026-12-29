const library33={
 area51:[['parts','model'],['model','line','equiv','compare'],['equiv','compare','plus','minus','mixed'],['compare','plus','minus','times','divide','mixed']],
 bermuda:[['place','build','larger','cash'],['place','round','larger','order','cash'],['read','larger','order','cash'],['read','round','larger','order','calc','cash']],
 carnival:[['coins','cost','change','story'],['coins','cost','change','tickets'],['cost','change','tickets','story'],['cost','change','tickets','story']],
 gravity:[['shape','length'],['area','rim','length'],['area','rim','angle','mirror'],['volume','point','area','rim']]
}
const labels33={parts:'Equal parts',model:'Fraction models',line:'Number lines',equiv:'Equivalent fractions',compare:'Comparing fractions',plus:'Adding fractions',minus:'Subtracting fractions',times:'Multiplying fractions',divide:'Dividing with unit fractions',mixed:'Mixed numbers',place:'Place value',build:'Expanded form',larger:'Comparing numbers',order:'Ordering numbers',round:'Rounding',read:'Decimal place value',calc:'Decimal operations',cash:'Money & change',coins:'Counting coins',cost:'Total cost',change:'Making change',tickets:'Ticket problems',story:'Word problems',shape:'Shapes',length:'Length',area:'Area',rim:'Perimeter',angle:'Angles',mirror:'Line symmetry',volume:'Volume',point:'Coordinates'}
function options33(game,g){
 let entries=(library33[game]?.[g-2]||[]).map(k=>[k,g>=4&&k==='larger'?'Comparing decimals':g>=4&&k==='order'?'Ordering decimals':g===4&&k==='read'?'Tenths and hundredths':labels33[k]])
 return {mix:'Mixed practice',...Object.fromEntries(entries)}
}
function make33(game,g,s,k,length=20){
 const pool=library33[game][g-2]
 return Array.from({length},(_,i)=>{
 let n=(i*7+s*23)%60,t=k==='mix'?pool[(i+s)%pool.length]:k,
 a=2+n%7,b=3+Math.floor(n/7),p,v,d,h,m=null,r,wrong,unit='',code
 const F=(x,y)=>x+'/'+y,usd=x=>'$'+(x/100).toFixed(2),pair=(x,y)=>'('+x+', '+y+')'
 if(['parts','model','line','equiv','compare','plus','minus','times','divide','mixed'].includes(t)){
 d=g===2?2+n%3:g===3?[3,4,6,8][(i+s)%4]:[3,4,6,8,10,12][n%6];a=1+Math.floor(n/(g===2?3:6))%(d-1)
 let x=F(a,d),bright=i%2===0
 if(t==='parts'||t==='model'||t==='line'){
 m=t==='line'?{kind:'numberline',n:d,at:a}:{kind:(i+s)%2?'bar':'circle',n:d,shaded:a}
 if(t==='parts'){code=43;let mode=(Math.floor(i/3)+s)%3;p=['How many equal parts in all?','How many parts are lit?','How many parts are dark?'][mode];v=[d,a,d-a][mode];h=['Count only the parts the question asks for.','A panel with 2 lit and 1 dark has 3 parts in all.',mode?'Touch each matching section once.':'Count lit and dark parts together.']}
 else{code=t==='line'?47:44;let z=t==='line'||bright?a:d-a;p=t==='line'?'Which fraction marks the dot?':'What fraction of the panel is '+(bright?'lit':'dark')+'?';v=F(z,d);wrong=[F(z-1,d),F(z+1,d)];h=['The bottom number counts all equal intervals or pieces.','3 out of 5 equal parts means 3/5.',t==='line'?'Count jumps from zero to the dot.':'Count the requested pieces for the top number.']}
 }else if(t==='equiv'){
 d=(g===3?[2,3,4]:[2,3,4,5,6])[(i+s)%(g===3?3:5)]
 a=1+Math.floor((i+2*s)/3)%(d-1);x=F(a,d)
 code=45;let f=g===4&&d===2?3:2;p='Which fraction equals '+x+'?';v=F(a*f,d*f);wrong=[F(a*f-1,d*f),F(a*f+1,d*f)];h=['Scale both numbers by the same factor.','1/2 = 2/4 because both numbers doubled.','Multiply the top and bottom by '+f+'.']
 }else if(t==='compare'){
 if(g===4){d=[2,3,4,5,6][(i+s)%5];a=d===2?1:1+Math.floor(n/5)%(d-1);x=F(a,d)}
 code=46;let y=g===3?F(a+1,d):F(2*a+(n%2?1:-1),2*d),big=(i+s)%2===0
 p='Which is '+(big?'larger':'smaller')+'?';v=big===(g===3||n%2===1)?y:x;wrong=[v===y?x:y,'Equal'];p+=' '+x+' or '+y
 h=['Compare equal-sized parts.','3/8 is more than 2/8 because 3 is greater than 2.',g===3?'Compare the top numbers.':'Double both numbers in the first fraction before comparing.']
 }else if(t==='mixed'){
 code=52;let w=1+n%5;p='Write '+F(w*d+a,d)+' as a mixed number.';v=w+' '+x;wrong=[(w+1)+' '+x,w+' '+F(a+1,d)]
 h=['One full group of the bottom number makes a whole.','7/3 makes 2 whole groups with 1/3 left.','Divide the numerator by '+d+'. Use the remainder on top.']
 }else if(t==='times'||t==='divide'){
 let f=2+n%6
 if(t==='times'){code=50;p=x+' × '+F(2,f+1)+' = ?';v=F(2*a,d*(f+1));wrong=[F(a,d*(f+1)),F(2*a+1,d*(f+1))];h=['Multiply tops together and bottoms together.','1/2 × 2/3 = 2/6.','Start with '+a+' × 2 on top.']}
 else{code=51;if(i>=17)b=3+(i+s)%6;if(i%2){p=F(1,d)+' ÷ '+b+' = ?';v=F(1,d*b);wrong=[F(1,d*b+1),F(1,d*b-1)]}else{p=b+' ÷ '+F(1,d)+' = ?';v=b*d}
 h=['Think about the size of each group.','2 ÷ 1/3 means 6 thirds. Splitting 1/3 in two gives 1/6.',i%2?'Split the unit into even tinier parts. Multiply the denominator by '+b+'.':'Each whole contains '+d+' pieces. Count all the pieces.']}
 }else{
 if(g===5&&i%3===2){d=[2,3,4][(i+s+Math.floor(i/3))%3];a=1+Math.floor(n/4)%(d-1);x=F(a,d)}
 let add=t==='plus',mul=g===5?(i%3===2?3:2):1,num=g===5?(add?1:a):add?1:1,den=d*mul
 code=add?48:49;p=(add?x:F(a+1,d))+(add?' + ':' − ')+F(num,den)+' = ?'
 let z=(a+(add?0:1))*mul+(add?num:-num);v=F(z,den);wrong=[F(z-1,den),F(z+1,den)]
 h=['Use equal denominators before combining fractions.',g===5?'1/3 becomes 2/6 when both numbers double.':'2/5 + 1/5 = 3/5. The size of each piece stays the same.',(g===5?'Multiply both numbers in the first fraction by '+mul+'. ':'')+(add?'Add':'Subtract')+' the numerators and keep '+den+' below.']
 }
 }else if(['place','build','read','larger','order','round','calc'].includes(t)){
 let z=123+(n*137)%860,places=g===5?3:g===4?2:0,base=10**places,fmt=u=>(u/base).toFixed(places)
 if(t==='place'||t==='read'){
 code=places?58:53;let pos=places?1+n%places:n%3,digitIndex=places?pos+2-places:2-pos
 z=Number(String(z).replaceAll('0','4'));let digit=String(z)[digitIndex],name=(places?['ones','tenths','hundredths','thousandths']:['ones','tens','hundreds'])[pos]
 p='What is the value of the '+name+' digit in '+fmt(z)+'?';v=fmt(+digit*(places?10**(places-pos):10**pos))
 wrong=[1,2].map(j=>fmt(+digit*10**(((places?places-pos:pos)+j)%3)))
 h=['A digit gets its value from its place.',places?'In 0.36, the 3 is worth 0.30.':'In 265, the 6 is worth 60.',places?'Count '+pos+' places to the right of the point.':'Find the '+name+' column, then count how many '+name+' there are.']
 }else if(t==='build'){code=54;p=Math.floor(z/100)+' hundreds, '+Math.floor(z/10)%10+' tens, '+z%10+' ones. Which number?';v=z;h=['Line up hundreds, tens and ones.','2 hundreds, 0 tens and 6 ones make 206.','Use 0 for any empty place.']}
 else if(t==='round'){code=57;let step=n%2?10:100,place=places?(step===10?'hundredth':'tenth'):(step===10?'ten':'hundred'),ans=Math.round(z/step)*step
 p='Round '+fmt(z)+' to the nearest '+place+'.';v=fmt(ans);wrong=[fmt(ans+step),fmt(ans-step)]
 h=['Look one place to the right of the rounding place.','5 or more rounds up. For example, 68 rounds to 70 to the nearest ten.','Find the '+place+' place. Use the next digit to decide.']}
 else if(t==='calc'){code=60;let sub=i%2;p=fmt(z)+(sub?' − ':' + ')+fmt(a*11)+' = ?';let ans=z+(sub?-1:1)*a*11;v=fmt(ans);wrong=[fmt(ans+10),fmt(ans-1)];h=['Line up the decimal points.','0.35 + 0.02 = 0.37.','Start in the thousandths column.']}
 else{
 let [l,u,w]=[z,z+1+n%9,z+11+n%21].map(fmt)
 if(t==='larger'){code=55;p='Which depth is '+(i%2?'smallest':'greatest')+'?';v=i%2?l:w;wrong=[u,i%2?w:l]}
 else{code=56;p='Order the readings from least to greatest.';v=[l,u,w].join(' → ');wrong=[[u,l,w],[w,u,l]].map(ar=>ar.join(' → '))}
 h=['Start at the left. Compare matching places.','2.15 is less than 2.51 because 1 tenth is less than 5 tenths.'.replace(/^.*$/,g<4?'412 is smaller than 421 because 1 ten is less than 2 tens.':'2.15 is less than 2.51 because 1 tenth is less than 5 tenths.'),'Stop at the first digit that is different.']
 }
 }
 else if(game==='gravity'){
 const length=3+n%10,width=2+Math.floor(n/10)
 if(t==='shape'){
 code=66;let names=['triangle','square','pentagon','hexagon','octagon'],sides=[3,4,5,6,8],j=n%5
 if(i%2){p='How many '+(i%4===1?'sides':'corners')+' on a '+names[j]+' panel?';v=sides[j]}
 else{p='Which panel has '+sides[j]+' straight sides?';v=names[j];wrong=[names[(j+1)%5],names[(j+3)%5]]}
 h=['Trace the outline. Count each edge once.','A rectangle has four edges and four corners.','Sketch the panel and mark your starting point.']
 }else if(t==='length'){
 code=67;p='A cable starts at '+b+' cm and ends at '+(b+n+4)+' cm. How long is it?';v=n+4;unit=' cm';h=['Find the distance between the two marks.','A line from 3 to 8 is 5 units long.','Subtract the start from the end.']
 }else if(t==='area'||t==='rim'){
 code=t==='area'?68:69;p='The hatch is '+length+' m by '+width+' m. Find its '+(t==='area'?'area.':'perimeter.')
 v=t==='area'?length*width:2*(length+width);unit=t==='area'?' m²':' m'
 h=t==='area'?['Area counts the unit squares inside.','A 3 by 4 floor has 3 rows of 4 squares.','Multiply '+length+' by '+width+'.']:['Perimeter is the distance around the outside.','A 3 by 4 rectangle has sides 3, 4, 3, 4.','Add the length and width, then double the sum.']
 }else if(t==='angle'){
 code=70;let z=10+n*5%165;z=i%6===0?90:z;p='Classify a '+z+'° turn.';v=z===90?'Right':z<90?'Acute':'Obtuse';wrong=['Right','Acute','Obtuse'].filter(x=>x!==v)
 h=['Use a square corner as a benchmark.','A 45° turn is acute. A 125° turn is obtuse.','Compare the angle with 90°.']
 }else if(t==='mirror'){
 code=73;let j=n%5;p='How many lines of symmetry does '+['a square','a non-square rectangle','an equilateral triangle','a regular hexagon','a regular pentagon'][j]+' have?';v=[4,2,3,6,5][j]
 h=['Think of folding the figure in half.','A non-square rectangle folds across its middle in two directions.','Check horizontal, vertical and diagonal folds. Only exact matches count.']
 }else if(t==='volume'){
 code=71;p='Cargo box: '+length+' by '+width+' by '+a+' cm. Find its volume.';v=length*width*a;unit=' cm³'
 h=['Find the area of one layer first.','A 3 by 2 layer holds 6 cubes. Two layers hold 12 cubes.','Multiply the base area by '+a+'.']
 }else{
 code=72;let x=n%10+1,y=Math.floor(n/10)+1;if(y===x)y+=2
 p='From (0, 0), fly '+x+' right and '+y+' up. Where are you?';v=pair(x,y);wrong=[pair(y,x),pair(x,y+1)];h=['The first coordinate tells how far across.','Moving 2 right and 4 up lands at (2, 4).','Use the rightward distance first and the upward distance second.']
 }
 }else{
 let price=10+n%31,paid=100,amt,fmt=g<4?x=>x+'¢':usd
 const item=['popcorn','a ride','a game','a prize'][Math.floor(i/5)]
 if(t==='coins'){
 code=61;let qtr=n%3,dimes=1+Math.floor(n/3)%3,penny=1+Math.floor(n/9)
 p=qtr+' quarter'+(qtr===1?'':'s')+', '+dimes+' dime'+(dimes===1?'':'s')+', '+penny+' penn'+(penny===1?'y':'ies')+'. How much?';amt=25*qtr+10*dimes+penny
 h=['Start with the largest coin.','One quarter and one dime make 35 cents.','Count by 25s, then 10s, then ones.']
 }else if(t==='change'||(t==='cash'&&i%2===1)){
 code=63;paid=g<4?100:500;price=g<4?15+n:109+6*n
 p='Pay '+fmt(paid)+' for '+item+' costing '+fmt(price)+'. How much change?';amt=paid-price
 h=['Change is the money left after paying.','Pay 50¢ for a 30¢ snack and get 20¢ back.','Start at the price and count up to the amount paid.']
 }else if(t==='tickets'){
 code=64;let q=2+n%8,f=2+Math.floor(n/8)
 if(i%2){p='Split '+q*f+' tickets equally among '+q+' friends. How many each?';v=f}
 else{p=q+' riders each need '+f+' tickets. How many tickets in all?';v=q*f}
 h=['Decide whether you need the total or the size of a group.','4 groups of 3 make 12. Sharing 12 among 4 gives 3 each.',i%2?'Divide the total by the number of friends.':'Multiply the riders by the tickets per rider.']
 }else if(t==='story'){
 code=65;let z=21+n
 if(g===2){p='Cat had '+z+' tickets and spent '+a+'. Squirrel gave her '+b+'. How many now?';v=z-a+b}
 else{p=a+' packs have '+b+' tickets each. The crew uses '+(a+1)+'. How many remain?';v=a*b-a-1}
 h=['Work out what happens first.','If you have 10 and spend 3, you have 7 left.',g===2?'Subtract what Cat spent. Add the gift.':'Multiply to find the total. Then subtract the tickets used.']
 }else{
 code=62;let f=g<4?price:100+6*n,j=g<4?5+Math.floor(n/3):65+n*2
 p='Pay '+fmt(f)+' for '+item+' and '+fmt(j)+' for juice. Total cost?';amt=f+j
 h=['Total means put both prices together.','25¢ and 10¢ cost 35¢ together.','Add the cents first. Every 100 cents makes a dollar.']
 }
 if(amt!==undefined){v=fmt(amt);wrong=[fmt(amt+5),fmt(amt-2)]}
 }
 if(!wrong)wrong=[v+1,v-1]
 let c=(i*7+Math.floor(i/4)+s+g)%3
 let opts=wrong.map(x=>String(x)+unit);opts.splice(c,0,String(v)+unit)
 return [p,opts,c,h,m,code]
 })
}
