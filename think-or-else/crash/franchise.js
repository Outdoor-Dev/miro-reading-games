// Display names never enter the numeric curriculum, score or storage keys.
export function editions(labels){
 const field=document.querySelectorAll('#sets label')
 const titles=labels.map((name,j)=>name+' ('+'ABC'[j]+')')
 field.forEach((el,j)=>el.querySelector('span').firstChild.nodeValue=labels[j]+' ')
 return titles
}

// The location flag is committed before any effects. No action key is involved.
export function takeStar(location,claim,reward){
 claim()
 reward(location)
}
export function showEquipment(lines){
 const host=document.querySelector('#viewer .agentTag')
 let bag=host.querySelector('#diveKit')
 if(!bag){
  bag=document.createElement('div');bag.id='diveKit';bag.setAttribute('aria-label','Mission gear')
  host.append(bag)
 }
 bag.textContent=lines.join('  •  ');bag.hidden=!lines.length
}
