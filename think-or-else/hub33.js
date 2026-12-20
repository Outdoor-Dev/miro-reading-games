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
 for(let name of ['carnival','gravity'])$('#'+name).href=name+'.html?v=33'+(grade.value?'&grade='+grade.value:'');
 $('#tomb').href='egypt.html?v=33'+(grade.value?'&grade='+grade.value:'');
 $('#dive').href='bermuda.html?v=33'+(grade.value?'&grade='+grade.value:'');
 $('#launch').href='area51.html?v=33'+(grade.value?'&grade='+grade.value:'')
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
 $('#targetLabel').hidden=false;$('#targetLabel').style.display='block'
 const group=$('#game').value+level.value
 if(t.dataset.g!==group){t.dataset.g=group;t.innerHTML=Object.entries(egy?tracks[level.value]:options33($('#game').value,+level.value)).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}

 $('#message').textContent='';$('#manual').hidden=true;
 const game=$('#game').value;$('#setLabel').hidden=false;$('#setLabel').style.display='block';
 $('#goal').textContent=(t.value==='mix'&&!egy?Object.values(options33(game,+level.value)).slice(1).join(' · '):t.selectedOptions[0].textContent)+' · 20 questions'
 $('#manual').value=new URL(game+'.html?v=33&grade='+level.value+'&set='+$('#teacherSet').value+'&focus='+t.value,location.href).href;
 $('#guide').href=$('#manual').value+'&guide=yes'
}
all('article.live').forEach(card=>card.querySelector('.cover').onclick=()=>card.querySelector('a').click());
$('#teacherSet').onchange=teacher;$('#game').onchange=teacher;level.onchange=teacher;teacher();
$('#copy').onclick=async()=>{
 const field=$('#manual');
 try{await navigator.clipboard.writeText(field.value);$('#message').textContent='Grade '+level.value+' · Set '+'ABC'[+$('#teacherSet').value-1]+' game link copied.'}
 catch{field.hidden=false;field.select();$('#message').textContent='Select and copy the game link above.'}
}
