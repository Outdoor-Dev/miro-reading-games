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
 return '<button data-wear="'+(i+1)+'" aria-pressed="'+on+'" '+(ok?'':'disabled')+'>'+(ok?'<img alt="'+n+' sticker" src="'+parks[i]+'">':'<span>✦</span>')+'<b>'+extras[i+1]+'</b><small>'+(ok?(on?'✓ Equipped':'Equip'):'Find in '+places[i])+'</small></button>'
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
audio29[lines[13]]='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'
let main=root,phase='home',pilot='Rookie',avatar=0,skin=new Set(),finds=found,items=[],digits=code,activeMenu='',resumeIntro=false,muted=false,narration=true,musicOn=true,reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches
const names=['Cat','Raccoon','Squirrel'],portraits=names.map((_,i)=>'crew'+i+'.webp'),data=loot.map(item=>({item})),lootNotes=titles,achievementNames=gear
const currentMovie=()=>$('#movie')?theme:null
function lootIcon(i){return '<span class="loot-icon" style="color:'+colors[i]+'">'+['★','✹','♥','✴'][i]+'</span>'}
function restartGame(){location.replace('carnival.html?v=37')}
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
 room=Math.floor(idx/5);main.style.setProperty('--bg','url('+parks[room]+')')
 main.innerHTML='<div class="title">'+titles[room]+' · G'+grade+' · '+'ABC'[set]+' <span id="stars">✦ '+found.length+'/4</span><div class="steps30"></div></div><div id="sky"><div id="explorer" data-skin=""><div class="suit"><span>'+badges[id]+'</span><i></i></div><b>'+name29+'</b></div><button aria-label="Secret star" class="star" style="left:'+ [69,28,83,75][room]+'%;top:'+ [16,30,19,16][room]+'%">✦</button></div><section class="glass" id="challenge"></section>'
 build31();midway();dress();$('#sky').onclick=e=>{if(e.target.closest('button'))return;let r=$('#sky').getBoundingClientRect();$('#explorer').style.left=Math.min(88,Math.max(12,(e.clientX-r.left)*100/r.width))+'%';$('#explorer').style.top=Math.min(77,Math.max(24,(e.clientY-r.top)*100/r.height))+'%'}
 $('.star').onclick=e=>{e.target.remove();found.push(room);skin.add(room+1);refreshNav();dress();tone(1050);$('#stars').textContent='✦ '+found.length+'/4';burst31([69,28,83,75][room],[16,30,19,16][room],'#fff276')}
 const label=(fair?['Ticket booth','Striped tub','Balloon pump','Launch box']:['Airlock','Magnet','Dish','Reactor'])[room]
 $('#challenge').innerHTML='<small>'+names[room%3]+' · Field mission</small><h2>'+lines[1+room]+'</h2><button id="repeat30">▶ Hear again</button>'
 talk(lines[1+room]);$('#repeat30').onclick=()=>talk(lines[1+room])
 let obj=$('#device33')
 obj.setAttribute('aria-label',label);obj.insertAdjacentHTML('beforeend','<strong>'+label+' →</strong>')
 obj.onclick=()=>{obj.onclick=null;obj.querySelector('strong').remove();obj.disabled=true;obj.style.pointerEvents='none';obj.classList.add('lit33');tone(650);burst31(50,45,colors[room]);talk(lines[5+room]);$('#challenge').innerHTML='<h2>'+lines[5+room]+'</h2><small>Choose a control to start.</small>';levers37(true)}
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
const parks=['carnival.webp','fair1.webp','fair2.webp','fair3.webp']
function midway(){
 const sky=$('#sky')
 sky.insertAdjacentHTML('beforeend',`<div id="hazard" aria-hidden="true"></div><div id="fixes" aria-hidden="true"></div>
 <svg id="jolt" aria-hidden="true" viewBox="0 0 220 252" stroke="#200d36" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
 <g fill="#ff2466"><path d="M64 204q-57 8-25 37h55v-36z"/><path d="M153 204q57 8 25 37h-55v-36z"/></g>
 <g class="piece" style="--dx:-48px;--dy:32px;--r:-105deg"><path fill="#33edfe" d="M79 140L22 101l-11 32 53 56z"/><path fill="white" d="M14 131Q-12 120 7 101Q-1 61 18 80Q39 64 38 96Q63 77 46 118Z"/></g>
 <g class="piece" style="--dx:42px;--dy:59px;--r:150deg"><path fill="#33edfe" d="M141 140l57-39 11 32-53 56z"/><path fill="white" d="M206 131q26-11 7-30q8-40-11-21q-21-16-20 16q-25-19-8 22Z"/></g>
 <rect x="55" y="128" width="110" height="87" rx="22" fill="#842bdf"/><path d="M63 151L108 139L157 151V190L109 207L63 190Z" fill="#ffe255"/><path d="M110 107v40m-22-29h44m-44 13h44" stroke="#52ffff"/>
 <g class="piece" style="--dx:-32px;--dy:-34px;--r:-24deg">
 <path fill="#ff286d" d="M75 52Q28 10 27 62Q-4 81 27 95Q23 130 68 116H163Q209 131 196 97Q230 74 194 58Q194 19 144 51Z"/>
 <rect x="47" y="40" width="126" height="97" rx="44" fill="#fffaed"/>
 <path fill="#271340" d="M66 68L94 76L78 114Z M154 68L126 76L142 114Z"/>
 <path stroke="#67ffff" d="M76 84h7m54 0h7"/>
 <path fill="#ef2663" d="M84 111Q110 120 136 111Q108 145 84 111Z"/>
 <g class="piece" style="--dx:-15px;--dy:-34px;--r:-45deg"><path fill="#29ebed" d="M64 47L74 5L144 9L153 50Z"/><path stroke="#ffd521" stroke-width="14" d="M53 44L161 48"/></g>
 <g class="piece" style="--dx:57px;--dy:96px;--r:240deg"><circle fill="#ff1856" cx="110" cy="94" r="17"/><circle fill="#fff" stroke="none" cx="105" cy="88" r="5"/></g></g>
 <path fill="#ff2a79" d="M109 167L79 152V191L109 177L141 191V152Z"/><circle cx="110" cy="171" r="11" fill="#52fff2"/></svg>`)
 sky.dataset.stop=room
 const signs=['JAMMED','OVERFLOW','LEAK','SHORT CIRCUIT']
 $('#hazard').innerHTML='<b>'+signs[room]+'</b>'+Array.from({length:5},(_,i)=>'<i style="--i:'+i+'"></i>').join('')
 rig36()
 if(room===0)for(let i=0;i<10;i++){
 const ticket=document.createElement('span');ticket.className='junk item0';ticket.textContent='★';sky.append(ticket)
 ticket.style.left=(7+i*9)+'%';ticket.style.animationDelay=(-i*.63)+'s'
 }



}
function break31(){
 const sky=$('#sky'),robot=$('#jolt')
 clearTimeout(robot.hide36);clearTimeout(robot.pop36)
 spotlight37(robot,false);robot.classList.add('arrived')
 if(reduceMotion)robot.classList.add('broken')
 else robot.pop36=setTimeout(()=>robot.classList.add('broken'),235)
 $('#device33')?.classList.add('fried')
 if(!reduceMotion)sky.animate([{translate:'-4px'},{translate:'4px'},{translate:'0'}],{duration:100,iterations:3})
 burst31(79,43,'#fb2873',36);burst31(49,41,'#ffd017',20)
 if(!reduceMotion)for(let i=0;i<9;i++){
 const bolt=document.createElement('b');bolt.textContent=i%2?'⚙':'ϟ';bolt.style.cssText='pointer-events:none;position:absolute;left:78%;top:41%;font-size:24px;z-index:5;color:#ffec50;text-shadow:2px 2px #290725';sky.append(bolt)
 bolt.animate([{transform:'translate(0,0)'},{transform:'translate('+(-115+23*i)+'px,-55px) rotate(165deg)',offset:.4},{transform:'translate('+(-156+32*i)+'px,98px) rotate(470deg)',opacity:0}],{duration:670+i*42,fill:'forwards'}).onfinish=()=>bolt.remove()
 }
}
function repair31(){
 const robot=$('#jolt')
 if(!robot?.classList.contains('arrived'))return
 clearTimeout(robot.pop36);clearTimeout(robot.hide36)
 spotlight37(robot,true);robot.classList.remove('broken');$('#device33')?.classList.remove('fried');tone(515);burst31(79,47,'#53ffdd')
 robot.hide36=setTimeout(()=>robot.classList.remove('arrived'),reduceMotion?0:690)
}
function flare(x){
 let sky=$('#sky'),r=document.createElement('div')
 r.style.cssText='position:absolute;pointer-events:none;bottom:2%;z-index:6;height:39%;width:5px;background:linear-gradient(#fff,#ffe02c,transparent);box-shadow:0 -6px 10px #ff5a38;left:'+x+'%'
 sky.append(r)
 const boom=()=>{r.remove();if(sky.isConnected){tone(210);burst31(x,23,colors[Math.floor(Math.random()*4)],58)}}
 if(reduceMotion)boom();else r.animate([{transform:'translateY(40%)'},{transform:'translateY(-105%)'}],{duration:405}).onfinish=boom
}
function action31(){
 const i=idx%5
 $('#feedback').textContent='Choose a control!'
 levers37(false)
 $('#hazard').querySelectorAll('i')[i].classList.add('restored')
 if(i===4){$('#hazard b').textContent=['PRINTING','VALVE CLOSED','SEALED','ONLINE'][room];$('#hazard').classList.add('safe')}
}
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
 $('#device33').style.opacity='.16';$('#fixes').replaceChildren()
 $('#sky').insertAdjacentHTML('beforeend','<div id="task33"></div>')
 let row=$('#task33'),match=fair?room===2:room===0
 const note=()=>$('#note').textContent=match?seq.slice(turn).map(i=>labels[i]).join('   '):(!fair&&room===2?'Tap to turn 90°':turn+' / 3')
 note()
 order.forEach((v,j)=>{
 const b=document.createElement('button');b.textContent=labels[v];row.append(b)
 if(room===1){
 b.setAttribute('aria-label',v>2?'Burnt kernel':'Golden kernel')
 b.style.cssText='background:none;box-shadow:none;border:0;padding:0;min-width:0;width:min(15vw,80px)'
 b.innerHTML='<svg viewBox="0 0 50 50" style="width:100%;display:block;filter:drop-shadow(0 0 4px '+(v>2?'#120a28':'#ffdc15')+')">'+corn36(25,25,22,v>2)+'</svg>'
 }
 if(room===2){b.style.cssText='border-radius:50%;aspect-ratio:4/5;background:radial-gradient(circle at 28% 19%,white 2%,'+['#ff538e','#ffdb2c','#50ffff'][v]+' 26%,#81257e 145%)'}
 if(room===3){
 b.setAttribute('aria-label',['Short fuse','Medium fuse','Long fuse'][v])
 b.style.cssText='width:min(19vw,90px);background:#29194e;border-color:#86fbff;padding:5px'
 b.innerHTML='<svg viewBox="0 0 54 90"><rect x="10" y="61" width="34" height="25" rx="5" fill="#ff2768" stroke="#ffe040" stroke-width="3"/><path d="M27 61V'+(46-v*20)+'" stroke="#ffe682" stroke-dasharray="5,1" stroke-width="6"/></svg>'
 }
 if(room===0){b.style.border='3px dashed #67204e'}
 if(room===1){b.className='drift33';b.style.animationDelay=-j*.48+'s'}
 if(!fair&&room===2)b.style.rotate=angle+'deg'
 b.onclick=()=>{
 if(!fair&&room===2){angle+=90;b.style.rotate=angle+'deg';tone(650);if(angle%360)return;turn=2}
 else if(room===1?v>2:v!==seq[turn]){break31();tone(140);talk(Object.keys(cues33)[41]);note();return}
 repair31();b.disabled=true;b.style.opacity=.1;tone(650+turn*110)
 const rect=b.getBoundingClientRect(),sky=$('#sky').getBoundingClientRect()
 burst31((rect.left+rect.width/2-sky.left)*100/(sky.width||1),(rect.top+rect.height/2-sky.top)*100/(sky.height||1),colors[v%4])
 turn++;note();if(turn===3)reward()
 }
 })
}
function run31(){
 repair31();let text=Object.keys(cues33)[fair?18:38],n=0
 $('#challenge').innerHTML='<h2>'+text+'</h2>';talk(text)
 $('#device33').remove();$('#sky').insertAdjacentHTML('beforeend','<div id="task33"></div>')
 for(let i=0;i<3;i++){
 let b=document.createElement('button');b.innerHTML=fair?'➤':'<img width="60" alt="'+names[i]+'" src="crew'+i+'.webp">'
 b.setAttribute('aria-label','Launch rocket '+(i+1))
 b.style.cssText='width:min(20vw,100px);background:#1a113c;border-color:'+colors[i]
 b.innerHTML='<svg viewBox="0 0 60 108" stroke="#110d32" stroke-width="3"><path fill="#ffb529" d="M14 66L1 98L30 84L59 98L46 66Z"/><rect x="14" y="28" width="32" height="58" rx="6" fill="white"/><path fill="'+colors[i]+'" d="M5 35L30 3L55 35ZM14 50L46 38V56L14 68Z"/></svg>'
 $('#task33').append(b)
 b.onclick=()=>{b.disabled=true;b.style.opacity=.15;tone(700+i*160);boom37(true);flare(29+i*21);burst31(29+i*21,33,colors[i],50);if(++n===3){if(!reduceMotion)for(let j=0;j<9;j++)setTimeout(()=>{flare(10+(j*31)%80);boom37(j%3===0)},j*129);setTimeout(escape30,reduceMotion?150:1550)}}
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
 show36(el)
 let cleared=false,landed=false
 function end(){if(cleared)return;cleared=true;el.remove();finish()}
 function land(){if(cleared||landed)return;landed=true;el.classList.add('outside');el.querySelector('h2').textContent=lines[18];tone(960);talk(lines[18],()=>{if(!cleared)el.querySelector('h2').textContent='MISSION COMPLETE · '+pilot});$('#fast').textContent='Get certificate →';$('#fast').onclick=end}
 $('#fast').onclick=land;talk(lines[17]);[300,450,600,900].forEach((f,i)=>setTimeout(()=>{if(!cleared)tone(f)},i*360));setTimeout(land,reduceMotion?1300:5100)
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
 record.tries.push(b.textContent);if(+b.dataset.opt!==c){break31();tone(145);talk(lines[23]);$('#feedback').textContent='The clown blew a spring! Try again.';b.animate?.([{transform:'translateX(-5px)'},{transform:'translateX(5px)'}],{duration:75,iterations:3});return}
 pad.close();$('.steps30').children[idx%5].className='lit';panel.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true);b.style.background='#006957';$('#helper').hidden=true;$('.tips').hidden=true
 repair31();burst31(48,37,colors[room]);pulse();talk(lines[20+idx%3]);tone(890);action31()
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
 box.innerHTML='<small>Gear recovered</small><h2>'+loot[room]+'</h2><p>'+(room<3?'':'Ready for the final code.')+'</p><h3>Unlocked · '+["Bullseye Blitz","Butter Avalanche","Claw Rescue","Sky Symphony"][room]+'</h3><div class="row"><button id="play" class="go">Play 25s ▶</button><button id="advance">'+(room===3?'Restart keypad':'Next room')+' →</button></div>'
 $('#advance').onclick=room===3?keypad:scene;$('#play').onclick=runGame
}
// Render the opening from the theme clock, so a slow start never skips ahead of the song.
function movie(){
 main.innerHTML='<div id="movie"><canvas style="display:block;width:100%;height:100%"></canvas><h2></h2><button>Skip intro</button></div>'
 const m=$('#movie'),cv=m.firstChild,c=cv.getContext('2d'),img=src=>{let el=new Image();el.src=src;return el}
 const cast=Array.from({length:6},(_,i)=>img('actor'+i+'.webp')),bg=Array.from({length:4},(_,i)=>img(parks[i]))
 const carnival=film33==='carnival',space=film33==='gravity',pi=Math.PI,ink='#1a0830',lime='#dcff39',pink='#ff3088',blue='#43fff1'
 let alive=true
 function stop(){if(!alive)return;alive=false;theme.onended=null;theme.pause();welcome()}
 m.querySelector('button').onclick=stop;theme.onended=stop;theme.muted=!sound||!musicOn
 function frame(){
 if(!alive||!m.isConnected)return
 let t=theme.currentTime||0,k=Math.min(4,Math.floor(t/3)),u=reduceMotion?.53:t/3-k
 const w=1280,h=720,ratio=cv.clientWidth/Math.max(1,cv.clientHeight)
 if(!cv.width||cv.width!==w||cv.height!==Math.round(w/ratio)){cv.width=w;cv.height=Math.round(w/ratio)}
 const H=cv.height,scale=Math.min(1,H/h),offset=H*.49-360*scale
 c.setTransform(1,0,0,1,0,0)
 const sky=bg[k%4],z=Math.max(1,H/720)*(1+u*.09)
 c.fillStyle=ink;c.fillRect(0,0,w,H)
 if(sky.naturalWidth)c.drawImage(sky,640-640*z,H/2-360*z,w*z,720*z)
 c.setTransform(scale,0,0,scale,640*(1-scale),offset)
 const shape=(x,y,r,fill,stroke=ink)=>{c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=6;c.stroke()}
 function actor(n,x,y,size,a=0){
 let f=cast[n];if(!f.naturalWidth)return
 c.save();c.translate(x,y);c.rotate(a);c.drawImage(f,-size/2,-size/2,size,size);c.restore()}
 function word(s,x,y,size=86,fill=lime){
 c.save();c.textAlign='center';c.font='italic 1000 '+size+'px system-ui';c.lineJoin='round';c.strokeStyle=ink;c.lineWidth=19;c.strokeText(s,x,y,1120);c.fillStyle=fill;c.fillText(s,x,y,1120);c.restore()}
 function boom(x,y,v){
 if(v<0||v>1)return
 for(let j=0;j<37;j++){let a=j*2.4,d=v*(130+j%7*62);shape(x+d*Math.cos(a),y+d*Math.sin(a)+v*v*140,3+(1-v)*11,[pink,blue,lime,'white'][j%4],'transparent')}}
 function rock(x,y,r){
 c.save();c.translate(x,y);c.rotate(u*10);shape(0,0,r,carnival?pink:space?'#88759b':'#a45529');shape(-r*.34,-r*.38,r*.23,carnival?'white':'#582e4c');shape(r*.4,r*.2,r*.27,'#622549');c.restore()}
 if(k===0){
 actor(1,270,370,395);actor(2,790,349+60*Math.sin(u*pi),490)
 if(u<.43){word('DO NOT PRESS',640,126,76,'#fff');shape(669,498,54,pink)}
 else{boom(670,490,(u-.43)*1.8);word(carnival?'POP!':space?'GRAVITY OFF!':'KRAK!',640,165,108);actor(4,290-u*220,490-u*230,363,-u*.9)}
 }else if(k===1){
 if(space){
 for(let j=0;j<5;j++)rock(120+j*270,730-((j*110+u*530)%850),39)
 actor(4,350,600-u*580,320,-u*2);actor(5,915,630-460*u,390,u*3);actor(0,150+u*1000,320-100*Math.sin(pi*u),315)
 }else{
 c.fillStyle=carnival?'#81145a':'#007c91';c.fillRect(0,535,w,300)
 for(let j=0;j<16;j++)shape(j*105-105*u,552+11*Math.sin(u*12+j),52,carnival?'#ffcc66':blue,'transparent')
 for(let j=0;j<3;j++){let x=165+j*390; c.fillStyle='#421344';c.fillRect(x,465,196,110);c.fillStyle='#ffb742';c.fillRect(x,465,196,23)}
 actor(3,100+u*1120,357-180*Math.abs(Math.sin(u*pi*3)),250)
 actor(4,220+u*780,481-225*Math.abs(Math.sin(u*pi*2)),234,-.42)
 actor(5,860+u*280,380+u*u*185,218,u);boom(1100,530,(u-.7)*3)
 }
 }else if(k===2){
 actor(1,270,347,475)
 c.lineWidth=13;c.strokeStyle=blue;c.beginPath();c.moveTo(380,350);c.lineTo(850,245+110*Math.sin(u*10));c.stroke()
 for(let j=0;j<3;j++){let x=676+j*177,y=311;shape(x,y,81,u*4>j+1?blue:ink,'white');word((carnival?['★','★','★']:space?['▲','●','◆']:['☀','◆','☾'])[j],x,y+26,64,'#fff')}
 if(u>.73){boom(843,290,(u-.73)*3);word('UNLOCKED!',764,532,87)}
 }else if(k===3){
 rock(-160+1130*u,361,222)
 for(let j=0;j<10;j++){c.fillStyle='#fff8';c.fillRect((1800-2200*u+j*137)%1400,90+j*48,155,5)}
 actor(5,310+924*u,400-100*Math.sin(pi*u),316,u*.44);actor(0,600+780*u,331-164*Math.sin(pi*u),354);actor(4,476+780*u,348+64*Math.sin(u*12),242)
 if(u>.75)boom(930,395,(u-.75)*4)
 }else{
 c.fillStyle='#160729aa';c.fillRect(-500,-1200,2500,3500)
 boom(650,320,u);actor(0,305,390,337);actor(2,943,376,358);actor(1,642,380,374)
 word('THINK OR ELSE!',640,148,116);word(pilot+' • YOU’RE IN!',640,606,63,'white')
 }
 m.querySelector('h2').textContent=['BIG IDEAS, BAD DECISIONS.','THREE WEIRD BRAINS ON SECRET MISSIONS.','CRACK THE CODE, STEAL THE SHOW.','READY, SET, LET’S GO!',film33==='egypt'?'THE PHARAOH’S GLITCH':carnival?'CARNIVAL MALFUNCTION':'GRAVITY OFFLINE'][k]
 requestAnimationFrame(frame)
 }
 theme.currentTime=0;theme.play().catch(stop);frame()
}

function runGame(){
 silence()
 const el=document.createElement('section');el.id='run';el.setAttribute('role','dialog')
 const title=['Bullseye Blitz','Butter Avalanche','Claw Rescue','Sky Symphony'][room],hint=['Shoot the bullseyes • Gold scores double','Catch +100 • Burnt −50','Tap to drop the claw on a prize','Tap a lane when the star hits its ring'][room]
 el.innerHTML='<canvas tabindex="0" aria-label="'+hint+'"></canvas><b id="hud"></b><button class="leave">Exit</button>'
 document.body.append(el)
 const cv=el.firstChild,c=cv.getContext('2d'),bg=new Image(),ink='#16092e',pink='#ff2777',gold='#ffe632',aqua='#4fffee',lime='#bcff27',palette=[pink,aqua,gold,lime,'#b674ff'],faces=[0,1,2].map(i=>{let a=new Image();a.src='crew'+i+'.webp';return a})
 bg.src=parks[room];cv.focus()
 let fill36=0
 let W,H,U,x,y,T=0,points=0,combo=0,last=performance.now(),frame,stop=false,elapsed=0,parts=[],balls=[],shot=null,claw=null,next=0,keys={},tub=.5,aim=.5,miss=0,flash=0,finished=false,ready=false
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
 function size(){let d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;U=Math.min(W,H);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);x=W/2;y=H*.5}
 size()
 const circle=(a,b,r,col,s=0,border=ink)=>{c.beginPath();c.arc(a,b,r,0,Math.PI*2);c.fillStyle=col;c.fill();if(s){c.lineWidth=s;c.strokeStyle=border;c.stroke()}}
 const box=(a,b,w,h,col,s=0)=>{c.fillStyle=col;c.fillRect(a,b,w,h);if(s){c.lineWidth=s;c.strokeStyle=ink;c.strokeRect(a,b,w,h)}}
 const label=(str,a,b,r,col='white')=>{c.font='1000 '+r+'px system-ui';c.lineWidth=Math.max(3,r*.17);c.strokeStyle=ink;c.strokeText(str,a,b);c.fillStyle=col;c.fillText(str,a,b)}
 function pop(a,b,col,n=36){
 for(let i=0;i<(reduceMotion?4:n);i++){
 let ang=i*6.28/n,v=U*(.2+Math.random()*.55);parts.push({a,b,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v-U*.2,col:i%2?col:palette[i%5],life:.54+Math.random()*.42})
 }}
 function win(a,b,value,col){
 combo++;let score=value+Math.min(combo-1,5)*10;points+=score;tone(660+Math.min(combo,9)*70);pop(a,b,col);parts.push({a,b,vx:0,vy:-U*.35,life:.74,col:gold,txt:'+'+score})
 }
 function lose(){combo=0;miss=.16;tone(140)}
 function exit(){if(stop)return;stop=true;cancelAnimationFrame(frame);window.removeEventListener('resize',size);window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);el.remove();$('#play').textContent='Replay · '+points+' pts';$('#advance').focus()}
 function end(){
 finished=true;tone(1110)
 if(room===3){c.clearRect(0,0,W,H);if(bg.naturalWidth)c.drawImage(bg,0,0,W,H);$('#hud').textContent='Grand finale · '+points+' pts';show36(el,score36)}else score36()
 }
 function score36(){if(stop)return;el.insertAdjacentHTML('beforeend','<div class="scoreBoard"><strong>'+title+'</strong><h2>'+points+' points</h2><button class="go">Continue →</button><button>Play again</button></div>')
 const [go,again]=el.querySelectorAll('.scoreBoard button');go.onclick=exit;again.onclick=()=>{exit();runGame()};go.focus()
 }
 function fire(){
 if(finished||stop)return
 if(!ready){ready=true;last=performance.now();return}
 if(room===0){
 shot={x,y,t:T};tone(325)
 let o=balls.filter(o=>!o.down&&Math.hypot(o.x-x,o.y-y)<o.r*1.17).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]
 if(o){o.down=T+.9;win(o.x,o.y,o.gold?200:100,o.col)}else combo=0
 }else if(room===2&&!claw){claw={x:crane(),t:T,pick:null,checked:false};tone(380)}
 else if(room===3){
 const lane=clamp(Math.floor(x/W*3),0,2),o=balls.find(o=>o.lane===lane&&Math.abs(o.y-H*.73)<U*.115)
 if(o){balls.splice(balls.indexOf(o),1);win(o.x,o.y,100,o.col);pop(o.x,H*.3,o.col,85);flash=.16}else lose()
 }
 }
 function move(e){x=e.clientX;y=e.clientY;aim=x/W}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);move(e);fire()}
 cv.onpointermove=move
 function key(e){
 if(e.key==='Escape')return exit()
 if(finished||e.target!==cv)return
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Enter','1','2','3'].includes(e.key)){e.preventDefault();keys[e.key]=e.type==='keydown'
 if(keys[e.key]&&!e.repeat){if(room===3&&/^[123]$/.test(e.key)){x=W*(+e.key-.5)/3;fire()}else if(e.key===' '||e.key==='Enter')fire()}}
 }
 window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('resize',size);el.querySelector('.leave').onclick=exit
 function crane(){return W*(.5+.4*Math.sin(T*1.85))}
 function tick(now){
 if(stop||finished)return
 let dt=ready?Math.min(.065,(now-last)/1000):0;last=now;T+=dt;elapsed=T;miss-=dt;flash-=dt
 if(T>=25){end();return}
 const dir=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)
 x=clamp(x+dir*dt*U*.9,0,W);y=clamp(y+((keys.ArrowDown?1:0)-(keys.ArrowUp?1:0))*dt*U*.9,0,H)
 if(dir)aim=x/W
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 if(bg.naturalWidth){let s=Math.max(W/bg.width,H/bg.height)*1.055;c.drawImage(bg,(W-bg.width*s)/2+(W*.5-x)*.045,(H-bg.height*s)/2+(H*.5-y)*.045,bg.width*s,bg.height*s)}
 box(0,0,W,H,'#0b032a68')
 if(room===0){
 if(!balls.length)for(let i=0;i<6;i++)balls.push({i,gold:i===1,col:i===1?gold:[pink,aqua,'#b574ff'][i%3],down:0})
 for(let j=0;j<2;j++){
 let Y=H*(.32+j*.32)
 box(0,Y+U*.11,W,12,ink);box(0,Y+U*.11,W,4,j?pink:aqua)
 for(const o of balls.slice(j*3,j*3+3)){
 if(o.down>T)continue;o.down=0
 let k=o.i,r=U*(j?.088:.074),a=W*((k%3+.5)/3+.068*Math.sin(T*(1.7+T*.035)+k)),b=Y+U*.04*Math.sin(k+T*3)
 Object.assign(o,{x:a,y:b,r})
 box(a-2,b,4,Y+U*.11-b,'#ffe1fe')
 c.save();c.translate(a,b);c.scale(1,1.13);circle(0,0,r,o.col,4);circle(0,0,r*.75,'white');circle(0,0,r*.54,pink);circle(0,0,r*.31,'white');circle(0,0,r*.18,o.gold?gold:ink);circle(-r*.5,-r*.55,r*.12,'white');c.restore()
 }}
 const bx=W*.5,by=H*1.03,kick=shot?Math.max(0,.15-(T-shot.t))*U*.35:0
 c.save();c.translate(bx,by+kick);c.rotate(Math.atan2(x-bx,by-y)*.55);c.scale(U/540,U/540)
 box(-25,-142,50,85,'#6520bf',5);box(-17,-142,8,65,aqua);box(-30,-149,60,17,gold,5);box(-44,-95,88,128,pink,6);box(-32,-82,64,58,'#39216e',5);circle(0,-54,18,aqua,4);label('★',0,-54,20,gold)
 for(const d of [-1,1]){box(d*33-4,-83,8,69,'#401176',1);for(let j=0;j<5;j++)circle(d*33,-72+j*12,3,j===Math.floor(T*8)%5?'white':aqua);box(d*25-5,-133,10,24,pink,2)}
 box(-18,-161,36,11,ink,2);box(-14,-159,28,4,aqua);c.restore()
 if(shot&&T-shot.t<.12){let f=(T-shot.t)/.12;circle(bx+(shot.x-bx)*f,H-U*.23+(shot.y-H+U*.23)*f,7,gold,2)}
 circle(x,y,17,'#ffffff18',2,'white');box(x-23,y-1,46,2,'white');box(x-1,y-23,2,46,'white')
 }else if(room===1){
 if(T>=next){balls.push({x:W*(.07+Math.random()*.86),y:-25,v:H*(.36+Math.random()*.18+T*.007),bad:Math.random()<.24});next=T+.46-T*.006}
 tub+= (clamp(aim,.1,.9)-tub)*Math.min(1,dt*16)
 const a=tub*W,b=H*.79,r=U*.117
 for(const o of balls){
 o.y+=o.v*dt
 const z=U*.029;circle(o.x,o.y,z,o.bad?'#3d1a35':gold,3)
 for(let i=0;i<5;i++)circle(o.x+Math.cos(i*1.26)*z,o.y+Math.sin(i*1.26)*z,z*.68,o.bad?'#562b36':'#fff5bc')
 if(o.bad)label('×',o.x,o.y,z*1.6,pink)
 if(o.y>=b-z&&o.y<b+z&&Math.abs(o.x-a)<r+z*.5){o.hit=true;if(o.bad){lose();points-=50;fill36=Math.max(0,fill36-1);parts.push({a,b:b-34,vx:0,vy:-U*.27,life:1.15,col:"#ff7997",txt:"−50"})}else{fill36++;win(a,b,100,gold)}}
 }
 balls=balls.filter(o=>!o.hit&&o.y<H+40)
 box(a-r,b,2*r,r*1.35,'#fff1d8',4)
 for(let i=0;i<4;i++)box(a-r+i*r/2,b,r*.25,r*1.35,pink)
 box(a-.8*r,b+.09*r,1.6*r,r*1.16,'#331739',3)
 for(let j=0;j<Math.min(fill36*3,42);j++){
 let xx=a+(j%6-2.5)*r*.26,yy=b+r*(1.12-Math.floor(j/6)*.216)+Math.sin(j*5)*r*.044
 circle(xx,yy,r*.15,'#ffad17',1);circle(xx-r*.054,yy-r*.068,r*.1,'#fff2b1')
 }
 box(a-r-5,b-6,r*2+10,12,gold,3)
 if(fill36>=11)for(let j=0;j<Math.min(15,fill36-10);j++){let xx=a+((j*5)%8-3.5)*r*.22,yy=b-r*(.12+Math.floor(j/8)*.19);circle(xx,yy,r*.145,'#ffd83a',1);circle(xx-r*.04,yy-r*.04,r*.08,'#fff4c1')}
 label(fill36?'×'+fill36:'POP',a,b+r*.74,r*.46)



 }else if(room===2){
 const line=H*.72,sz=U*.16
 if(!balls.length)for(let i=0;i<5;i++)balls.push({i})
 box(0,line+sz*.45,W,H,'#380d59');box(0,line+sz*.45,W,10,aqua)
 function prize(o,a,b){let pic=faces[o.i%3];circle(a,b,sz*.49,ink,3,gold);if(pic.naturalWidth)c.drawImage(pic,a-sz/2,b-sz/2,sz,sz)}
 for(const o of balls){o.x=W*(o.i+.5)/5;if(o!==claw?.pick&&!(o.until>T))prize(o,o.x,line)}
 const a=claw?claw.x:crane(),f=claw?(T-claw.t)/1.25:0,b=H*.19+Math.sin(Math.min(1,f)*Math.PI)*(line-H*.19-sz*.42)
 if(claw&&f>=.48&&!claw.checked){claw.checked=true;claw.pick=balls.find(o=>!(o.until>T)&&Math.abs(o.x-a)<sz*.51);if(!claw.pick)lose()}
 if(claw?.pick)prize(claw.pick,a,b+sz*.45)
 c.save();c.translate(a,b);c.scale(sz/100,sz/100)
 const metal=c.createLinearGradient(-38,0,38,0);['#351487','#00cbee','#f6ffff','#5ec5f4','#5040bb','#fa31a8'].forEach((color,i)=>metal.addColorStop(i/5,color))
 box(-6,-H*100/sz,12,H*100/sz,metal,3)
 const grip=claw?.checked?.48:0
 for(const d of [-1,1]){
 c.save();c.scale(d,1);c.translate(17,6);c.rotate(grip)
 c.beginPath();c.moveTo(0,0);c.lineTo(37,15);c.lineTo(45,52);c.lineTo(23,73);c.lineTo(31,48);c.lineTo(22,25);c.lineTo(-4,16);c.closePath();c.fillStyle=metal;c.fill();c.lineWidth=3;c.strokeStyle=ink;c.stroke()
 circle(29,21,8,pink,3);circle(29,21,3,'white');c.restore()
 }
 box(-19,-35,38,17,gold,3);box(-37,-20,74,36,metal,4);box(-29,-13,58,20,ink,2)
 for(let n=-2;n<3;n++)circle(n*11,-3,4,Math.floor(T*8)%5===n+2?'white':grip?lime:pink)
 circle(-25,16,6,gold,3);circle(25,16,6,gold,3)
 c.restore()




 if(f>=1){if(claw.pick){win(a,b,200,aqua);claw.pick.until=T+2}claw=null}
 }else{
 let r=U*.082
 if(T>=next){let lane=Math.floor(Math.random()*3);balls.push({lane,x:W*(lane+.5)/3,y:-r,col:[pink,gold,aqua][lane]});next=T+.96-T*.017}
 for(let i=0;i<3;i++){
 const a=W*(i+.5)/3,col=[pink,gold,aqua][i]
 box(a-r,0,2*r,H*.73,'#11062f66');circle(a,H*.73,r,'#17052da6',5,col);label(i+1,a,H*.73+r*1.7,r*.7,col)
 }
 for(let o of balls){o.y+=H*(.42+T*.005)*dt;label('★',o.x,o.y,r*1.45,o.col);if(o.y>H*.73+U*.115)combo=0}
 balls=balls.filter(o=>o.y<=H*.73+U*.115)
 }
 for(let o of parts){o.life-=dt;o.a+=o.vx*dt;o.b+=o.vy*dt;c.globalAlpha=clamp(o.life*2,0,1);if(o.txt)label(o.txt,o.a,o.b,25,o.col);else{o.vy+=U*dt;c.save();c.translate(o.a,o.b);c.rotate(o.life*10);box(-4,-7,8,14,o.col);c.restore()}}
 c.globalAlpha=1;parts=parts.filter(o=>o.life>0)
 if(miss>0||flash>0){c.strokeStyle=miss>0?pink:aqua;c.lineWidth=20;c.strokeRect(0,0,W,H)}
 $('#hud').textContent=Math.ceil(25-elapsed)+'s · '+points+' pts'+(combo>1?' · ×'+combo:'')
 if(!ready){box(0,H*.35,W,H*.3,'#14072ceb');label(title,W/2,H*.414,Math.min(44,W*.075,H*.09),gold);label(hint,W/2,H*.51,Math.min(23,W*.04,H*.055));label('Tap to play',W/2,H*.59,Math.min(24,U*.05),lime)}
 frame=requestAnimationFrame(tick)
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
 const coins=[a,b,c],r=[17,11,12],col=['#dcdfff','#b7eaff','#fa9657']
 const groups=coins.map((n,i)=>Array.from({length:n},(_,j)=>({i,r:r[i]}))).flat()
 const cols=Math.min(groups.length,6),rows=Math.ceil(groups.length/cols)
 return '<svg role="img" aria-label="'+p+'" viewBox="0 0 '+cols*40+' '+rows*40+'" style="display:block;margin:4px auto;width:min(100%,'+cols*40+'px);max-height:115px">'+groups.map(({i,r},j)=>{
 const x=20+j%cols*40,y=20+Math.floor(j/cols)*40
 return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+col[i]+'" stroke="#211337" stroke-width="2"/><circle r="'+(r-3)+'" fill="none" stroke="#44283b" stroke-opacity=".35"/><text y="4" font-size="11" fill="#211337" text-anchor="middle">'+[25,10,1][i]+'</text></g>'
 }).join('')+'</svg>'
 }
 return ''
}
function corn36(x,y,r,black=false){
 return '<g transform="translate('+x+' '+y+') scale('+r/20+')" stroke="'+(black?'#190d1e':'#9a4306')+'" stroke-width="2.6"><path fill="'+(black?'#49303c':'#ffbd00')+'" d="M-15 4Q-25-8-10-12Q-6-24 6-15Q20-17 17-3Q25 8 11 12Q3 24-6 14Q-21 19-15 4Z"/><path fill="none" stroke="'+(black?'#8f7376':'#fff6a7')+'" stroke-width="5" d="M-12-5Q-9-10-5-6Q-3-15 3-10"/><path fill="'+(black?'#230e23':'#f17800')+'" stroke="none" d="M-9 3Q0 10 9 1Q10 16-9 3"/></g>'
}
function rig36(){
 const el=$('#device33 svg')
 if(room===0){
 el.insertAdjacentHTML('beforeend','<g id="wheel37" style="transform-origin:44px 118px"><circle cx="44" cy="118" r="24" fill="#35efff"/><path d="M44 94V142M20 118H68"/><circle cx="44" cy="98" r="8" fill="#ff3277"/></g><g id="stamp37"><path fill="#ff394d" d="M136 97H174V108H136Z M151 97V75H159V97Z"/><circle cx="155" cy="75" r="10" fill="#fc3"/></g><g id="printRoll"><rect x="75" y="100" width="50" height="43" rx="4" fill="#ffcf19"/><path stroke="#bc4818" stroke-dasharray="4 3" stroke-width="2" d="M80 108H120M80 134H120"/><text x="100" y="129" text-anchor="middle" font-size="22" stroke="none" fill="#24123c">★</text></g>')
 return
 }
 el.setAttribute('viewBox','0 0 420 244')
 if(room===1){
 el.innerHTML=`<defs><clipPath id="vatClip"><path d="M101 66H319L289 224H131Z"/></clipPath></defs>
 <path fill="#fe3867" d="M81 56H339L306 234H114Z"/><path fill="white" stroke="none" d="M100 60H128L154 231H131ZM320 60H292L266 231H289Z"/>
 <path fill="#391142" d="M101 66H319L289 224H131Z"/><g clip-path="url(#vatClip)"><g id="pile36" style="transform:translateY(159px);transition:transform .6s">${Array.from({length:72},(_,j)=>corn36(109+29*(j%8)+Math.sin(j)*5,76+21*Math.floor(j/8)+j%3*4,19)).join('')}</g></g>
 <rect x="72" y="46" width="276" height="24" rx="10" fill="#ffcd20"/><path d="M85 53H330" stroke="#fff692"/>
 <g id="valve36" style="transform-origin:343px 128px;transition:.6s"><circle cx="343" cy="128" r="34" fill="#51eaff"/><path d="M343 99V157M314 128H372M322 107L364 149M322 149L364 107"/><circle cx="343" cy="128" r="13" fill="#ff4277"/></g>`
 }else if(room===2){
 el.innerHTML=`<defs><radialGradient id="latex" cx=".34" cy=".28" r=".74"><stop stop-color="#ffb8f2"/><stop offset=".32" stop-color="#ff3184"/><stop offset=".8" stop-color="#d90061"/><stop offset="1" stop-color="#8421d7"/></radialGradient></defs>
 <path d="M121 208C210 257 291 236 291 206" fill="none" stroke-width="16"/><path d="M121 208C210 257 291 236 291 206" fill="none" stroke-width="6" stroke="#36eefe"/>
 <g id="plunger36"><rect x="81" y="23" width="21" height="120" fill="#bdedff"/><path d="M91 32V118" stroke="white"/><rect x="16" y="6" width="152" height="30" rx="14" fill="#ff2767"/><path d="M32 15H150" stroke="#ffadb1"/></g>
 <rect x="42" y="103" width="101" height="115" rx="14" fill="#7c32d3"/><rect x="33" y="94" width="119" height="21" rx="8" fill="#ffcf33"/><rect x="18" y="210" width="147" height="21" rx="7" fill="#ffcf33"/>
 <path stroke="#c671ff" d="M53 124V198"/><circle cx="93" cy="160" r="34" fill="#ffffd3"/><path d="M69 160A24 24 0 0 1 117 160" stroke="#1bc6ab" fill="none"/><path id="needle36" style="transform-origin:93px 160px;transition:.45s" d="M93 160L71 160" stroke="#e82954"/><circle cx="93" cy="160" r="5"/>
 <g id="latex36" style="transform-origin:291px 213px;transform:scale(.26);transition:transform .55s cubic-bezier(.2,1.55,.4,1)"><path fill="url(#latex)" d="M291 202C164 156 177 5 291 5C407 5 417 156 291 202L305 214H277Z"/><path d="M229 74Q242 32 282 28" stroke="white" stroke-width="13" fill="none"/><path d="M291 62L303 91L337 94L311 115L319 149L291 131L263 149L271 115L245 94L279 91Z" fill="#ffdf36"/></g>`
 }else{
 el.innerHTML=Array.from({length:5},(_,i)=>`<g transform="translate(${54+i*78} 0)"><g class="rocket36"><path fill="#ffe553" d="M-16 136L-32 165L0 149L32 165L16 136Z"/><rect x="-20" y="74" width="40" height="70" rx="6" fill="#fff"/><path fill="${colors[i%4]}" d="M-30 76L0 22L30 76ZM-20 96L20 80V100L-20 117ZM-20 134L20 118V137L-20 144Z"/></g></g>`).join('')+`<rect x="6" y="161" width="408" height="75" rx="17" fill="#430f75"/><path d="M18 174H402" stroke="#af58f6"/>`+Array.from({length:5},(_,i)=>'<circle class="cell36" cx="'+(54+i*78)+'" cy="204" r="17" fill="#ff2560"/>').join('')
 }
}
function fix36(i){
 const n=i+1,dev=$('#device33'),sky=$('#sky')
 if(room===0){
 sky.querySelectorAll(':scope > .junk').forEach((el,j)=>{if(j<2||n===5)el.remove()})
 if(!reduceMotion)$('#printRoll').animate([{transform:'scaleY(.15)'},{transform:'translateY(24px)'},{transform:'translateY(0)'}],{duration:520})
 }else if(room===1){
 $('#valve36').style.transform='rotate('+n*108+'deg)'
 $('#pile36').style.transform='translateY('+(159-n*32)+'px)'
 if(!reduceMotion)for(let j=0;j<12;j++){
 const kernel=document.createElementNS('http://www.w3.org/2000/svg','svg')
 kernel.innerHTML=corn36(24,24,20);kernel.setAttribute('viewBox','0 0 48 48');kernel.style.cssText='pointer-events:none;position:absolute;left:49%;top:36%;width:clamp(16px,3vw,42px);z-index:3';sky.append(kernel)
 kernel.animate([{transform:'translate(-36vw,6vh)'},{transform:'translate(-13vw,-13vh) rotate(200deg)',offset:.47},{transform:'translate('+(j%6-3)*1.6+'vw,4vh) rotate(390deg)',opacity:0}],{duration:570,delay:j*22,fill:'both'}).onfinish=()=>kernel.remove()
 }
 }else if(room===2){
 if(!reduceMotion)$('#plunger36').animate([{transform:'translateY(0)'},{transform:'translateY(59px)',offset:.46},{transform:'translateY(0)'}],{duration:660,easing:'ease-in-out'})
 $('#latex36').style.transform='scale('+(.26+n*.148)+')'
 $('#needle36').style.transform='rotate('+n*35+'deg)'
 }else{
 const rocket=dev.querySelectorAll('.rocket36')[i];dev.querySelectorAll('.cell36')[i].setAttribute('fill','#bcff36')
 if(reduceMotion)rocket.style.opacity=0
 else rocket.animate([{transform:'translateY(0)'},{transform:'translateY(-220px)',opacity:0}],{duration:520,fill:'forwards',easing:'ease-in'}).onfinish=()=>{if(sky.isConnected)flare(22+i*14)}
 }
}
function show36(el,done){
 if(reduceMotion){done?.();return}
 const canvas=document.createElement('canvas');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';el.append(canvas)
 const c=canvas.getContext('2d'),w=canvas.width=innerWidth,h=canvas.height=innerHeight,u=Math.min(w,h),start=performance.now(),v=[]
 const palette=['#ff3f87','#ffda36','#3bfff7','#abff1d','#d797ff','#ffffff']
 let k=0,last=start
 function tick(now){
 if(!el.isConnected)return
 let t=(now-start)/1000,dt=Math.min(.045,(now-last)/1000);last=now
 c.clearRect(0,0,w,h);c.globalCompositeOperation='lighter'
 while(k<37&&t>=(k<12?k*.19:2.28+(k-12)*.052)){
 const x=w*(.1+((k*17)%23)/28),y=h*(.14+((k*7)%11)*.042),col=palette[k%5]
 v.push({x:w*.5,y:h,tx:x,ty:y,col,life:.55,r:true});k++
 }
 for(let i=v.length-1;i>=0;i--){
 let a=v[i],px=a.x,py=a.y
 a.life-=dt
 if(a.r){let f=Math.max(a.life,0)/.55;a.y=a.ty+(h-a.ty)*f*f;a.x=a.tx+(w*.5-a.tx)*f}
 else{a.x+=a.dx*dt;a.y+=a.dy*dt;a.dy+=u*.33*dt;a.dx*=.982}
 c.strokeStyle=a.col;c.globalAlpha=a.r?1:Math.min(1,Math.max(0,a.life*1.6));c.lineWidth=a.r?5:3.8;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+(px-a.x)*3,a.y+(py-a.y)*3);c.stroke()
 if(a.life<=0){
 v.splice(i,1)
 if(a.r){if(t<2.8||i%3===0)boom37(t>2.8);for(let j=0;j<86;j++){let z=j*2.4,s=u*(.12+(t>2.8?.53:.33)*(j%3)/2);v.push({x:a.x,y:a.y,col:j%4?a.col:'#fff6bf',life:.68+Math.random()*.68,dx:s*Math.cos(z),dy:s*Math.sin(z)})}}
 }
 }
 if(t<5.1)requestAnimationFrame(tick);else{canvas.remove();done?.()}
 }
 requestAnimationFrame(tick)
}

function levers37(start){
 const sky=$('#sky'),dev=$('#device33'),panel=$('#challenge')
 const actions=[['Crank the reel','Stamp a pass'],['Pour butter','Drizzle caramel'],['Push the pump','Blast air'],['Fan burst','Spiral burst']][room]
 const paths=['M15 8A9 9 0 1 0 21 17H16A4 4 0 1 1 12 12V16L23 10L12 3V8Z','M9 14C10 10 4 3 12 3S14 10 15 14H19L22 19H2L5 14ZM3 21H21V23H3Z','M12 1C10 7 3 12 4 16A8 8 0 0 0 20 16C20 12 14 6 12 1Z','M1 9L19 2L21 7L3 14ZM5 16H20V19H5ZM16 10H20V15H16Z','M2 3H22V8H14V14H19V23H5V14H10V8H2Z','M13 0L2 14H10L8 24L22 9H14L17 0Z','M11 22L1 9L5 6L11 16L10 2H15L13 16L20 6L24 9L14 22Z','M10 21C-5 16 3 0 14 2S25 19 14 18S8 7 14 9V13C12 12 12 15 15 14C21 12 16 3 10 7S7 16 12 17Z']
 const row=document.createElement('div');row.id='levers37';sky.append(row)
 actions.forEach((a,j)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="'+paths[room*2+j]+'"/></svg>'+a
 row.append(b)
 b.onclick=()=>{
 row.remove();tone(j?720:490)
 const s=j?1:-1,paint=j?'#ff65c8':'#44faff'
 if(room===0){
 $('#printRoll rect').setAttribute('fill',paint)
 if(!reduceMotion)dev.querySelector(j?'#stamp37':'#wheel37').animate(j?[{translate:'0 0'},{translate:'-44px 45px',offset:.6},{translate:'0 0'}]:[{rotate:'0deg'},{rotate:'360deg'}],{duration:540})
 }else if(room===1){
 $('#pile36').style.filter=j?'sepia(1) saturate(5) brightness(.8)':'none'
 let stream=document.createElement('div');stream.className='pour37';stream.style.background=j?'#cb5a12':'#ffed35';stream.style.left=j?'58%':'42%';sky.append(stream);setTimeout(()=>stream.remove(),690)
 }else if(room===2){
 $('#latex36').style.filter=j?'hue-rotate(202deg)':'none'
 if(!reduceMotion&&j)$('#latex36').animate([{translate:'0 0'},{translate:'18px -12px'},{translate:'-11px 0'},{translate:'0 0'}],{duration:490})
 }else{
 for(let k=0;k<5;k++)setTimeout(()=>{if(sky.isConnected)flare(j?50+29*Math.sin(k*2.4):14+18*k)},reduceMotion?0:k*(j?105:32))
 }
 if(start){
 if(room===2&&!reduceMotion)$('#plunger36').animate([{translate:'0 0'},{translate:'0 54px'},{translate:'0 0'}],{duration:540})
 if(room===1)$('#valve36').style.transform='rotate('+s*90+'deg)'
 burst31(50+18*s,42,paint)
 question()
 }else{
 fix36(idx%5);idx++
 panel.innerHTML='<h2>'+a+' ✓</h2>'
 setTimeout(()=>{if(sky.isConnected){if(idx%5)question();else field()}},reduceMotion?0:room===3?970:715)
 }
 }
 })
}
function spotlight37(robot,repair){
 if(reduceMotion)return
 document.querySelector('#spot37')?.remove()
 const bg=document.createElement('div');bg.id='spot37';if(!repair)bg.className='miss37';bg.setAttribute('aria-hidden','true')
 const copy=robot.cloneNode(true);copy.removeAttribute('id');copy.classList.toggle('broken',repair)
 bg.append(copy);document.body.append(bg)
 setTimeout(()=>copy.classList.toggle('broken',!repair),repair?100:215)
 setTimeout(()=>bg.remove(),repair?830:1010)
}
function boom37(big){
 if(!sound||!ctx)return
 const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.setValueAtTime(big?162:211,t);o.frequency.exponentialRampToValueAtTime(41,t+.29)
 g.gain.setValueAtTime(big?.27:.14,t);g.gain.exponentialRampToValueAtTime(.001,t+.56)
 o.connect(g);g.connect(ctx.destination);o.start();o.stop(t+.58)
 const b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.32),ctx.sampleRate),a=b.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.65*(1-i/a.length)
 const noise=ctx.createBufferSource();noise.buffer=b;noise.connect(g);noise.start()
}
