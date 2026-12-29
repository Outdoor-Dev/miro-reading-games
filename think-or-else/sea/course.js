import {moneyHints} from './money.js'
import {voyages,field,targetDepth,helps} from './bank.js'
export const titles=['The Silent Bridge','Coral Canyon','The Shipwreck','The Time Vortex']
export const names={place:'Place value',build:'Building numbers',compare:'Comparing numbers',step:'Changing depth',coins:'Counting coins',pay:'Making change',round:'Rounding whole numbers',fact:'Equal groups',decimal:'Decimal place value',order:'Comparing decimals',cash:'Dollars and cents',near:'Rounding decimals',scale:'Multiplying by 100',cost:'Cost and change',half:'Decimal midpoints',sum:'Decimal operations',total:'Total cost',sequence:'Ordering numbers'}
export const guides={...helps,
 step:['Rising means getting closer to the surface.','At 84 feet, rising 10 feet leaves 74 feet.','Subtract the rise from the starting depth.'],
 coins:['A quarter is 25 cents. A dime is 10 cents.','A quarter and a dime make 35 cents.','Start at 25. Count up by ten for each dime.'],
 pay:['Change is the amount left after paying.','One dollar equals 100 cents. Spending 40 cents leaves 60 cents.','Count up from the price to the amount paid.'],
 fact:['Each pack holds the same number.','Three packs of four give 4 + 4 + 4.','Multiply the number of packs by the flares per pack.'],
 cash:['Use two digits for cents.','Six cents is $0.06. Sixty cents is $0.60.','Put dollars before the point and cents after it.'],
 cost:['Find the cost of both items first.','Two $1.25 items cost $2.50 together.','Subtract the total from the money you started with.'],
 total:['Total means put the costs together.','30 cents and 40 cents make 70 cents.','Add the cents first. Every 100 cents makes a dollar.'],
 sequence:['Match each place, starting on the left.','204 comes before 240 because it has fewer tens.','Find the least, then compare the remaining pair.']}
export const choices=g=>globalThis.options33('bermuda',g)
export const depthLabel=(g,u)=>g<4?String(u):(u/100).toFixed(2)
export function course(g,set,k){
 const generated=k==='mix'?null:globalThis.make33('bermuda',g,set,k)
 return titles.flatMap((stage,s)=>Array.from({length:6},(_,i)=>{
  let prompt,options,idx,category,tips,correct,depth=i===5
  if(depth){
   category=['build','round','decimal','half'][g-2]
   prompt=field[g-2][s];correct=depthLabel(g,targetDepth[g-2][s])
  }else if(generated){
   let code
   ;[prompt,options,idx,tips,,code]=generated[s*5+i]
   category=({53:'place',54:'build',55:g<4?'compare':'order',56:'sequence',57:g<4?'round':'near',58:'decimal',60:'sum',62:'total',63:'pay'})[code]
   if(category==='near')tips=guides.near
   if(category==='sequence'&&g>3)tips=[guides.order[0],guides.order[1],'Compare left to right. Put the smallest reading first.']
   if(category==='sum')tips=guides.sum
  }else{
   ;[prompt,options,idx,category]=voyages[set][g][s][i]
   prompt=prompt.replace(/We counted (\d+) \w+. What is the value of the (\d)\?/,'What is the value of the $2 in $1?')
    .replace(/The (?:sonar reads|dial shows) ([\d.]+)\. What is the value of the (\d)\?/,'What is the value of the $2 in $1?').replace(' 1 cents',' 1 cent')
  }
  tips=moneyHints(g,category)??tips??guides[category]
  if(g===2&&depth)tips=['Each ten is a group of ten ones.','Three tens and six ones make 36.','Set the tens first. Then adjust the ones.']
  if(category==='build'&&g===3)tips=['Each part names the value in one place.','300 + 20 + 4 makes 324.','Find the hundreds digit, then tens, then ones.']
  if(category==='decimal'&&prompt.includes('hundredths')&&!prompt.includes('tenths'))tips=['One hundredth is one of 100 equal parts.','Eight hundredths is 0.08. Twenty hundredths is 0.20.','Use two digits after the point. Check the tens and ones of your count.']
  const concept=category+(depth?'-depth':category==='decimal'&&!prompt.includes('value')?'-build':'')
  correct??=String(options[idx])
  return {stage,prompt,options:options?.map(String),concept,category,name:names[category],tips,depth,correct,tries:[],hints:0,attempts:0}
 }))
}
// The live gauge renders the chosen value, never the answer key.
export function model(text){
 if(!text)return []
 return text.split(' → ').map(n=>{
  const [whole,part='']=n.replace(/[^\d.]/g,'').split('.')
  return [...whole,...part].map((digit,i)=>[digit,['1000','100','10','1','0.1','0.01','0.001'][4-whole.length+i]])
 })
}
