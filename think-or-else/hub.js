const $=x=>document.querySelector(x), all=x=>[...document.querySelectorAll(x)];
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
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
 all('#missions article').forEach((card,i)=>{card.hidden=skill.selectedIndex>0&&skill.selectedIndex!==i+1;card.querySelector('.grades').textContent=grade.value?'Grade '+grade.value:'Grades 2–5'});
 $('#launch').href='area51.html'+(grade.value?'?grade='+grade.value:'')
}
tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));filter()});
$('#toMath').onclick=()=>{skill.selectedIndex=0;tabs[1].click()};
grade.onchange=()=>{if(grade.value){level.value=grade.value;teacher()}filter()};skill.onchange=filter;filter();
function teacher(){
 $('#message').textContent='';$('#manual').hidden=true;
 $('#goal').textContent=['Split circles and rectangles into equal parts. Recognize halves, thirds and fourths.','Read fraction models, follow number lines and compare fractions.','Regroup mixed numbers, compare fractions and solve multi-step problems.','Add and subtract fractions with unlike denominators, multiply and divide fractions, and solve fuel problems.'][level.value-2];
 $('#manual').value=new URL('area51.html?grade='+level.value,location.href).href;
 $('#guide').href=$('#manual').value+'&guide=yes'
}
level.onchange=teacher;teacher();
$('#copy').onclick=async()=>{
 const field=$('#manual');
 try{await navigator.clipboard.writeText(field.value);$('#message').textContent='Grade '+level.value+' game link copied.'}
 catch{field.hidden=false;field.select();$('#message').textContent='Select and copy the game link above.'}
}
