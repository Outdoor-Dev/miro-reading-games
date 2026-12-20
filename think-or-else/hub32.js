// Think or Else mission rules: Grades 2–5. Three rotating 20-question sets per grade. Match ?grade= and &set= to teacher keys. Give every mission its own gameplay and keep the printable attempt record.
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
 all('#missions article').forEach((card,i)=>{card.hidden=skill.selectedIndex>0&&skill.selectedIndex!==i+1;card.querySelector('.grades').textContent=grade.value?'Grade '+grade.value:'Grades 2–5'});
 $('#tomb').href='egypt.html?v=32'+(grade.value?'&grade='+grade.value:'');
 $('#dive').href='bermuda.html?v=31'+(grade.value?'&grade='+grade.value:'');
 $('#launch').href='area51.html?v=31'+(grade.value?'&grade='+grade.value:'')
}
tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));filter()});
$('#toMath').onclick=()=>{skill.selectedIndex=0;tabs[1].click()};
grade.onchange=()=>{if(grade.value){level.value=grade.value;teacher()}filter()};skill.onchange=filter;filter();
const tracks={
2:{mix:'Mixed addition & subtraction',add:'Addition within 100',sub:'Subtraction within 100'},
3:{mix:'Mixed facts',mul:'Multiplication',div:'Division',...Object.fromEntries(Array.from({length:11},(_,n)=>['x'+n,'Multiply by '+n]))},
4:{mix:'Mixed operations',mul:'Multi-digit multiplication',div:'Division by one digit'},
5:{mix:'Mixed operations',mul:'Multi-digit multiplication',div:'Two-digit divisors',order:'Order of operations'}}

$('#target').onchange=teacher
function teacher(){
 const t=$('#target'),egy=$('#game').value==='egypt'
 $('#targetLabel').hidden=!egy;$('#targetLabel').style.display=egy?'block':'none'
 if(t.dataset.g!==level.value){t.dataset.g=level.value;t.innerHTML=Object.entries(tracks[level.value]).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}

 $('#message').textContent='';$('#manual').hidden=true;
 const game=$('#game').value;$('#setLabel').hidden=false;$('#setLabel').style.display='block';
 $('#goal').textContent=game==='egypt'?['Add and subtract within 100.','Practice multiplication and division facts.','Multiply and divide multi-digit numbers.','Practice larger products, two-digit divisors and order of operations.'][level.value-2]:game==='bermuda'?['Read hundreds, tens and ones and compare whole numbers.','Round to tens and hundreds, then use place value to compare depths.','Read and compare tenths and hundredths.','Compare thousandths, round decimals and calculate changes in fuel.'][level.value-2]+' Use money to buy supplies.':['Split circles and rectangles into equal parts. Recognize halves, thirds and fourths.','Read fraction models, follow number lines and compare fractions.','Regroup mixed numbers, compare fractions and solve multi-step problems.','Add and subtract fractions with unlike denominators, multiply and divide fractions, and solve fuel problems.'][level.value-2];
 $('#manual').value=new URL(game+'.html?v=32&grade='+level.value+'&set='+$('#teacherSet').value+(egy?'&focus='+t.value:''),location.href).href;
 $('#guide').href=$('#manual').value+'&guide=yes'
}
all('article.live').forEach(card=>card.querySelector('.cover').onclick=()=>card.querySelector('a').click());
$('#teacherSet').onchange=teacher;$('#game').onchange=teacher;level.onchange=teacher;teacher();
$('#copy').onclick=async()=>{
 const field=$('#manual');
 try{await navigator.clipboard.writeText(field.value);$('#message').textContent='Grade '+level.value+' · Set '+'ABC'[+$('#teacherSet').value-1]+' game link copied.'}
 catch{field.hidden=false;field.select();$('#message').textContent='Select and copy the game link above.'}
}
