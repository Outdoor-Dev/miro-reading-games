import {choices as geometry} from './curse/lessons.js'
const $=x=>document.querySelector(x), all=x=>[...document.querySelectorAll(x)];
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('pageshow',()=>{if(!location.hash||location.hash==='#home')window.scrollTo({top:0,behavior:'instant'})})
function route(){
 const hash=location.hash.slice(1),page=['crew','teachers','about','missions'].includes(hash)?hash:'home';
 all('main>div,main>section').forEach(el=>el.hidden=el.id!==(page==='missions'?'home':page));
 all('.bar a').forEach(el=>{if(el.hash==='#'+page)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 if(page==='missions')$('#missions').scrollIntoView();else window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);route();
const tabs=all('.tabs button'),grade=$('#grade'),skill=$('#skill'),level=$('#level');
function filter(){
 const lang=tabs[2].getAttribute('aria-pressed')==='true';
 $('#later').hidden=!lang;$('.cards').hidden=lang;skill.parentElement.hidden=lang;
 all('#missions article').forEach((card,i)=>{card.hidden=!!skill.value&&skill.value!==card.dataset.topic;card.querySelector('.grades').textContent=grade.value?'Grade '+grade.value:'Grades 2–5'});
 for(const play of all('[data-game]'))play.href=missionURL(play.dataset.game,grade.value)
}
const missions={
 pharaoh:{path:'curse/',sets:['Scarab','Sphinx','Cobra']},
 area51:{path:'crash/',sets:['Cosmic','Lunar','Eclipse']},
 bermuda:{path:'sea/',sets:['Reef','Abyss','Atlantis']}
}
function missionURL(game,g,focus,set){
 const url=new URL(missions[game].path,location.href)
 if(g)url.searchParams.set('grade',g)
 if(focus)url.searchParams.set('focus',focus)
 if(set)url.searchParams.set('set',set)
 return url.href
}
function practice(game,g){
 if(game==='area51'&&g<4)return {mix:'Fraction adventure'}
 const choices=game==='pharaoh'?geometry(g):window.options33(game,g)
 const {mix,...skills}=choices
 return {...skills,mix:'Mixed Practice'}
}
tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));filter()});
$('#toMath').onclick=()=>{skill.selectedIndex=0;tabs[1].click()};
grade.onchange=()=>{if(grade.value){level.value=grade.value;teacher()}filter()};skill.onchange=filter;filter();

for(const card of all('#missions .live')){
 const play=card.querySelector('a.cta'),game=play.dataset.game
 card.querySelector('.cover').onclick=()=>play.click()
 const panel=document.createElement('details')
 panel.className='skillList'
 panel.innerHTML='<summary>Explore Skills</summary><small>Choose a skill, then pick a question set at check-in. Options include '+missions[game].sets.join(', ')+'.</small>'
 panel.firstElementChild.setAttribute('aria-label','Explore Skills for '+card.querySelector('h3').textContent)
 for(let g=2;g<=5;g++){
  const row=document.createElement('section')
  row.innerHTML='<h4>Grade '+g+'</h4><div></div>'
  for(const [focus,label] of Object.entries(practice(game,g))){
   const link=document.createElement('a')
   link.href=missionURL(game,g,focus);link.textContent=label
   link.setAttribute('aria-label','Grade '+g+' · '+label)
   row.lastElementChild.append(link)
  }
  const sync=()=>row.hidden=!!grade.value&&+grade.value!==g
  grade.addEventListener('change',sync);sync()
  panel.append(row)
 }
 play.after(panel)
}

const game=$('#game'),target=$('#target'),set=$('#teacherSet'),field=$('#manual'),message=$('#message')
function teacher(){
 const key=game.value+level.value
 if(target.dataset.group!==key){
  target.dataset.group=key
  target.replaceChildren(...Object.entries(practice(game.value,+level.value)).map(([k,v])=>new Option(v,k)))
 }
 if(set.dataset.game!==game.value){
  set.dataset.game=game.value
  set.replaceChildren(...missions[game.value].sets.map((name,i)=>new Option(name+' (Set '+'ABC'[i]+')',i+1)))
 }
 message.textContent='';field.hidden=true
 field.value=missionURL(game.value,level.value,target.value,set.value)
}
set.onchange=target.onchange=game.onchange=level.onchange=teacher;teacher()
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(field.value);message.textContent='Grade '+level.value+' · '+set.selectedOptions[0].textContent+' link copied.'}
 catch{field.hidden=false;field.select();message.textContent='Select and copy the game link above.'}
}
