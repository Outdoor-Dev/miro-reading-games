'use strict'
const film33='carnival'; Object.assign(audio29,cues33)
const $=s=>document.querySelector(s),root=$('#root'),modal=$('#modal'),pad=$('#pad'),params=new URLSearchParams(location.search)
const tracks=Object.fromEntries([2,3,4,5].map(g=>[g,options33(film33,g)])),validTrack=(g,k)=>Object.keys(tracks[g]||{}).includes(k)?k:'mix',locks=(g,s,k)=>make33(film33,g,s,k),gain32={},read31={},story={8:Object.keys(cues33)[17]}
let focus31=validTrack(+params.get('grade'),params.get('focus'))
const titles=["Ticket trouble", "Popcorn panic", "The prize chase", "Fireworks frenzy"],loot=["Golden ticket", "Popcorn pin", "Prize ribbon", "Firework fuse"],gear=["Marquee glow", "Candy trail", "Big top flare", "Spark orbit"],colors=['#ffde59','#50fff0','#f656ff','#abff59']

const voice=new Audio(),theme=new Audio('quest29.m4a'),unused=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let grade=+params.get('grade'),set=+params.get('set')-1,id=0,name29='',sound=true,idx=0,list,history29=[],found=[],worn=new Set(),keys=[],code=[],room=0,ctx,again=0
function tone(hz){if(!sound)return;try{ctx??=new AudioContext();let a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=hz;a.connect(g);g.connect(ctx.destination);g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.28);a.start();a.stop(ctx.currentTime+.29)}catch{}}
const face=i=>'<span class="face" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></span>'
const crew='<div class="crew">'+[0,1,2].map(i=>'<img src="crew'+i+'.webp" alt="">').join('')+'</div>'
function popup(html,btn='Close',done=()=>{}){modal.innerHTML=html+'<p><button class="go" id="ok">'+btn+'</button></p>';modal.showModal();modal.oncancel=e=>{e.preventDefault();$('#ok').click()};$('#ok').onclick=()=>{modal.close();done()}}
const wildlife=['Iguana','Gator','Fox','Egret','Tree frog','Manatee'],badges=wildlife.map((name,i)=>'<bdi class="wildlife pilot'+i+'" role="img" aria-label="'+name+'"></bdi>'), extras=['Original',...gear];
const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function profile(){
 return '<label class="callsign">Crew nickname <small>required · use a made-up name</small><input id="nick" required placeholder="Your nickname" maxlength="18" autocomplete="off" spellcheck="false"></label><div class="avatars" role="group" aria-label="Choose your avatar">'+badges.map((x,i)=>'<button type="button" aria-label="'+wildlife[i]+'" aria-pressed="'+(i===avatar)+'" data-face="'+i+'">'+x+'<small>'+wildlife[i]+'</small></button>').join('')+'</div>';
}
function ready23(){
 const name=($('#nick').value||'').trim(),ok=!!(name&&grade);
 $('#play').disabled=$('#skip').disabled=!ok;
 $('#notice23').textContent=ok?'Ready, '+name+'!':name?'Choose a grade to launch.':grade?'Enter a nickname to launch.':'Enter a nickname and choose a grade.';
 return ok
}
function packView(){
 return '<div class="packShow" aria-hidden="true"><div class="packBag"><i></i><b>✦</b><em></em></div>'+data.map((d,i)=>items.includes(d.item)?'<span class="packDrop" style="--dx:'+[-97,97,-45,45][i]+'px;--dy:'+[-22,-22,-68,-68][i]+'px;--lag:'+(480+i*110)+'ms">'+lootIcon(i)+'</span>':'').join('')+'</div>'
}
function skinTokens(){return [...skin].sort().join(' ')}
function outfitName(){return [...skin].sort().map(i=>extras[i]).join(' + ')||extras[0]}
function stickerShelf(){
 const places=titles;
 return '<h3>Customize your suit</h3><div class="fitting"><div class="suitModel" id="model16" data-skin="'+skinTokens()+'"><div class="suit"><span>'+badges[avatar]+'</span><i></i></div></div><div><small>NOW WEARING</small><strong id="worn16" role="status">'+outfitName()+'</strong><button data-wear="0" aria-pressed="'+(!skin.size)+'">Original suit</button></div></div><h3>Secret stickers · '+finds.length+'/4</h3><p>Mix and match! Tap a sticker to put it on or take it off. Find one ✦ in each scene.</p><div class="locker16">'+['Cat','Raccoon','Squirrel','Restart'].map((n,i)=>{
 const ok=finds.includes(i),on=skin.has(i+1);
 return '<button data-wear="'+(i+1)+'" aria-pressed="'+on+'" '+(ok?'':'disabled')+'>'+(ok?'<img alt="'+n+' sticker" src="'+('carnival.webp')+'">':'<span>✦</span>')+'<b>'+extras[i+1]+'</b><small>'+(ok?(on?'✓ Equipped':'Equip'):'Find in '+places[i])+'</small></button>'
 }).join('')+'</div><h3>Mission badges</h3>'
}
function wearStyle(i){
 if(i!==0&&!finds.includes(i-1))return;
 if(!i)skin.clear();else if(skin.has(i))skin.delete(i);else skin.add(i);
 for(const el of [$('#explorer'),$('#model16')])if(el)el.dataset.skin=skinTokens();
 $('#worn16').textContent=outfitName();
 document.querySelectorAll('[data-wear]').forEach(b=>{
 const n=+b.dataset.wear,on=n?skin.has(n):!skin.size;b.setAttribute('aria-pressed',String(on));
 if(!b.disabled&&+b.dataset.wear)b.querySelector('small').textContent=on?'✓ Equipped':'Equip'
 });
 tone(790,.12)
}
function refreshNav(){
 const b=$('#backpackCount'),c=$('#collectionCount');if(b)b.textContent=items.length;if(c)c.textContent=items.length+finds.length+(phase==='complete'?1:0);
}
function setReduce(value){reduceMotion=value;document.body.classList.toggle('reduce-motion',reduceMotion)}
function closeMenu(){if(activeMenu==="settings")silence();
 if(!activeMenu)return;const layer=$('#menuLayer');layer.hidden=true;activeMenu='';document.querySelectorAll('.navrail button').forEach(b=>b.setAttribute('aria-expanded','false'));const v=currentMovie();if(resumeIntro&&v)v.play()?.catch(()=>{});resumeIntro=false
}
function showMenu(menu){silence();
 if(menu==='missions'||menu==='home'){const destination=menu==='home'?'./':'./#missions';
  closeMenu();
  if(phase==='home'||phase==='complete'||phase==='intro'){location.href=destination;return}
  const box=document.getElementById('leaveGame');$('#exitTarget').href=destination;box.showModal();return
 }
 const layer=$('#menuLayer');const v=currentMovie();if(v&&!v.paused){resumeIntro=true;v.pause()}activeMenu=menu;layer.hidden=false;document.querySelectorAll('.navrail button').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.menu===menu)));
 let content='';
 if(menu==='crew'){
  const roles=['The fearless field expert','The questionable engineer','The chaos coordinator'];
  const bios=['Volunteers to go first. Sometimes before she knows where we’re going.','Fixes a scanner in two minutes. Nobody knows where the spare screws came from.','Set the speed record for pressing a button marked “Do not press.” The lab didn’t survive.'];
  content='<div class="menu-list">'+names.map((n,i)=>'<article class="crew-card cast24"><img src="'+portraits[i]+'" alt=""><div><b>'+n+' · '+roles[i]+'</b><p>'+bios[i]+'</p></div></article>').join('')+'<article class="crew-card cast24"><div class="mini-pilot">'+badges[avatar]+'</div><div><b>'+esc(pilot)+' · Mission specialist</b><p>That’s you. We’re counting on you to get everyone home.</p></div></article></div>';
 }else if(menu==='backpack'){
  content=packView()+'<h3>Restart code · '+digits.map((v,i)=>items.length>i?v:'?').join('  ')+'</h3>'+(items.length?'<div class="menu-list">'+data.map((d,i)=>items.includes(d.item)?'<article class="loot-card">'+lootIcon(i)+'<div><b>'+d.item+'</b><p>'+lootNotes[i]+'</p></div></article>':'').join('')+'</div>':'<div class="loot-card"><div><b>Your backpack is empty.</b><p>Recover gear by solving the challenges and completing the scene actions.</p></div></div>');
 }else if(menu==='collection'){
  content='<div class="menu-list">'+data.map((d,i)=>'<article class="loot-card '+(items.includes(d.item)?'':'locked')+'"><span class="loot-icon">'+(items.includes(d.item)?'🏅':'🔒')+'</span><div><b>'+achievementNames[i]+'</b><p>'+ (items.includes(d.item)?'Unlocked!':d.item+' required')+'</p></div></article>').join('')+'<article class="loot-card '+(phase==='complete'?'':'locked')+'"><span class="loot-icon">'+(phase==='complete'?'🏆':'🔒')+'</span><div><b>Mission complete</b><p>'+ (phase==='complete'?'Unlocked!':'Finish all four stations')+'</p></div></article></div>';
 content=stickerShelf()+content;
 }else if(menu==='settings'){
  content=voiceSettings()+'<div class="setting-row"><div><b>Theme music</b><p>Music during the opening.</p></div><button id="settingScore">'+(musicOn?'On':'Off')+'</button></div><div class="setting-row"><div><b>Sound</b><p>Theme song and mission sound effects.</p></div><button id="settingSound">'+(muted?'Off':'On')+'</button></div><div class="setting-row"><div><b>Reduced motion</b><p>Shorter scene animations.</p></div><button id="settingMotion">'+(reduceMotion?'On':'Off')+'</button></div><div class="setting-row"><div><b>Restart</b><p>Clear this mission and pick a grade again.</p></div><button id="settingRestart">Restart</button></div>';
 }
 $('#menuTitle').textContent={crew:'Meet the crew',backpack:'Backpack',collection:'Collection',settings:'Settings'}[menu];$('#menuContent').innerHTML=content;

 if(menu==='collection')document.querySelectorAll('[data-wear]').forEach(b=>b.onclick=()=>wearStyle(+b.dataset.wear));
 if(menu==='settings'){bindVoiceSettings();$('#settingScore').onclick=()=>{musicOn=!musicOn;score();showMenu('settings')};$('#settingSound').onclick=()=>{setMute(!muted);showMenu('settings')};$('#settingMotion').onclick=()=>{setReduce(!reduceMotion);showMenu('settings')};$('#settingRestart').onclick=restartGame}
 $('#menuClose').focus()
}
function showStar28(){
 if(!root.ownerDocument){render();return}
 const layer=document.createElement('dialog')
 layer.id='star28'
 layer.innerHTML='<div><div class="shine28" aria-hidden="true">✦</div><small>SECRET STICKERS</small><h1>Spot the star!</h1><p>Find a <strong>✦</strong> in each scene to unlock suit cosmetics!</p><button class="primary">Got it! Let’s go →</button></div>'
 document.body.append(layer)
 const go=()=>{layer.close();layer.remove();render()}
 layer.querySelector('button').onclick=go
 layer.oncancel=e=>{e.preventDefault();go()}
 layer.showModal();talk(lines[0])
}

const lines=["Look for a four-pointed star in each room. Tap it to unlock a new look for your suit!", "Squirrel sneezed into the control panel! The whole park is running backwards. Tap the ticket booth.", "The popcorn machine is launching snacks! Tap the striped tub.", "The prize balloons broke loose. Tap the balloon pump!", "The fireworks are stuck. Tap the launch box.", "Fix the ticket printer before it eats our passes.", "Catch the popcorn before it buries the crew.", "Pump up the rescue balloons.", "Charge the fireworks one color at a time.", "Stamp the tickets from lowest to highest.", "Catch three golden kernels. Watch out for the burnt ones!", "Pop the balloons in the order shown.", "Light the fuses from shortest to longest.", "One golden ticket! Check the backpack for a digit.", "We saved the popcorn. Well, most of it.", "Got the prize ribbon! That's the last digit.", "All clear for fireworks. Let's restart the park!", "The park is back online!", "Wait. Who let Squirrel drive the roller coaster?", "Good thinking!", "Good thinking!", "That's it! Another lock is open.", "You got it!", "That one didn't fit. Let's try a hint.", "Try the next stone.", "You found a secret star! Check your collection."];
let main=root,phase='home',pilot='Rookie',avatar=0,skin=new Set(),finds=found,items=[],digits=code,activeMenu='',resumeIntro=false,muted=false,narration=true,musicOn=true,reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches
const names=['Cat','Raccoon','Squirrel'],portraits=names.map((_,i)=>'crew'+i+'.webp'),data=loot.map(item=>({item})),lootNotes=titles,achievementNames=gear
const currentMovie=()=>$('#movie')?theme:null
function lootIcon(i){return '<span class="loot-icon" style="color:'+colors[i]+'">'+['★','✹','♥','✴'][i]+'</span>'}
function restartGame(){location.replace('carnival.html?v=33')}
function silence(){voice.pause()}
function talk(str,done){
 str=read31[str]||str;silence();voice.onended=voice.onerror=null
 if(!sound||!narration||!audio29[str]){if(done)setTimeout(done,900);return}
 voice.src='data:audio/mpeg;base64,'+audio29[str]
 voice.volume=gain32[str]||.78;voice.playbackRate=1
 if(done){let called=false;voice.onended=voice.onerror=()=>{if(!called){called=true;done()}}}
 const aborted=voice.onerror;voice.play().catch(()=>{if(done&&aborted&&voice.onerror===aborted)aborted()})
}
function score(){theme.muted=!sound||!musicOn}
function setMute(v){muted=v;sound=!v;if(v)silence();score();$('#mute').textContent='Sound: '+(sound?'on':'off')}
function voiceSettings(){return '<div class="setting-row"><b>Story voice</b><button id="narrate">'+(narration?'On':'Off')+'</button></div>'}
function bindVoiceSettings(){$('#narrate').onclick=()=>{narration=!narration;if(!narration)silence();$('#narrate').textContent=narration?'On':'Off'}}
function mount(){root.innerHTML='<div id="map" hidden></div><div id="stage"></div>';main=$('#stage')}
function welcome(){mount();phase='explore';showStar28()}
function render(){scene()}
function select(){
  root.innerHTML=`<section class="home-card"><div class="brand-panel"><img class="home-art" src="carnival.webp" alt="Think or Else! crew on their Carnival adventure">${crew}<div class="brand-line">Teacher-created. Kid-inspired. Imagination-powered.</div></div><div class="home-controls"><small>Money & word problems</small><h1>Total Malfunction</h1><p>The rides are spinning backwards. Get the park running before the fireworks!</p>${profile()}<select id="grade" aria-label="Choose grade or level"><option value="" selected disabled>Choose grade or level</option><option value="2">Grade 2 · Coins & change</option><option value="3">Grade 3 · Tickets & costs</option><option value="4">Grade 4 · Money & operations</option><option value="5">Grade 5 · Multi-step stories</option></select><select id="focus31" aria-label="Practice skill" disabled><option>Choose practice</option></select><select id="trip" disabled aria-label="Question set"><option value="0">Set A · Golden ticket</option><option value="1">Set B · Popcorn pin</option><option value="2">Set C · Prize ribbon</option></select><div id="level-help">Three sets per grade. A new set is suggested each time you play.</div><small id="notice23" role="status"></small><button class="primary" id="play" disabled>▶ Play intro</button><button id="skip" disabled>Skip intro</button></div></section>`;

 const nick=$('#nick'),g=$('#grade'),trip=$('#trip')
 nick.oninput=()=>{pilot=nick.value.trim()||'Rookie';ready23()}
 document.querySelectorAll('[data-face]').forEach(b=>b.onclick=()=>{avatar=id=+b.dataset.face;document.querySelectorAll('[data-face]').forEach(x=>x.setAttribute('aria-pressed',x===b))})
 g.onchange=()=>{grade=+g.value;let t=$('#focus31');t.disabled=false;t.innerHTML=Object.entries(tracks[grade]).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('');focus31=validTrack(grade,params.get('focus'));t.value=focus31;t.onchange=()=>focus31=t.value;trip.disabled=false;let n=0;try{n=Number(localStorage.getItem('toe.carnival.'+grade))%3||0}catch{}trip.value=String([0,1,2].includes(set)?set:n);ready23()}
 if(grade>=2&&grade<=5){g.value=grade;g.onchange()}else grade=0
 $('#play').onclick=$('#skip').onclick=e=>{if(!ready23())return;set=+trip.value;name29=esc(nick.value.trim());pilot=nick.value.trim();list=locks(grade,set,focus31);try{localStorage.setItem('toe.carnival.'+grade,String((set+1)%3))}catch{}
 code=digits=Array.from({length:3},()=>Math.floor(Math.random()*9)+1);phase='intro';if(e.currentTarget.id==='play')movie();else welcome()}
}
$('#restart').onclick=restartGame;$('#mute').onclick=()=>setMute(!muted)
function dress(){$('#explorer').dataset.skin=skinTokens()}
function scene(){
 room=Math.floor(idx/5);main.style.setProperty('--bg','url(carnival.webp)')
 main.innerHTML='<div class="title">'+titles[room]+' · G'+grade+' · '+'ABC'[set]+' <span id="stars">✦ '+found.length+'/4</span><div class="steps30"></div></div><div id="sky"><div id="explorer" data-skin=""><div class="suit"><span>'+badges[id]+'</span><i></i></div><b>'+name29+'</b></div><button aria-label="Secret star" class="star" style="left:'+ [69,28,83,75][room]+'%;top:'+ [16,30,19,16][room]+'%">✦</button></div><section class="glass" id="challenge"></section>'
 build31();dress();$('#sky').onclick=e=>{if(e.target.closest('button'))return;let r=$('#sky').getBoundingClientRect();$('#explorer').style.left=Math.min(88,Math.max(12,(e.clientX-r.left)*100/r.width))+'%';$('#explorer').style.top=Math.min(77,Math.max(24,(e.clientY-r.top)*100/r.height))+'%'}
 $('.star').onclick=e=>{e.target.remove();found.push(room);skin.add(room+1);refreshNav();dress();tone(1050);$('#stars').textContent='✦ '+found.length+'/4';burst31([69,28,83,75][room],[16,30,19,16][room],'#fff276')}
 const label=(fair?['Ticket booth','Striped tub','Balloon pump','Launch box']:['Airlock','Magnet','Dish','Reactor'])[room]
 $('#challenge').innerHTML='<small>'+names[room%3]+' · Field mission</small><h2>'+lines[1+room]+'</h2><button id="repeat30">▶ Hear again</button>'
 talk(lines[1+room]);$('#repeat30').onclick=()=>talk(lines[1+room])
 let obj=$('#device33')
 obj.setAttribute('aria-label',label);obj.insertAdjacentHTML('beforeend','<strong>'+label+' →</strong>')
 obj.onclick=()=>{obj.onclick=null;obj.querySelector('strong').remove();obj.style.pointerEvents='none';obj.classList.add('lit33');tone(650);burst31(50,45,colors[room]);talk(lines[5+room]);$('#challenge').innerHTML='<h2>'+lines[5+room]+'</h2><button class="primary" id="investigate">Solve the locks →</button>';$('#investigate').onclick=question}
}
const fair=film33==='carnival'
function build31(){
 const ink='#210b40',gold='#ffdb31',pink='#ff3282',blue='#41fffa'
 const art=[
 '<rect x="42" y="40" width="116" height="117" fill="#5c29bb"/><rect x="53" y="74" width="94" height="62" fill="#201542"/><path fill="#ff387c" d="M20 67L42 20H158L180 67Z"/><path fill="white" d="M55 67L65 20H85L80 67ZM120 67L115 20H135L145 67Z"/><path d="M34 147H166V165H34Z" fill="#ffaf14"/><path stroke="#fff32f" d="M73 100H127"/>',
 '<g fill="#fff4a5">'+Array.from({length:13},(_,i)=>'<circle cx="'+(53+i%5*24)+'" cy="'+(65-Math.floor(i/5)*18+i%2*6)+'" r="17"/>').join('')+'</g><path fill="white" d="M36 66H164L144 169H56Z"/><path fill="#ff336b" d="M50 66L68 169H84L76 66ZM124 66L116 169H132L150 66Z"/><ellipse cx="100" cy="114" rx="46" ry="27" fill="#ffe643"/>',
 '<path d="M110 152Q190 180 157 82" fill="none" stroke="#fbfbff" stroke-width="10"/><rect x="49" y="83" width="66" height="85" rx="10" fill="#ff3278"/><path d="M82 82V30M46 32H118" stroke="#52ffff" stroke-width="15"/><ellipse cx="157" cy="53" rx="28" ry="38" fill="#ffbf1c"/>',
 '<path fill="#eb2384" d="M41 117L17 66L56 48L80 117M76 120V24H124V120M120 115L144 48L183 66L159 117"/><rect x="27" y="103" width="146" height="64" fill="#54229e"/><path fill="#ffee32" d="M101 108L78 140H100L93 165L125 129H103Z"/>',
 '<circle cx="100" cy="95" r="84" fill="#5843ad"/><circle cx="100" cy="95" r="69" fill="#070e2e"/><g id="door33" fill="#4cdde9"><path d="M38 60L65 35H78V155H61L38 130Z"/><path d="M162 60L135 35H122V155H139L162 130Z"/></g>',
 '<path d="M32 152V82A68 68 0 01168 82V152H120V82A20 20 0 0080 82V152Z" fill="#fa2979"/><path fill="#caffff" d="M32 120H80V154H32ZM120 120H168V154H120Z"/>',
 '<path fill="#69acf7" d="M58 170L100 91L142 170Z"/><g id="dish33" style="transform-origin:100px 92px;transform:rotate(-70deg);transition:.6s"><path fill="#67fffa" d="M22 64H178C166 153 34 153 22 64Z"/><path d="M100 64V27"/><circle cx="100" cy="25" r="13" fill="#ff4071"/></g>',
 '<circle cx="100" cy="94" r="86" fill="#221257"/><g class="spin33">'+[0,60,120].map(a=>'<ellipse cx="100" cy="94" rx="31" ry="80" fill="none" stroke="#4cf9fa" transform="rotate('+a+' 100 94)"/>').join('')+'</g><circle cx="100" cy="94" r="30" fill="#fe4d97"/>'
 ][room+(fair?0:4)]
 $('#sky').insertAdjacentHTML('beforeend','<button id="device33"><svg viewBox="0 0 200 190" stroke="'+ink+'" stroke-width="5" stroke-linejoin="round">'+art+'</svg></button><div id="power33"></div>')
}
function action31(){
 const btn=$('#next'),i=idx%5
 btn.textContent=(fair?['Print ticket','Catch popcorn','Inflate balloon','Launch flare']:['Seal hatch','Pull crate','Aim dish','Light ring'])[room]+' →'
 btn.onclick=()=>{
 btn.remove();let obj=$('#device33'),p=$('#power33')
 if(!reduceMotion)obj.animate([{scale:'1'},{scale:'.81 1.13'},{scale:'1'}],{duration:400})
 const el=document.createElement('span');el.textContent=(fair?['★','✹','●','✴']:['▰','◈','⌁','◎'])[room];p.append(el)
 if(!fair&&room===2)$('#dish33').style.transform='rotate('+(-70+14*(i+1))+'deg)'
 if(!fair&&room===0)$('#door33').style.transform='scaleX('+(1+.08*(i+1))+')'
 const fx=(fair?['translateY(-80px) rotate(-30deg)','translate(-90px,-160px)','translateY(75px) scale(.1)','translateY(90px)']:['scale(3)','translate(36vw,-100px) rotate(320deg)','translate(-100px,-50px)','scale(5)'])[room]
 if(!reduceMotion)el.animate([{transform:fx,opacity:0},{transform:'none',opacity:1}],{duration:650})
 burst31(50,39,colors[room]);tone(510+i*88);idx++;if(idx%5)question();else field()
 }
}
function break31(){
 if(!$('#oops33'))$('#sky').insertAdjacentHTML('beforeend','<div id="oops33"><b>×_×</b><i>⚙</i></div>')
 burst31(83,58,fair?'#ff56aa':'#67fffa')
}
function repair31(){let e=$('#oops33');if(e){e.lastChild.style.transform='none';e.firstChild.textContent='^‿^';e.id='ok33';setTimeout(()=>e.remove(),400)}}
function release31(){repair31();$('#task33')?.remove();$('#power33')?.remove()}
function field(){
 let panel=$('#challenge'),text=lines[9+room],turn=0,seq=[0,1,2],labels=['●','▲','◆'],angle=(set+1)*90,order=[[2,0,1],[1,2,0],[2,1,0]][set]
 if(fair){
 if(room===0)labels=[3+set,8+set,16+set]
 if(room===1){labels=['✹','✹','✹','✹','✹'];order=[0,3,2,4,1]}
 if(room===2){labels=['♥','★','◆'];seq=[...order].reverse()}
 if(room===3)labels=['━','━━','━━━']
 }else{
 if(room===0)seq=[...order].reverse()
 if(room===1)labels=['▣','▣','▣']
 if(room===2){order=[0];labels=['↑']}
 if(room===3){labels=['●','●','●'];order=[0,1,2];seq=[2,1,0]}
 }
 panel.innerHTML='<small>Field task</small><h2>'+text+'</h2><p id="note" role="status"></p>'
 talk(text)
 $('#device33').style.opacity='.16'
 $('#sky').insertAdjacentHTML('beforeend','<div id="task33"></div>')
 let row=$('#task33'),match=fair?room===2:room===0
 const note=()=>$('#note').textContent=match?seq.slice(turn).map(i=>labels[i]).join('   '):(!fair&&room===2?'Tap to turn 90°':turn+' / 3')
 note()
 order.forEach((v,j)=>{
 const b=document.createElement('button');b.textContent=labels[v];row.append(b)
 if(fair&&room===1&&v>2){b.style.background='#48273e';b.style.color='#90626d';b.setAttribute('aria-label','Burnt')}
 if(room===1){b.className='drift33';b.style.animationDelay=-j*.48+'s'}
 if(!fair&&room===2)b.style.rotate=angle+'deg'
 b.onclick=()=>{
 if(!fair&&room===2){angle+=90;b.style.rotate=angle+'deg';tone(650);if(angle%360)return;turn=2}
 else if(room===1?v>2:v!==seq[turn]){break31();tone(140);talk(Object.keys(cues33)[41]);note();return}
 repair31();b.disabled=true;b.style.opacity=.18;tone(650+turn*110);burst31(50,46,colors[room]);turn++;note();if(turn===3)reward()
 }
 })
}
function run31(){
 repair31();let text=Object.keys(cues33)[fair?18:38],n=0
 $('#challenge').innerHTML='<h2>'+text+'</h2>';talk(text)
 $('#device33').remove();$('#sky').insertAdjacentHTML('beforeend','<div id="task33"></div>')
 for(let i=0;i<3;i++){
 let b=document.createElement('button');b.innerHTML=fair?'➤':'<img width="60" alt="'+names[i]+'" src="crew'+i+'.webp">'
 b.className='drift33';b.style.animationDelay=-i*.52+'s';if(fair)b.style.rotate='-90deg'
 $('#task33').append(b)
 b.onclick=()=>{b.disabled=true;b.style.opacity=.15;tone(700+i*160);burst31(29+i*21,33,colors[i],50);if(++n===3)setTimeout(escape30,600)}
 }
}

function burst31(x,y,color,count=23){
 const sky=$('#sky');if(!sky||reduceMotion)return
 for(let i=0;i<count;i++){
 let particle=document.createElement('i'),a=6.28*i/count,r=32+(i*37)%115
 particle.style.cssText='position:absolute;z-index:9;pointer-events:none;border-radius:80% 20% 65% 35%;left:'+x+'%;top:'+y+'%;width:'+(5+i%11)+'px;height:'+(7+i%14)+'px;box-shadow:0 0 9px currentColor;background:currentColor;color:'+(i%4?color:'#fff8ac')
 sky.append(particle)
 particle.animate([{transform:'scale(.2)'},{transform:'translate('+r*Math.cos(a)+'px,'+(r*Math.sin(a)-34)+'px) rotate(100deg)',offset:.48},{transform:'translate('+r*1.35*Math.cos(a)+'px,'+(r*Math.sin(a)+76)+'px) rotate(300deg)',opacity:0}],{duration:610+i%6*66,fill:'forwards'}).onfinish=()=>particle.remove()
 }}
function pop32(host,x,y,count,party=false){
 if(reduceMotion||!host.animate)return
 const palette=['#ffef45','#ff398e','#7bff23','#00faff','#ff9424','#eb86ff','#fff']
 for(let i=0;i<count;i++){
 const bit=document.createElement('i'),color=palette[i%palette.length]
 bit.className='bit32'
 bit.style.cssText='background:'+color+';left:'+x+'px;top:'+y+'px;border-radius:'+(i%4?'1px':'50%')+';width:'+(4+Math.random()*7)+'px;height:'+(6+Math.random()*10)+'px'
 host.append(bit)
 const dx=(Math.random()-.5)*(party?innerWidth*.98:240)+(party?(x<innerWidth/2?1:-1)*innerWidth*.14:0),dy=-(.22+Math.random()*.77)*(party?innerHeight*.81:145)
 const anim=bit.animate([{transform:'translate(0,0) scale(.5)'},{transform:'translate('+dx*.6+'px,'+dy+'px) rotate(220deg)',offset:.37,easing:'ease-in'},{transform:'translate('+dx+'px,'+(party?innerHeight*.65:105)+'px) rotate(715deg) rotateY(215deg)',opacity:0}],{duration:(party?1700:590)*(1+Math.random()*.55),delay:Math.random()*(party?300:48),fill:'both',easing:'ease-out'})
 anim.onfinish=()=>bit.remove()
 }
}
function pulse(){
 tone(540+idx%5*72);const charge=$('#charge');if(!charge)return
 if(!reduceMotion){charge.animate([{transform:'scale(.6) rotate(-30deg)'},{transform:'scale(1.45) rotate(12deg)'},{transform:'scale(1)'}],{duration:750})
 for(let i=0;i<16;i++){let n=document.createElement('i');n.textContent='✦';charge.append(n);const a=i*Math.PI/8;n.animate([{opacity:1},{transform:'translate('+Math.cos(a)*160+'px,'+Math.sin(a)*115+'px)',opacity:0}],{duration:880,fill:'forwards'}).onfinish=()=>n.remove()}}
}
function relic(){const n=document.createElement('div');n.className='relic30';n.innerHTML=lootIcon(room);$('#sky').append(n);tone(880);setTimeout(()=>n.remove(),2000)}
function tileHelp(d){
 if(grade!==2||!d||!list[idx][0].startsWith('Count the tiles'))return
 let grid=$('#challenge .tiles');grid.innerHTML='';grid.style.gridTemplateColumns='auto'
 for(let i=0;i<d[1];i++){let row=document.createElement('button');row.className='row30';row.innerHTML='<i></i>'.repeat(d[0]);row.setAttribute('aria-label','Mark row '+(i+1));row.setAttribute('aria-pressed',false);row.onclick=()=>{row.setAttribute('aria-pressed',row.getAttribute('aria-pressed')!=='true');tone(440+i*120)};grid.append(row)}
 grid.insertAdjacentHTML('afterend','<div class="count30">Tap each row as you count.</div>')
}
function escape30(){
 phase='launch';const el=document.createElement('div');el.id='escape30';document.body.append(el)
 el.innerHTML='<div class="warp"></div><div class="escapeCrew">'+[3,4,5].map((i,k)=>'<img src="crew'+i+'.webp" style="--lag:'+(k*.32)+'s">').join('')+'</div><h2>'+lines[17]+'</h2><button id="fast">Skip</button>'
 let cleared=false,landed=false
 function end(){if(cleared)return;cleared=true;el.remove();finish()}
 function land(){if(cleared||landed)return;landed=true;el.classList.add('outside');el.querySelector('h2').textContent=lines[18];tone(960);talk(lines[18],()=>{if(!cleared)el.querySelector('h2').textContent='MISSION COMPLETE · '+pilot});$('#fast').textContent='Get certificate →';$('#fast').onclick=end}
 $('#fast').onclick=land;talk(lines[17]);[300,450,600,900].forEach((f,i)=>setTimeout(()=>{if(!cleared)tone(f)},i*360));setTimeout(land,reduceMotion?1300:3500)
}
function picture(d){if(!d)return '';let [n,h]=d;if(h)return '<div><span class="tiles" style="grid-template-columns:repeat('+n+',1fr)">'+'<i></i>'.repeat(n*h)+'</span></div>'
 return '<svg width="96" height="96" viewBox="-52 -52 104 104" aria-label="Lock shape"><polygon fill="#2a5a72" stroke="#8effef" stroke-width="3" points="'+Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n;return [48*Math.sin(a),-48*Math.cos(a)]}).join(' ')+'"/></svg>'}
function question(){
 let [p,opts,c,h,d]=list[idx],panel=$('#challenge'),record={tries:[],hints:0};history29.push(record);$('#cheer')?.remove()
 $('.steps30').innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<idx%5?'lit':'')+'"></i>').join('')
 panel.innerHTML='<small>Lock '+(idx%5+1)+' / 5</small><h2>'+p.replace('a octagon','an octagon').replace(/^Classify a ([8]|11)/,'Classify an $1')+'</h2>'+diagram33(p)+'<div class="row options">'+opts.map((v,i)=>'<button data-opt="'+i+'">'+v+'</button>').join('')+'</div><div id="feedback" role="status"></div><div class="row tips"><button id="hint">Hint 1/3</button><button id="write">✎ Scratchpad</button><button id="hear">▶ Listen</button></div><div id="helper" hidden></div>'
 panel.scrollTop=0;if(!audio29[p])read31[p]=Object.keys(cues33)[list[idx][5]-1];talk(p);$('#hear').onclick=()=>talk(p);$('#write').onclick=()=>scratch(p)
 $('#hint').onclick=()=>{let i=record.hints%3;record.hints++;$('#helper').hidden=false;$('#helper').textContent=h[i];if(grade===2&&d&&d[1]&&p.startsWith('Count the tiles')&&i>0)$('#helper').textContent+='  '+Array(d[1]).fill(d[0]).join(' + ')+' = ?';$('#hint').textContent='Hint '+((i+1)%3+1)+'/3';if(i===0)talk(h[i]);else silence();panel.scrollTop=panel.scrollHeight}
 panel.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
 record.tries.push(b.textContent);if(+b.dataset.opt!==c){break31();tone(145);talk(lines[23]);$('#feedback').textContent='The lock slipped! Try again.';b.animate?.([{transform:'translateX(-5px)'},{transform:'translateX(5px)'}],{duration:75,iterations:3});return}
 pad.close();$('.steps30').children[idx%5].className='lit';panel.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true);b.style.background='#006957';$('#helper').hidden=true;$('.tips').hidden=true
 repair31();burst31(48,37,colors[room]);pulse();talk(lines[20+idx%3]);tone(890);$('#feedback').innerHTML='<button id="next" class="go">'+(idx%5===4?'Activate':'Next lock')+' →</button>';action31()
 })
}
function scratch(p){
 if(pad.open){pad.close();return}
 if(pad.dataset.id!==String(idx)){
 pad.dataset.id=idx;pad.innerHTML='<div class="row"><button id="pen" aria-pressed="true">Pen</button><button id="erase">Erase</button><button id="undo">Undo</button><button id="clear">Clear</button><button aria-label="Close scratchpad" id="x">×</button></div><canvas width="920" height="520"></canvas><textarea placeholder="Type your work"></textarea>'
 const cv=pad.querySelector('canvas'),c=cv.getContext('2d');let stack=[],eraser=false
 function mode(v){eraser=v;$('#pen').setAttribute('aria-pressed',!v);$('#erase').setAttribute('aria-pressed',v)}
 $('#pen').onclick=()=>mode(false);$('#erase').onclick=()=>mode(true);$('#x').onclick=()=>pad.close()
 $('#clear').onclick=()=>{stack=[];mode(false);c.clearRect(0,0,920,520);pad.querySelector('textarea').value=''}
 $('#undo').onclick=()=>{if(stack.length)c.putImageData(stack.pop(),0,0)}
 function point(e){let r=cv.getBoundingClientRect();return [(e.clientX-r.left)*920/r.width,(e.clientY-r.top)*520/r.height]}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);stack.push(c.getImageData(0,0,920,520));if(stack.length>10)stack.shift();c.beginPath();c.moveTo(...point(e));c.lineCap='round';c.lineWidth=eraser?44:6;c.globalCompositeOperation=eraser?'destination-out':'source-over';c.strokeStyle='#251447';c.lineTo(point(e)[0]+.1,point(e)[1]);c.stroke()};cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)){c.lineTo(...point(e));c.stroke()}}
 }pad.show()
}
function reward(){release31();
 $('#field30')?.remove();keys.push(room);items.push(loot[room]);refreshNav();talk(lines[13+room]);relic();let box=$('#challenge')
 box.innerHTML='<small>Gear recovered</small><h2>'+loot[room]+'</h2><p>'+(room<3?'Code digit saved in Backpack.':'Ready for the final code.')+'</p><h3>Unlocked · '+["Ticket blitz", "Popcorn pop", "Balloon swirl", "Spark shower"][room]+'</h3><div class="row"><button id="play" class="go">Play 25s ▶</button><button id="advance">'+(room===3?'Restart keypad':'Next room')+' →</button></div>'
 $('#advance').onclick=room===3?keypad:scene;$('#play').onclick=runGame
}
function runGame(){
 silence()
 let el=document.createElement('section');el.id='run';el.style.background='linear-gradient(#10062666,#10062666),url('+film33+'.webp) center/cover'
 el.innerHTML='<b id="hud"></b><button class="leave">Exit</button>';document.body.append(el)
 let score=0,start=performance.now(),next=0,active=true,frame,targets=[],speed=room*.04+.23
 const key=e=>{if(e.key==='Escape')exit();if(e.key>='1'&&e.key<='6')targets.find(t=>t.key===+e.key)?.b.click()}
 window.addEventListener('keydown',key)
 function exit(){active=false;window.removeEventListener('keydown',key);cancelAnimationFrame(frame);el.remove();$('#play').textContent='Replay · '+score+' pts'}
 el.querySelector('.leave').onclick=exit
 function tick(now){
 if(!active)return
 let t=(now-start)/1000
 if(t>=25){tone(980);exit();return}
 $('#hud').textContent=t<3?'Tap gold · Avoid red':Math.ceil(25-t)+'s · '+score+' pts'
 if(t>next&&targets.length<6){
 let k=[1,2,3,4,5,6].find(n=>!targets.some(a=>a.key===n)),bad=Math.random()<.25,b=document.createElement('button')
 b.className='bubble33'+(bad?' bad':'');b.style.borderRadius=fair?'52% 52% 54% 54%':'12px';b.innerHTML='<b>'+(bad?'×':(fair?['★','✹','♥','✴']:['◆','▣','⌁','◎'])[room])+'</b><small style="position:absolute;top:100%;left:40%;color:white;font-size:14px">'+k+'</small>';el.append(b)
 let item={b,key:k,at:t,lane:(k-.5)/6};targets.push(item)
 b.onclick=()=>{if(b.disabled)return;b.disabled=true;let r=b.getBoundingClientRect();b.remove();if(bad){tone(135);score=Math.max(0,score-25);el.animate?.([{opacity:.5},{opacity:1}],{duration:200})}else{tone(830);score+=100;pop32(el,r.left+27,r.top+27,32)}}
 next=t+.65-room*.075
 }
 for(let a of targets){
 let f=(t-a.at)*speed,x=a.lane,y=1-f
 if(!fair){y=a.lane;x=a.key%2?f:1-f}
 if(room===1){if(fair)x+=.065*Math.sin(f*8);else y+=.07*Math.sin(f*7)}
 if(room===2){x=.5+.42*Math.sin(5*f+a.key);y=.5+.42*Math.cos(5*f+a.key)}
 if(room===3){x=a.lane+(0.5-a.lane)*f;y=f}
 a.b.style.left=(innerWidth-65)*x+'px';a.b.style.top=68+(innerHeight-155)*y+'px'
 if(f>1)a.b.remove()
 }
 targets=targets.filter(a=>a.b.isConnected);frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}

function keypad(){let s='';talk(story[8]);$('#challenge').innerHTML='<h2>Check your backpack for the code.</h2><p id="pin">_ _ _</p><div class="keys">'+[1,2,3,4,5,6,7,8,9].map(n=>'<button>'+n+'</button>').join('')+'</div><button id="del">⌫ Delete</button>'
 function update(){$('#pin').textContent=s.padEnd(3,'_').split('').join(' ')}
 $('#del').onclick=()=>{s=s.slice(0,-1);update()};document.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>{s+=b.textContent;update();tone(600);if(s===code.join('')){run31();return}if(s.length===3){break31();tone(150);s='';$('#pin').textContent='Try again'}})}
function rows(missed){return '<table><tr><th>Lock</th><th>Question</th><th>Correct answer</th>'+(missed?'<th>Incorrect answers</th><th>Hints used</th>':'')+'</tr>'+list.map(([p,o,c,h,d],i)=>missed&&history29[i].tries.length<2?'':'<tr><td>'+(i+1)+'</td><td>'+p+picture(d)+'</td><td>'+o[c]+'</td>'+(missed?'<td>'+history29[i].tries.slice(0,-1).join(', ')+'</td><td>'+history29[i].hints+'</td>':'')+'</tr>').join('')+'</table>'}
function pdfCarnival33(){download33(document.title,pilot,grade,set,tracks[grade][focus31],list.map(([prompt,opts,c],i)=>({...history29[i],prompt,correct:opts[c],stage:titles[Math.floor(i/5)]})))}
function report(guide){let count=history29.filter(x=>x.tries.length>1).length
 main.innerHTML='<section class="glass" id="record"><h2>Carnival · Grade '+grade+' · Set '+'ABC'[set]+' · '+tracks[grade][focus31]+'</h2>'+(guide?'<h3>Teacher answer key</h3>':'<p>'+name29+' · First try correct '+(20-count)+'/20</p><h3>Missed questions ('+count+')</h3>'+(count?'<p>These locks took more than one try. Every lock was solved.</p>':''))+((guide||count)?rows(!guide):'<p>All correct on the first try!</p>')+'<div class="row">'+(guide?'':'<button class="go" onclick="pdfCarnival33()">Download PDF</button>')+'<button onclick="print()">Print / PDF</button><button id="back">Back</button></div></section>';$('#back').onclick=guide?()=>location.href='./#teachers':()=>finish(false)}
function finish(speak=true){phase="complete";refreshNav();if(speak)talk(lines[19]);main.style.setProperty('--bg','url(carnival.webp)');main.innerHTML=crew+'<section class="glass"><div id="cert"><h3>THINK OR ELSE! · CARNIVAL</h3><h2>Master of the Midway</h2>'+face(id)+'<h2>'+name29+'</h2><p>Total Malfunction · Grade '+grade+' · '+tracks[grade][focus31]+'</p>20 locks solved · 4 items · '+found.length+' stars</div><p class="row"><button class="go" onclick="print()">Print / PDF</button><button id="review">Teacher record</button><a href="./#missions">Missions →</a></p></section>';$('#review').onclick=()=>report(false);if(speak){const r=$('#cert').getBoundingClientRect();for(const x of [r.left,r.right])pop32(document.body,x,Math.min(innerHeight*.86,r.bottom),65,true)}}
document.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>showMenu(b.dataset.menu));
$('#goHome').onclick=e=>{e.preventDefault();showMenu('home')};$('#menuClose').onclick=closeMenu;$('#menuLayer').onclick=e=>{if(e.target===$('#menuLayer'))closeMenu()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if(params.get('guide')==='yes'&&tracks[grade]&&[0,1,2].includes(set)){list=locks(grade,set,focus31);mount();report(true)}else select()

function diagram33(p){
 const frame=body=>'<svg style="display:block;margin:4px auto;width:min(100%,210px);height:74px" viewBox="0 0 210 78" fill="#6b36c6" stroke="#59f5fb" stroke-width="2.5" aria-hidden="true">'+body+'</svg>'
 let z=p.match(/(triangle|square|pentagon|hexagon|octagon) panel/)
 if(z){
 const count=({triangle:3,square:4,pentagon:5,hexagon:6,octagon:8})[z[1]]
 return frame('<polygon points="'+Array.from({length:count},(_,i)=>{let a=2*Math.PI*i/count-Math.PI/2+(count%2?0:Math.PI/count);return (105+36*Math.cos(a))+','+(39+36*Math.sin(a))}).join(' ')+'"/>')
 }
 if(p.startsWith('Classify')){
 let a=parseInt(p.split(' ')[2])*Math.PI/180
 return frame('<path fill="none" d="M170 70H105L'+(105+64*Math.cos(a))+' '+(70-64*Math.sin(a))+'"/><path fill="#ff72c2" stroke="white" d="M105 70h23A23 23 0 0 0 '+(105+23*Math.cos(a))+' '+(70-23*Math.sin(a))+'Z"/>')
 }
 if(p.startsWith('The hatch')){
 let [a,b]=p.match(/\d+/g).map(Number),s=Math.min(178/a,65/b)
 return frame('<rect x="'+(105-a*s/2)+'" y="'+(39-b*s/2)+'" width="'+a*s+'" height="'+b*s+'"/>')
 }
 if(p.includes('quarter')){
 let [a,b,c]=p.match(/\d+/g).map(Number)
 return frame([a,b,c].map((n,i)=>Array.from({length:n},(_,j)=>'<circle cx="'+(22+i*74+j%3*22)+'" cy="'+(22+Math.floor(j/3)*33)+'" r="'+[16,10,11][i]+'" fill="'+['#ddd7ff','#b6eaff','#ff995f'][i]+'" stroke="#231442"/><text x="'+(22+i*74+j%3*22)+'" y="'+(26+Math.floor(j/3)*33)+'" font-size="11" fill="#231442" stroke="none" text-anchor="middle">'+[25,10,1][i]+'</text>').join('')).join(''))
 }
 return ''
}
