// Match the actual assessed skill. Only specialize regrouping practice if
// repeated difficulty occurred on subtraction with a place exchange.
function exchange(q){
 const pair=q.prompt?.match(/^(\d+(?:\.\d+)?) − (\d+(?:\.\d+)?)/)
 if(!pair)return false
 const digits=x=>Math.round(Number(x)*1000).toString().padStart(8,'0')
 const left=digits(pair[1]),right=digits(pair[2])
 return [...left].some((n,i)=>n<right[i])
}
export const practice={
 place:'Put digits on a place-value chart. Move one digit to a new column and explain how its value changes.',
 build:({rows})=>rows.every(q=>q.depth)?'Build numbers with tens and ones. Say the expanded form, then write the number without the blocks.':'Build numbers on a hundreds, tens and ones chart. Match expanded form to standard form, then cover the chart and try again.',
 step:'Mark a starting depth on a number line. Move back by tens or hundreds for each rise, then check by adding.',
 compare:'Place two numbers side by side. Compare the largest place first and explain which digit decides.',
 coins:'Count mixed coins, starting with a quarter and adding dimes. Change the number of dimes and count again.',
 pay:({grade})=>grade<4?'Use coins to count up from the price to the next ten cents, then to a dollar. Add the jumps and check against the price.':grade===4?'Count from the price to the next dollar, then up to the amount paid. Check by adding the change to the price.':'Line up decimal points and exchange a dollar for dimes, then a dime for pennies. Subtract and check by adding the price back.',
 round:'Mark the two neighboring multiples of ten or one hundred. Use the midpoint to decide which is closer.',
 fact:'Make equal groups of objects. Write a repeated sum and match it to a multiplication fact.',
 decimal:'Build decimals on a place-value chart. Read each digit’s value, then write a new decimal without the chart.',
 order:'Align decimal points and fill empty places with zeros. Compare from the left and check on a number line.',
 cash:'Write prices using two places for cents. Match each price to coins and check where a zero is needed.',
 near:'Plot decimals between neighboring tenths or hundredths. Mark the midpoint and round to the closer end.',
 scale:'Track each digit on a place-value chart as you multiply by ten twice. Predict the new value before writing it.',
 cost:'Double the price of one item, then subtract the total from the payment. Add the change back to check.',
 half:'Plot both endpoints on a decimal number line. Count equal steps from each end to find the midpoint.',
 sum:({rows})=>rows.filter(q=>(q.tries.length>1||q.hints)&&exchange(q)).length>=2?
 'Model subtraction with a decimal place-value chart. Trade one unit for ten of the next smaller unit, then repeat on paper without the chart.':
 'Line up decimal points, add placeholder zeros and estimate the result. Check each calculation with the opposite operation.',
 total:({grade})=>grade<4?'Combine two prices using tens and ones. Trade ten pennies for a dime, then try again without coins.':'Add two prices with decimal points aligned. Trade pennies for dimes and dimes for dollars, then check by estimating.',
 sequence:'Order three readings by comparing matching places from left to right. Verify the order on a number line.'
}
