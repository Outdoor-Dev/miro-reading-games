// Each beat pairs one subtitle/recording with a snapshot of equal-length wholes.
// A topic can supply its own sequence without knowing anything about the scene.
const slide=(line,math,...bars)=>({line,math,bars})
const ready=[
 'Whiskers up! Let’s get this ship flying.',
 'Goggles on! I checked the engines. Mostly.',
 'Snack break later! We’ve got a ship to fix.'
]
const challenge=[
 'Nine lives, one mission! Put your fraction skills to the test. Let’s find our pilot!',
 'Goggles down, recruit! Time for a fraction challenge. Let’s get that signal back!',
 'I saved my best acorn for this! Ready for the big fraction challenge? Let’s fly!'
]
export const crashLines=['My whiskers! That was a landing?','Good news! The brakes work. Eventually.','Whoa! My snacks went into orbit!']
export function briefing(grade,skill,crew){
 if(skill==='mix')return [slide(challenge[crew],'Mixed Practice')]
 const high=grade===5
 const list={
  parts:[
   slide('One solar panel is one whole. Watch it split into equal parts.', '1 whole',[1,1]),
   slide('Five cells, all the same size. Count the dark ones too!', '5 equal parts',[5,5]),
   slide('Two glow. Three are dark. Together they still make five. Check which group you need.', '2 + 3 = 5',[2,5])],
  model:[
   slide(grade===2?'Here’s one whole panel. Let’s give it five equal cells.':'A fraction names part of a whole. Split this panel into five equal parts.', '1 whole',[5,5]),
   slide('The denominator, the bottom number, counts all five equal pieces.', '□/5',[2,5]),
   slide('Two light up. The numerator, the top number, counts the pieces we want. Two fifths are lit.', '2/5 lit',[2,5]),
   ...(grade===3?[slide('If we want the dark part instead, count the other three. Three fifths are dark.', '3/5 dark',[2,5])]:[])],
  line:[
   slide('From zero to one is one whole. Count the spaces between marks, not the marks themselves.', '0 → 1',[0,5,0]),
   slide('Five equal jumps make the whole. Each jump is one fifth.', '1 jump = 1/5',[1,5,1]),
   slide('Start at zero. Three jumps land on three fifths. The top counts jumps. The bottom stays five.', '3 jumps → 3/5',[3,5,3])],
  equiv:[
   slide('Equivalent fractions name the same amount. Here’s one half of a power bar.', '1/2',[1,2]),
   slide('Cut each half in two. Twice as many pieces, each half the size. The blue length stays the same.', '1/2 = 2/4',[1,2],[2,4]),
   slide(grade===3?'We doubled both numbers. One half and two fourths are equal!':'Multiply both numbers by the same factor. Dividing both by two takes us back to one half.', '1/2 × 2/2 = 2/4',[2,4],[1,2])],
  compare:[
   slide('Always start with equal-sized wholes. Line up the bars at the left edge.',grade===3?'2/5  or  4/5':'2/5  or  6/10',[2,5],grade===3?[4,5]:[6,10]),
   ...(grade===3?[slide('Both bars use fifths. The pieces are the same size, so compare the top numbers.', '2 < 4',[2,5],[4,5]),
   slide('Four fifths is longer. That makes two fifths the smaller fraction.', '2/5 < 4/5',[2,5],[4,5])]:
   [slide('Give both bars the same denominator. Split each fifth in two. Two fifths becomes four tenths.', '2/5 = 4/10',[4,10],[6,10]),
    slide(high?'Now compare the numerators. Six tenths is greater, even though both bars have ten pieces.':'Now count the blue tenths. Four is less than six, so the first bar is shorter.', '4/10 < 6/10',[4,10],[6,10])])],
  plus:high?[
   slide('To add, we need matching denominators, the bottom numbers. Let’s add one half and one sixth.', '1/2 + 1/6',[1,2],[1,6]),
   slide('Split each half in three. Multiply the top and bottom by three. One half becomes three sixths.', '1/2 = 3/6',[3,6],[1,6]),
   slide('Add the tops. Three plus one makes four sixths. The pieces are still sixths!', '3/6 + 1/6 = 4/6',[4,6])]:[
   slide('Let’s combine two fifths of a charge with one fifth. Check the denominators, the bottom numbers.', '2/5 + 1/5',[2,5],[1,5]),
   slide('They match! Both charges use fifths. Slide the lit pieces together.', '2 + 1 = 3',[3,5]),
   slide('Add the numerators, the top numbers. Keep five on the bottom because the pieces are still fifths.', '2/5 + 1/5 = 3/5',[3,5])],
  minus:high?[
   slide('To take one sixth away from one half, first give both fractions a common denominator.', '1/2 − 1/6',[1,2],[1,6]),
   slide('Split each half into three pieces. Multiply both numbers by three. One half becomes three sixths.', '1/2 = 3/6',[3,6]),
   slide('Remove one of those sixths. Two sixths remain. Subtract the tops and keep the piece size.', '3/6 − 1/6 = 2/6',[2,6])]:[
   slide('Four fifths of our battery is full. We need to use two fifths.', '4/5 − 2/5',[4,5]),
   slide('Both denominators are five. Each piece we take away is the same size as each piece we keep.', '4 − 2 = 2',[2,5]),
   slide('Subtract the numerators. Two pieces are left. They are still fifths, so we have two fifths.', '4/5 − 2/5 = 2/5',[2,5])],
  mixed:[
   slide('A mixed number has whole units and a fraction. Let’s turn seven fifths into a mixed number.', '7/5',[4,5],[3,5]),
   slide('Five fifths fill one whole row. Move five pieces together. Two pieces are left.', '7 = 5 + 2',[5,5],[2,5]),
   slide(high?'Divide seven by five. One whole group, remainder two. Keep fifths for the leftovers.':'Count one whole and two more fifths. Seven fifths is one and two fifths.', '7/5 = 1 2/5',[5,5],[2,5])],
  times:[
   slide('Multiplication can mean taking part of a part. Find half of two fifths.', '1/2 × 2/5',[2,5]),
   slide('Split every fifth in two. Half of the four blue pieces is two tiny pieces out of ten.', '2/5 = 4/10',[4,10],[2,10]),
   slide('Multiply the tops and multiply the bottoms. No matching denominators needed!', '(1 × 2) / (2 × 5) = 2/10',[2,10])],
  divide:[
   slide('A unit fraction has one on top. How many half packs fit into two wholes?', '2 ÷ 1/2',[1,1],[1,1]),
   slide('Each whole gives two halves. That makes four packs.', '2 × 2 = 4 packs',[2,2],[2,2]),
   slide('Now switch the order. Share one half between two pumps. Cut each half into two equal pieces.', '1/2 ÷ 2',[1,2]),
   slide('Each pump gets one of four equal pieces of the whole. That’s one fourth.', '1/2 ÷ 2 = 1/4',[1,4])]
 }
 return [slide(ready[crew],'Mission Briefing'),...list[skill]]
}
