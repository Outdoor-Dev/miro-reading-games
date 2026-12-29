// Examples use other amounts. Keep the question, its solution and category intact.
const coins=[
 'A quarter is 25 cents. A dime is 10 cents.',
 'For example, start with a quarter. Count one dime more to reach 35 cents.',
 'Start at 25. Count up by ten for each dime.'
]
const total=[
 'Total means put both prices together.',
 'For example, 20 cents and 10 cents make 30 cents together.',
 'Add the tens, then the ones. Trade ten ones for a ten if you can.'
]
const decimalTotal=[
 'To find the total, add the prices. Line up the decimal points on your scratchpad.',
 'For example, 80 cents plus 45 cents makes 125 cents. That’s one dollar and 25 cents.',
 'Add pennies, then dimes, then dollars. Trade ten pennies for a dime and ten dimes for a dollar.'
]
const change=[
 'Change is the money left after paying.',
 'For example, from 67 cents, jump 3 cents to 70, then 30 more to 100. The two jumps make 33 cents.',
 'Start at your price. Jump to the next ten, then to 100. Add the jumps to find your change.'
]
const change3=[
 change[0],
 'For example, from 48 cents, count 2 more to 50, then two quarters to a dollar. That’s 52 cents in change.',
 'Count up from your price to a dollar. Add the jumps. Check that the price and change make 100 cents.'
]
const change4=[
 'Change is the difference between what you paid and the price. Count up in cents, then dollars.',
 'For example, from $2.60, add 40 cents to reach $3.00. Two more dollars gets you to $5.00.',
 'Find the cents to the next dollar. Count the dollars left to reach five. Put both amounts together.'
]
const change5=[
 'Subtract the price from what you paid. Line up the decimal points on your scratchpad.',
 'For example, trade one of five dollars for ten dimes. Trade a dime for ten pennies. You still have five dollars.',
 'Start with four dollars, nine dimes and ten pennies. Subtract the price from right to left. Check by adding back the price.'
]
const twoItems=[
 'Find the cost of both items first.',
 'For example, two items at $1.35 each cost $2.70 together.',
 'Double your price. Line up the decimal points and subtract the total from $10.00. Add back the total to check.'
]
export function moneyHints(grade,category){
 switch(category){
  case 'pay': return [change,change3,change4,change5][grade-2]
  case 'coins':return coins
  case 'total':return grade<4?total:decimalTotal
  case 'cost':return twoItems
 }
}
