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
audio29[lines[1]]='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'
audio29[lines[2]]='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'
audio29[lines[3]]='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'
audio29[lines[4]]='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'
let main=root,phase='home',pilot='Rookie',avatar=0,skin=new Set(),finds=found,items=[],digits=code,activeMenu='',resumeIntro=false,muted=false,narration=true,musicOn=true,reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches
const names=['Cat','Raccoon','Squirrel'],portraits=names.map((_,i)=>'crew'+i+'.webp'),data=loot.map(item=>({item})),lootNotes=titles,achievementNames=gear
const currentMovie=()=>$('#movie')?theme:null
function lootIcon(i){return '<span class="loot-icon" style="color:'+colors[i]+'">'+['★','✹','♥','✴'][i]+'</span>'}
function restartGame(){location.replace('carnival.html?v=38')}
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
 main.innerHTML='<div class="title">'+titles[room]+' · G'+grade+' · '+'ABC'[set]+' <span id="stars">✦ '+found.length+'/4</span><div class="steps30"></div></div><div id="sky"><div id="explorer" data-skin=""><div class="suit"><span>'+badges[id]+'</span><i></i></div><b>'+name29+'</b></div><button aria-label="Secret star" class="star" style="left:'+ [68,28,83,75][room]+'%;top:'+ [24,30,25,23][room]+'%">✦</button></div><section class="glass" id="challenge"></section>'
 midway();dress();$('#sky').onclick=e=>{if(e.target.closest('button'))return;let r=$('#sky').getBoundingClientRect();$('#explorer').style.left=Math.min(88,Math.max(12,(e.clientX-r.left)*100/r.width))+'%';$('#explorer').style.top=Math.min(87,Math.max(65,(e.clientY-r.top)*100/r.height))+'%'}
 $('.star').onclick=e=>{e.target.remove();found.push(room);skin.add(room+1);refreshNav();dress();tone(1050);$('#stars').textContent='✦ '+found.length+'/4';burst31([68,28,83,75][room],[24,30,25,23][room],'#fff276')}
 const sky=$('#sky'),panel=$('#challenge'),hero=$('#explorer')
 const prompts=[
 'The park is running backwards! Where can we find a pass?',
 'Popcorn everywhere! Where should we stop the jam?',
 'The prize balloons broke loose! Where should we catch them?',
 'The fireworks are stuck! Which launch panel should we power?']
 const routes=[
 [['Ticket window',7,71,'The printer jammed. Get the ticket window working again.','Restart printer'],['Big top',91,69,'The circus entrance is locked. Restore the lights to open it.','Power the entrance']],
 [['Kettle',16,46,'The kettle is boiling over. Turn down the heat.','Cool the kettle'],['Snack counter',89,59,'The boxes are backing up. Clear the snack counter.','Clear the jam']],
 [['Gold hoop',26,52,'Guide the balloons through the gold hoop.','Light the hoop'],['Blue hoop',75,52,'Guide the balloons through the blue hoop.','Light the hoop']],
 [['Left panel',15,65,'Power the left rack for a fan of fireworks.','Charge left rack'],['Right panel',87,65,'Power the right rack for a spiral of fireworks.','Charge right rack']]]
 hero.style.left='50%';hero.style.top='82%'
 panel.innerHTML='<small>'+names[room%3]+' · Field mission</small><h2>'+prompts[room]+'</h2><p>Choose a glowing object.</p><button id="repeat30">▶ Hear again</button>'
 talk(lines[1+room]);$('#repeat30').onclick=()=>talk(lines[1+room])
 routes[room].forEach(([label,x,y,story,action],i)=>{
 const button=document.createElement('button')
 button.className='choicePoint target30';button.textContent=label
 button.style.cssText='--x:'+x+'%;top:'+y+'%;--anchor:'+x+'%'
 sky.append(button)
 button.onclick=()=>{
 sky.querySelectorAll('.choicePoint').forEach(n=>n.remove())
 sky.dataset.route=i
 hero.style.left=(room===2?x:i?77:23)+'%';hero.style.top="76%"
 tone(770);burst31(x,y,'#eaff60',12)
 panel.innerHTML='<small>Route selected · '+label+'</small><h2>'+story+'</h2><button class="primary" id="investigate">'+action+' →</button>'
 silence();$('#investigate').onclick=question
 }
 })
}
const fair=true
const parks=['carnival.webp','fair1.webp','fair2.webp','fair3.webp']
function midway(){
 const sky=$('#sky')
 sky.insertAdjacentHTML('beforeend',`<div id="fixes" aria-hidden="true"></div>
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
}
function break31(){
 const sky=$('#sky'),robot=$('#jolt')
 clearTimeout(robot.hide36);clearTimeout(robot.pop36)
 spotlight37(robot,false);robot.classList.add('arrived')
 if(reduceMotion)robot.classList.add('broken')
 else robot.pop36=setTimeout(()=>robot.classList.add('broken'),235)
 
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
 spotlight37(robot,true);robot.classList.remove('broken');tone(515);burst31(79,47,'#53ffdd')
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
 const sky=$('#sky'),right=Number(sky.dataset.route),n=idx%5+1
 const panel=$('#feedback')
 panel.innerHTML='<button id="next" class="go">'+(n===5?['Stamp tickets','Catch kernels','Pop balloons','Light fuses'][room]:'Next lock')+' →</button>'
 $('#next').onclick=()=>{idx++;if(idx%5)question();else field()}
 const layer=$('#fixes')
 function lit(x,y,color,size=1.15){
 const light=document.createElement('i')
 light.style.cssText='position:absolute;left:'+x+'%;top:'+y+'%;width:'+size+'%;aspect-ratio:1;translate:-50% -50%;border-radius:100%;background:white;color:'+color+';box-shadow:0 0 4px 2px currentColor,0 0 13px 5px currentColor'
 layer.append(light)
 if(!reduceMotion)light.animate([{scale:2.5},{scale:1}],{duration:470})
 }
 if(room===0){
 const bulbs=right?[[82,49],[85,47],[89,46],[93,45],[97,44]]:[[2,61],[4.5,62],[7,63],[9.5,64],[12,65]]
 lit(...bulbs[n-1],'#ffde24')
 if(n===5)burst31(right?89:7,right?53:61,'#ffbe19',36)
 }else if(room===1){
 const x=right?91:16
 lit(right?83+n*2.3:5+n*2.5,right?61:44,'#53ffda',.85)
 if(!reduceMotion)for(let j=0;j<7;j++){
 let puff=document.createElement('i')
 puff.style.cssText='position:absolute;left:'+(x+j-3)+'%;top:'+(right?55:34)+'%;width:6%;aspect-ratio:1;background:radial-gradient(closest-side,#fff9cbcc,transparent);border-radius:50%'
 layer.append(puff);puff.animate([{opacity:0},{opacity:1,offset:.28},{transform:'translate('+(j-3)*46+'%,-240%) scale(2)',opacity:0}],{duration:960,delay:45*j,fill:'both'}).onfinish=()=>puff.remove()
 }
 }else if(room===2){
 let x=right?75:26,a=n*Math.PI*.4
 lit(x+3.25*Math.sin(a),52+6.4*Math.cos(a),right?'#57faff':'#ffe020')
 if(!reduceMotion){
 let balloon=document.createElement('i');balloon.className='catch38';balloon.style.left=x+'%';balloon.style.backgroundColor=colors[n%4];layer.append(balloon)
 balloon.animate([{transform:'translate('+(right?-430:430)+'%,270%) scale(.4)'},{transform:'translate(0,0) scale(1)',offset:.72},{transform:'scale(.1)',opacity:0}],{duration:780}).onfinish=()=>balloon.remove()
 }
 }else{
 const x=right?91:11
 lit(x+(n-3)*1.65,61,colors[n%4])
 if(!reduceMotion){
 const trail=document.createElement('i')
 trail.style.cssText='position:absolute;top:37%;left:'+x+'%;height:11%;width:4px;background:linear-gradient(white,#ffcb42,transparent);box-shadow:0 0 10px orange'
 layer.append(trail);let end=right?65+16*Math.cos(2.4*n):14+n*9
 trail.animate([{transform:'translate(0,0)'},{left:end+'%',top:'13%'}],{duration:430,easing:'ease-out'}).onfinish=()=>{trail.remove();if(sky.isConnected){burst31(end,15,colors[n%4],38);boom37(false)}}
 }
 }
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
 $('#fixes').replaceChildren()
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
 $('#sky').insertAdjacentHTML('beforeend','<div id="task33"></div>')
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
