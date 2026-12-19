'use strict'
const $=s=>document.querySelector(s),main=$('main'),modal=$('#modal'),pad=$('#pad'),params=new URLSearchParams(location.search)
const titles=['The shifting gate','Lotus crossing','The scarab vault','The last portal'],loot=['Sun disk','Lotus key','Scarab seal','Portal lens'],gear=['Solar halo','Lotus glow','Scarab wings','Portal orbit'],colors=['#ffde59','#50fff0','#f656ff','#abff59']
const voice=new Audio(),theme=new Audio('quest29.m4a'),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let grade=+params.get('grade'),set=+params.get('set')-1,id=0,name29='',sound=true,idx=0,list,history29=[],found=[],worn=new Set(),keys=[],code=[],room=0,ctx,again=0
function talk(str){voice.pause();if(sound&&audio29[str]){voice.src='data:audio/mpeg;base64,'+audio29[str];voice.play().catch(()=>{})}}
function tone(hz){if(!sound)return;try{ctx??=new AudioContext();let a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=hz;a.connect(g);g.connect(ctx.destination);g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.28);a.start();a.stop(ctx.currentTime+.29)}catch{}}
$('#audio').onclick=()=>{sound=!sound;voice.pause();theme.muted=!sound;$('#audio').textContent=sound?'Sound on':'Sound off'}
const face=i=>'<span class="face" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></span>'
const crew='<div class="crew">'+[0,1,2].map(i=>'<img src="crew'+i+'.webp" alt="">').join('')+'</div>'
function popup(html,btn='Close',done=()=>{}){modal.innerHTML=html+'<p><button class="go" id="ok">'+btn+'</button></p>';modal.showModal();modal.oncancel=e=>{e.preventDefault();$('#ok').click()};$('#ok').onclick=()=>{modal.close();done()}}
$('#bag').onclick=()=>popup('<small>Backpack</small><h2>'+keys.length+'/4 relics</h2>'+keys.map(i=>'<p>'+loot[i]+'</p>').join('')+'<h3>Portal code · '+[0,1,2].map(i=>keys.includes(i)?code[i]:'?').join(' ')+'</h3>')
function dress(){let el=$('#me .face');if(!el)return;el.style.boxShadow=[...worn].sort().map((i,j)=>'0 0 8px '+(j*4+4)+'px '+colors[i]).join(',');el.style.outline=worn.has(3)?'2px dashed lime':'';el.style.outlineOffset='15px';el.style.borderRadius=worn.has(2)?'16% 50%':'50%';el.style.borderColor=worn.has(1)?colors[1]:worn.has(0)?colors[0]:'cyan'}
$('#wear').onclick=()=>{popup('<small>Suit upgrades</small><h2>✦ '+found.length+'/4</h2>'+gear.map((x,i)=>'<p><button data-w="'+i+'" aria-pressed="'+worn.has(i)+'" '+(found.includes(i)?'':'disabled')+'>'+x+(found.includes(i)?'':' · locked')+'</button></p>').join(''));modal.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{let i=+b.dataset.w;worn.has(i)?worn.delete(i):worn.add(i);dress();b.setAttribute('aria-pressed',worn.has(i))})}
function select(){
 main.innerHTML=crew+'<section class="glass form"><small>Egypt · Geometry</small><h1>The Pharaoh’s Glitch</h1><div class="row"><input id="nick" placeholder="Crew name" maxlength="16" aria-label="Crew name"><select id="grade" aria-label="Choose grade"><option value="">Grade</option>'+[2,3,4,5].map(g=>'<option value="'+g+'" '+(grade===g?'selected':'')+'>Grade '+g+'</option>').join('')+'</select></div><div class="row">'+['Iguana','Gator','Fox','Egret','Tree frog','Manatee'].map((a,i)=>'<button data-id="'+i+'" aria-label="'+a+'" aria-pressed="'+(i===0)+'">'+face(i)+'</button>').join('')+'</div><div class="row"><button id="intro" class="go" disabled>Play intro ▶</button><button id="skip" disabled>Start mission →</button></div></section>'
 let nick=$('#nick'),g=$('#grade');nick.oninput=g.onchange=()=>{$('#intro').disabled=$('#skip').disabled=!(nick.value.trim()&&g.value)}
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{$('[data-id="'+id+'"]').setAttribute('aria-pressed',false);id=+b.dataset.id;b.setAttribute('aria-pressed',true)})
 $('#intro').onclick=$('#skip').onclick=e=>{grade=+g.value;name29=esc(nick.value.trim());let key='toe.egypt.'+grade
 if(![0,1,2].includes(set)){set=0;try{set=(Number(localStorage.getItem(key))||0)%3;localStorage.setItem(key,String(set+1))}catch{}}
 list=banks[''+grade+set];code=Array.from({length:3},()=>Math.floor(Math.random()*9)+1);tone(480)
 if(e.target.id==='intro')movie();else welcome()}
}
function movie(){
 main.innerHTML='<div id="movie"><h1></h1><div></div><h2></h2><button>Skip intro</button></div>'
 const m=$('#movie');let last=-1,alive=true
 function stop(){if(!alive)return;alive=false;theme.pause();theme.onended=null;welcome()}
 m.querySelector('button').onclick=stop;theme.onended=stop;theme.play().catch(stop)
 function tick(){if(!alive)return;let k=Math.min(4,Math.floor(theme.currentTime/3));if(k!==last){last=k;m.style.setProperty('--bg','url('+(k===4?'egypt':'tomb'+k)+'.webp)');m.querySelector('h2').textContent=['BIG IDEAS, BAD DECISIONS.','THREE WEIRD BRAINS ON SECRET MISSIONS.','CRACK THE CODE, STEAL THE SHOW.','READY, SET, LET’S GO!',name29.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')+' · YOU’RE IN!'][k];m.querySelector('h1').textContent=['','','THE GLITCH!','','THINK OR ELSE!'][k];m.querySelector('div').innerHTML=(k===0?[4]:k===2?[3,5]:[0,1,2]).map((i,j,arr)=>'<img alt="" style="left:'+((j+.5)*100/arr.length-15)+'%;width:30%;animation-delay:-'+j*.45+'s" src="crew'+i+'.webp">').join('')}requestAnimationFrame(tick)}tick()
}
function welcome(){main.innerHTML='';talk(story[0]);popup('<div class="big">✦</div><h2>The pyramid flipped inside out!</h2><p>Find a star in each room to unlock suit upgrades.</p>','Enter the gate →',()=>scene())}
function scene(){
 room=Math.floor(idx/5);main.style.setProperty('--bg','url(tomb'+room+'.webp)')
 main.innerHTML='<div class="title">'+titles[room]+' · G'+grade+' · '+'ABC'[set]+' <span id="stars">✦ '+found.length+'/4</span><div class="meter"></div></div><div id="sky"><div id="me">'+face(id)+'<b>'+name29+'</b></div><button aria-label="Secret star" class="star" style="left:'+ [66,28,80,49][room]+'%;top:'+ [16,43,50,11][room]+'%">✦</button></div><section class="glass" id="challenge"></section>'
 dress();$('#sky').onclick=e=>{if(e.target.closest('button'))return;let r=$('#sky').getBoundingClientRect();$('#me').style.left=Math.min(88,Math.max(12,(e.clientX-r.left)*100/r.width))+'%';$('#me').style.top=Math.min(77,Math.max(24,(e.clientY-r.top)*100/r.height))+'%'}
 $('.star').onclick=e=>{e.target.remove();found.push(room);worn.add(room);dress();tone(1050);$('#stars').textContent='✦ '+found.length+'/4';popup('<div class="big">✦</div><h2>'+gear[room]+' equipped!</h2><p>Change your look in Collection.</p>')}
 if(!room)return question()
 talk(story[room]);$('#challenge').innerHTML='<p>'+story[room]+'</p><button class="go">Explore →</button>';$('#challenge button').onclick=question
}
function picture(d){if(!d)return '';let [n,h]=d;if(h)return '<div><span class="tiles" style="grid-template-columns:repeat('+n+',1fr)">'+'<i></i>'.repeat(n*h)+'</span></div>'
 return '<svg width="96" height="96" viewBox="-52 -52 104 104" aria-label="Lock shape"><polygon fill="#2a5a72" stroke="#8effef" stroke-width="3" points="'+Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n;return [48*Math.sin(a),-48*Math.cos(a)]}).join(' ')+'"/></svg>'}
function question(){
 let [p,opts,c,h,d]=list[idx],panel=$('#challenge'),record={tries:[],hints:0};history29.push(record);$('#cheer')?.remove()
 $('.meter').innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<idx%5?'lit':'')+'"></i>').join('')
 panel.innerHTML='<small>Lock '+(idx%5+1)+' / 5</small><h2>'+p+'</h2>'+picture(d)+'<div class="row options">'+opts.map((v,i)=>'<button data-opt="'+i+'">'+v+'</button>').join('')+'</div><div id="feedback" role="status"></div><div class="row tips"><button id="hint">Hint 1/3</button><button id="write">✎ Scratchpad</button><button id="hear">▶ Listen</button></div><div id="helper" hidden></div>'
 panel.scrollTop=0;talk(p);$('#hear').onclick=()=>talk(p);$('#write').onclick=()=>scratch(p)
 $('#hint').onclick=()=>{let i=record.hints%3;record.hints++;$('#helper').hidden=false;$('#helper').textContent=h[i];$('#hint').textContent='Hint '+((i+1)%3+1)+'/3';talk(h[i]);panel.scrollTop=panel.scrollHeight}
 panel.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
 record.tries.push(b.textContent);if(+b.dataset.opt!==c){tone(145);talk(story[7]);$('#feedback').textContent='The lock slipped! Try again.';b.animate?.([{transform:'translateX(-5px)'},{transform:'translateX(5px)'}],{duration:75,iterations:3});return}
 pad.close();$('.meter').children[idx%5].className='lit';panel.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true);b.style.background='#006957';$('#helper').hidden=true;$('.tips').hidden=true;$('#sky').insertAdjacentHTML('beforeend','<img id="cheer" alt="" src="crew'+idx%3+'.webp">')
 talk(story[5+idx%2]);tone(890);$('#feedback').innerHTML='<button id="next" class="go">'+(idx%5===4?'Open the seal':'Next lock')+' →</button>';$('#next').onclick=()=>{idx++;if(idx%5)question();else field()}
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
function field(){
 $('#cheer')?.remove();let box=$('#challenge'),seq=[[1,2,0],[2,0,1],[1,0,2],[2,1,0]][room],symbols=['◆','☀','☾'],turn=0
 let tiles=[0,1,2].map(i=>(i+set+room)%3)
 box.innerHTML='<small>Field task · '+titles[room]+'</small><h2>'+['Copy the glyphs from left to right.','Cross from the fewest dots to the most.','Turn the scarab to face up.','Mirror the glyphs. Start on the right.'][room]+'</h2><p class="seal"></p><div class="row"></div><p id="note"></p>'
 let row=box.querySelector('.row'),seal=$('.seal')
 if(room===2){let angle=(set+1)*90;seal.innerHTML='<span style="display:inline-block;transition:.3s">⬆</span>';seal.firstChild.style.transform='rotate('+angle+'deg)';row.innerHTML='<button>↶ 90°</button><button>90° ↷</button>';[...row.children].forEach((b,i)=>b.onclick=()=>{angle+=i?90:-90;seal.firstChild.style.transform='rotate('+angle+'deg)';tone(620);if(!(angle%360)){row.innerHTML='';setTimeout(reward,350)}});return}
 if(room===1){symbols=['●','●●','●●●'];seq=[0,1,2];if(!set)tiles=[2,0,1]}
 else{seq=seq.map(i=>(i+set)%3);seal.textContent=seq.map(i=>symbols[i]).join('   ');if(room===3)seq.reverse()}
 row.innerHTML=tiles.map(i=>'<button style="font-size:24px">'+symbols[i]+'</button>').join('')
 ;[...row.children].forEach((b,i)=>b.onclick=()=>{if(tiles[i]!==seq[turn]){tone(180);$('#note').textContent='Try a different stone.';return}$('#note').textContent='';b.disabled=true;tone(500+turn*180);if(++turn===3)reward()})
}
function reward(){
 keys.push(room);$('#bag').textContent='Backpack '+keys.length;let box=$('#challenge')
 box.innerHTML='<small>Relic recovered</small><h2>'+loot[room]+'</h2><p>'+(room<3?'Code digit saved in Backpack.':'The portal is ready.')+'</p><h3>Unlocked · '+['Scarab rush','Lotus leap','Crystal chase','Portal sprint'][room]+'</h3><div class="row"><button id="play" class="go">Play 25s ▶</button><button id="advance">'+(room===3?'Portal keypad':'Next room')+' →</button></div>'
 $('#advance').onclick=room===3?keypad:scene;$('#play').onclick=runGame
}
function runGame(){
 voice.pause();let el=document.createElement('section');el.id='run';el.innerHTML='<canvas></canvas><b id="hud"></b><button class="leave">Exit</button><div class="row"><button>◀</button><button>▶</button></div>';document.body.append(el)
 let canvas=el.firstChild,c=canvas.getContext('2d'),bg=new Image(),hero=new Image();bg.src='tomb'+room+'.webp';hero.src='crew'+room%3+'.webp'
 let lane=0,pos=0,score=0,time=0,frame,last=performance.now(),next=0,items=[],blink=0,live=true
 function move(i){lane=Math.min(1,Math.max(-1,lane+i))}
 const key=e=>{if(e.key==='Escape')exit();if(['ArrowRight','d'].includes(e.key))move(1);if(['ArrowLeft','a'].includes(e.key))move(-1)}
 window.addEventListener('keydown',key);el.querySelector('.leave').onclick=()=>exit();el.querySelector('.row').firstChild.onclick=()=>move(-1);el.querySelector('.row').lastChild.onclick=()=>move(1);canvas.onpointerdown=e=>move(e.clientX<innerWidth/2?-1:1)
 function exit(){if(!live)return;live=false;cancelAnimationFrame(frame);window.removeEventListener('keydown',key);el.remove();$('#play').textContent='Replay · '+score+' pts'}
 function tick(now){
 if(!live)return;const dt=Math.min(.08,(now-last)/1000);last=now;time+=dt;blink-=dt
 if(time>=25){exit();tone(1200);return}
 if(canvas.width!==innerWidth||canvas.height!==innerHeight){canvas.width=innerWidth;canvas.height=innerHeight}
 let w=canvas.width,h=canvas.height,mid=w/2,unit=Math.min(w*.30,h*.45)
 if(bg.naturalWidth)c.drawImage(bg,0,0,w,h)
 c.fillStyle='#0c062847';c.fillRect(0,0,w,h)
 const xy=(x,z)=>[mid+x*unit*(.085+.915*z),h*(.27+z*z*.52)]
 for(let j=-1;j<=1;j++){c.beginPath();for(let [x,z] of [[j-.48,0],[j+.48,0],[j+.48,1.24],[j-.48,1.24]])c.lineTo(...xy(x,z));c.closePath();c.fillStyle=j===lane?'#21567abf':'#1c1135cf';c.fill();c.strokeStyle=colors[room];c.lineWidth=2;c.stroke()}
 if(time>next){let good=Math.floor(Math.random()*3)-1
 for(let l=-1;l<=1;l++){if(l===good||room===3||Math.random()<.54)items.push({l,z:0,good:l===good})}
 next=time+1.15-room*.08}
 pos+=(lane-pos)*Math.min(1,dt*13)
 c.textAlign='center';c.textBaseline='middle'
 for(let o of items){o.z+=dt*(.52+room*.065+time*.003);let [x,y]=xy(o.l,o.z),r=(.1+o.z)*Math.min(42,w*.075)
 c.fillStyle=o.good?'#ffe344':'#f63573';c.strokeStyle='#23092d';c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.stroke();c.fillStyle='#21092d';c.font='900 '+r*1.5+'px system-ui';c.fillText(o.good?['✦','❀','◆','☀'][room]:'×',x,y)
 if(o.z>.94&&!o.hit){o.hit=true;if(Math.abs(pos-o.l)<.49){if(o.good){score+=100;tone(950)}else{score=Math.max(0,score-25);tone(180);blink=.52}}}}
 items=items.filter(o=>o.z<1.14);let [x,y]=xy(pos,1),size=Math.min(unit*.9,h*.22)
 if(hero.naturalWidth&&(blink<0||blink%.24<.13))c.drawImage(hero,x-size/2,y-size*.76+Math.sin(time*9)*5,size,size)
 $('#hud').textContent=time<2.4?'← → Grab gold · Dodge red':Math.ceil(25-time)+'s · '+score+' pts'
 frame=requestAnimationFrame(tick)
 }frame=requestAnimationFrame(tick)
}
function keypad(){let s='';talk(story[8]);$('#challenge').innerHTML='<h2>Check your backpack for the code.</h2><p id="pin">_ _ _</p><div class="keys">'+[1,2,3,4,5,6,7,8,9].map(n=>'<button>'+n+'</button>').join('')+'</div><button id="del">⌫ Delete</button>'
 function update(){$('#pin').textContent=s.padEnd(3,'_').split('').join(' ')}
 $('#del').onclick=()=>{s=s.slice(0,-1);update()};document.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>{s+=b.textContent;update();tone(600);if(s===code.join('')){finish();return}if(s.length===3){tone(150);s='';$('#pin').textContent='Try again'}})}
function rows(missed){return '<table><tr><th>Lock</th><th>Question</th><th>Answer</th>'+(missed?'<th>Attempts</th><th>Hints</th>':'')+'</tr>'+list.map(([p,o,c,h,d],i)=>missed&&history29[i].tries.length<2?'':'<tr><td>'+(i+1)+'</td><td>'+p+picture(d)+'</td><td>'+o[c]+'</td>'+(missed?'<td>'+history29[i].tries.join(' → ')+'</td><td>'+history29[i].hints+'</td>':'')+'</tr>').join('')+'</table>'}
function report(guide){let count=history29.filter(x=>x.tries.length>1).length
 main.innerHTML='<section class="glass" id="record"><h2>Egypt · Grade '+grade+' · Set '+'ABC'[set]+'</h2>'+(guide?'<h3>Teacher answer key</h3>':'<p>'+name29+' · First try correct '+(20-count)+'/20</p><h3>Missed questions ('+count+')</h3>')+((guide||count)?rows(!guide):'<p>All correct on the first try!</p>')+'<div class="row"><button onclick="print()">Print / PDF</button><button id="back">Back</button></div></section>';$('#back').onclick=guide?()=>location.href='./#teachers':()=>finish(false)}
function finish(speak=true){if(speak){talk(story[4]);tone(1090)}main.style.setProperty('--bg','url(egypt.webp)');main.innerHTML=crew+'<section class="glass"><div id="cert"><h3>THINK OR ELSE! · EGYPT</h3><h2>Keeper of the Portal</h2>'+face(id)+'<h2>'+name29+'</h2><p>The Pharaoh’s Glitch · Grade '+grade+' Geometry</p>20 locks solved · 4 relics · '+found.length+' stars</div><p class="row"><button class="go" onclick="print()">Print / PDF</button><button id="review">Teacher record</button><a href="./#missions">Missions →</a></p></section>';$('#review').onclick=()=>report(false)}
if(params.get('guide')==='yes'&&banks[''+grade+set]){list=banks[''+grade+set];report(true)}else select()
