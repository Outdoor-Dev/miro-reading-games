let narration=true,lastLine='',speaker=0,route=0,round=0,poseTimer,walkTimer,taskCount=0;
const canSpeak=typeof Audio!=='undefined';
let voiceId=0,playingClip=null;
function engineVolume(v){const movie=$('#launchVideo');if(movie)movie.volume=v}
function silence(){
 if(playingClip){engineVolume(1);const status=$('#repeat');if(status)status.textContent='▶ Hear again'}
 voiceId++;if(playingClip){playingClip.pause();playingClip.onended=playingClip.onerror=playingClip.onplaying=null;playingClip=null}
}
function readMath(s){
 const denom=['','whole','half','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
 return s.replace(/(\d+) (\d+)\/(\d+)/g,'$1 and $2/$3').replace(/(\d+)\/(\d+)/g,(_,n,d)=>n+' '+(denom[d]?(+n===1?denom[d]:+d===2?'halves':denom[d]+'s'):'over '+d)).replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/\+/g,' plus ').replace(/=/g,' equals ').replace(/°/g,' degrees ');
}
function voiceSettings(){
 return '<div class="castBox"><b>Story voice</b><p>English · Neural narration</p><button id="sampleVoice">▶ Preview voice</button></div>'
}
function bindVoiceSettings(){
 $('#sampleVoice').onclick=()=>{if(muted)setMute(false);say(briefings[0],0,true,true)}
}
const briefings=[
 "An alien just crashed near Area 51! We've lost the signal from his ship. Try the solar panel or the spare cell to power our scanner. Let's find his beacon and get him home! And don't forget! Look for a four-pointed star in each scene. Tap it to get a secret sticker and customize your suit!",
 'The gate’s locked. Think we can open it with the dish or the radar?',
 'Our friend is trapped! Let’s try the flasks or the valve.',
 'Time to head home! Want to use the star map or the radar?'
];
function spokenLine(s){
 let t=s.replace(/\s*\([^)]*\)/g,'').replace(/\b(EQUAL|ONE|THIRD|FOURTH|HALF|YES)\b/g,a=>a.toLowerCase()).replace(/([0-9])\s*-\s*(?=\d)/g,'$1 minus ').replace(/\s*=\s*\?$/,'?').replace(/\s+/g,' ').trim();
 if(/=\s*\?$/.test(s))t='What is '+t;
 const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
 return readMath(t).replace(/\b(1[0-2]|[0-9])\b/g,n=>words[+n]).replace(/\bCircuit A\b/g,'Circuit Ay').replace(/\bUFO\b/g,'U F O').replace(/\s+([?.!,])/g,'$1').replace(/%/g,' percent').replace(/\s+/g,' ').replace(/\b1 whole\b/g,'one whole').replace(/\b1 half\b/g,'one half');
}
function say(line,w=1,force=false,preview=false){
 if(!preview){lastLine=line;speaker=w}
 silence();
 if(!canSpeak||muted||(!narration&&!force)||(activeMenu&&!preview))return;
 const clip=radio[line],id=voiceId,status=$(preview?'#sampleVoice':'#repeat');
 if(!clip){if(status)status.textContent='Text only';return}
 if(!preview)engineVolume(.23);
 const player=playingClip=new Audio('data:audio/mpeg;base64,'+clip);
 const label=t=>{if(id===voiceId&&status)status.textContent=t};
 const done=()=>{if(id!==voiceId)return;engineVolume(1);playingClip=null;label(preview?'▶ Preview voice':'▶ Hear again')};
 player.onplaying=()=>label('♫ Speaking');player.onended=done;
 player.onerror=()=>{if(id===voiceId){engineVolume(1);playingClip=null;}label('Retry voice')};
 player.play().catch(()=>{if(id===voiceId)player.onerror?.()});
}
function voiceLabel(){return canSpeak?'Voice '+(narration?'on':'off'):'Text only'}
function coach(w,line,mood=''){
 
 const panel=$('#dialog'); if(!panel)return;
 const src=mood==='panic'?'crew'+(w===2?5:4)+'.webp':mood==='discover'?'crew'+w+'.webp':mood?faces[w+(mood==='win'?0:3)]:portraits[w];
 panel.innerHTML='<img src="'+src+'" alt="'+names[w]+'"><div><b>'+names[w]+'</b><br>'+mathText(line)+'</div>';
 const stage=$('#reaction');clearTimeout(poseTimer);
 if(stage){
  stage.className='reaction';stage.innerHTML='';
  if(mood&&mood!=='think'){stage.innerHTML='<img src="'+src+'" alt=""><strong>'+({win:'YES!',think:'Hmm…',panic:'Whoa!',discover:'Found it!'})[mood]+'</strong>';void stage.offsetWidth;stage.className='reaction show '+mood;poseTimer=setTimeout(()=>stage.className='reaction',2100)}
  if(mood==='win'||mood==='think')panel.className='dialog '+mood;else panel.className='dialog'
 }
 say(line,w)
}
function goTo(x,y){
 const p=$('#explorer');if(!p)return;
 const X=Math.min(90,Math.max(10,x)),Y=Math.min(88,Math.max(48,y));
 p.style.setProperty('--face',parseFloat(p.style.left)>X?'-1':'1');p.style.left=X+'%';p.style.top=Y+'%';p.classList.add('walking');clearTimeout(walkTimer);walkTimer=setTimeout(()=>p.classList.remove('walking'),650)
}
const routes=[
 [['Solar panel',25,59,'Good call! Sunlight can power our scanner.'],['Spare cell',74,76,'Nice find! That cell still has power.']],
 [['Dish',22,32,'We’ll bounce a signal off the dish.'],['Radar',89,55,'Let’s see what the radar picks up.']],
 [['Flasks',10,61,'Let’s use the cooling fluid.'],['Valve',50,48,'Let’s use the air pump.']],
 [['Star map',25,30,'We can take the moon route.'],['Radar',71,55,'We can fly past the canyon.']]
];
const story=['Find the missing beacon.','The gate is sealed.','Our friend needs help!','We need a route home.'];
const nouns=[['Solar charge','Battery power'],['Dish signal','Radar signal'],['Coolant','Air pressure'],['Moon route fuel','Canyon route fuel']];
function explore(){
 const d=data[scene],map=$('#map'),panel=$('#panel'),hot=$('#hot');hot.hidden=true;
 map.insertAdjacentHTML('beforeend','<div id="explorer" data-skin="'+skinTokens()+'" style="left:32%;top:81%"><div class="suit"><span>'+badges[avatar]+'</span><i></i></div><b>'+esc(pilot)+'</b></div><div id="reaction" class="reaction" aria-hidden="true"></div>');
 $('#dialog').setAttribute('aria-live','polite');
 $('#dialog').insertAdjacentHTML('afterend','<div class="voicebar"><button id="repeat" '+(!canSpeak?'disabled':'')+'>▶ Hear again</button><button id="voice" '+(!canSpeak?'disabled':'')+'>'+voiceLabel()+'</button></div>');
 $('#repeat').onclick=()=>{if(muted)setMute(false);say(lastLine,speaker,true)};
 $('#voice').onclick=()=>{narration=!narration;$('#voice').textContent=voiceLabel();if(narration){if(muted)setMute(false);say(lastLine,speaker)}else silence()};
 panel.innerHTML='<small>FIELD MISSION</small><h2>'+story[scene]+'</h2><p>Choose a glowing object on the map. Tap the ground to walk.</p><p>Tap the hidden <strong style="color:#fff58b;font-size:1.5em">✦</strong> to earn a sticker and upgrade your suit. Change styles in Collection.</p>';
 map.onclick=e=>{if(e.target.closest('button'))return;const r=map.getBoundingClientRect(),x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*100/r.height;goTo(x,y)};
 routes[scene].forEach(([name,x,y,line],i)=>{
 const b=document.createElement('button');b.className='choicePoint';b.style.left=x+'%';b.style.top=y+'%';b.textContent=name;map.append(b);
 b.onclick=()=>{route=i;goTo(x,y+14);map.querySelectorAll('.choicePoint').forEach(n=>n.remove());hot.hidden=false;
 panel.innerHTML='<small>ROUTE SELECTED</small><h2>'+name+'</h2><p>'+line+'</p><button class="primary" id="investigate">'+d.hot+'</button>';
 $('#investigate').onclick=()=>hot.click();coach(d.who,line+' '+d.hot+'!','discover');tone(770)};
 });
 coach(scene===2?1:d.who,briefings[scene],scene===2?'panic':'');
 hot.onclick=()=>{goTo(...d.xy);hot.hidden=true;phase='quiz';question()};
 if(scene>0||window.innerWidth<850)map.scrollIntoView({block:'nearest'})
}
const missions={
2:[
 [[2,1,'Fill the tank to 1/2.'],[4,1,'Use 1/4 of the battery.']],
 [[3,1,'Light up 1/3 of the dish.'],[2,1,'Set the radar to 1/2.']],
 [[4,3,'Pour in 3/4 of the coolant.'],[3,2,'Fill 2/3 of the air tank.']],
 [[4,2,'Fill 1/2 of the tank.'],[4,4,'Fill 4/4 of the tank.']]
],
3:[
 [[4,2,'Set the charge to 1/2 using fourths.'],[6,2,'Set the power to 1/3 using sixths.']],
 [[8,6,'Match the 3/4 signal using eighths.'],[6,4,'Match 2/3 using sixths.']],
 [[8,3,'Fill 3/8 of the cooling tank.'],[4,3,'Set pressure to 3/4.']],
 [[6,3,'Set fuel to 1/2 using sixths.'],[8,4,'Fill 2/4 of this eight-part tank.']]
],
4:[
 [[8,5,'Store 3/8 plus 2/8.','The scanner uses 2/8 of a full tank. Show how much is left.',3],[6,4,'Load two packs of 2/6 each.','The scanner uses 1/6 of a full tank. Show how much is left.',3]],
 [[8,6,'Match 3/4 on this eight-part dish.','Reduce the signal by 3/8.',3],[6,2,'Match 1/3 on this six-part radar.','Boost the signal by 3/6.',5]],
 [[6,5,'Mix 2/6 and 3/6 of a tank.','Drain 2/6 to cool the lock.',3],[8,6,'Load three doses of 2/8 each.','Release 1/4 of a full tank.',4]],
 [[8,7,'Combine 4/8 and 3/8 of a tank.','Use 1/2 of a full tank on takeoff. Set the fuel left.',3],[6,5,'Load 1/2 plus 2/6 of a tank.','Use 1/3 of a full tank to cross the canyon.',3]]
],
5:[
 [[12,7,'Store 1/3 plus 1/4 of a tank.','The scanner uses 1/6 of a full tank. How much charge is left? Adjust the meter to show what remains.',5],[10,9,'Load 2/5 plus 1/2 of a battery.','Use 1/3 of the stored charge. Set the power left.',6]],
 [[12,9,'Combine 1/2 and 1/4 of a full signal.','Keep 2/3 of that combined signal.',6],[8,7,'Add 3/4 and 1/8 of full power.','Reduce it by 1/2 of full power.',3]],
 [[12,8,'Mix 1/2 and 1/6 of a tank.','Use 1/4 of the mixture. Set the amount left.',6],[10,6,'Set the pressure to 3/4 of 4/5 of maximum.','Increase it by 1/5 of maximum.',8]],
 [[12,10,'Load 1/2 plus 1/3 of a tank.','The moon route uses 2/5 of that fuel. Set what remains.',6],[8,6,'Load 1/2 plus 1/4 of a tank.','Use 1/3 of the loaded fuel. Set the remaining amount.',4]]
]};
function fieldTask(){
 phase='field';round=0;let value=0;
 const [parts,first,line,second,last]=missions[grade][scene][route],name=nouns[scene][route],panel=$('#panel'),map=$('#map');
 const gauge=document.createElement('div');gauge.className='hudTank';gauge.innerHTML='<b>'+name+'</b><div class="fuel"></div>';map.append(gauge);
 const draw=()=>{
 const prompt=round?second:line;const start=round?'Starting level · '+first+'/'+parts:'';
 panel.innerHTML='<small>'+name.toUpperCase()+' · '+(round+1)+' OF '+(second?2:1)+'</small><h2>'+mathText(prompt)+'</h2>'+(round?'<p class="initial">'+mathText(start)+'</p>':'')+'<div class="fuel" id="cells"></div><div class="adjust"><button id="minus" aria-label="Remove one part">−</button><input type="range" id="level" min="0" step="1" max="'+parts+'" value="'+value+'" aria-label="Adjust '+name+'"><button id="plus" aria-label="Add one part">+</button></div><p id="amount"></p><button id="checkLevel" class="primary">Check level</button> <button id="assist">Hint 1 of 3</button><div id="gag" hidden></div><div id="lesson" role="status" hidden></div><p id="result" role="status"></p>';
 scratchTools(panel);const update=n=>{value=Math.max(0,Math.min(parts,n));$('#level').value=value;$('#amount').innerHTML=mathText(value+'/'+parts)+' filled';const html=Array.from({length:parts},(_,i)=>'<i class="'+(i<value?'lit':'')+'"></i>').join('');$('#cells').innerHTML=gauge.querySelector('.fuel').innerHTML=html;$('#result').textContent=''};
 update(value);$('#level').oninput=e=>update(+e.target.value);$('#minus').onclick=()=>update(value-1);$('#plus').onclick=()=>update(value+1);
 const help=bindHints('#assist',lessonForMeter(parts));
 $('#checkLevel').onclick=()=>{
 const answer=round?last:first;
 if(value!==answer){errors++;$('#result').textContent='Check your meter. Try the next hint if you need it.';help();playGag();tone(150);return}
 mend();$('#gag').hidden=true;taskCount++;tone(880);if(second&&!round){round=1;draw();return}
 gauge.remove();repair();coach(data[scene].who,toolText(),'win')
 };
 coach(data[scene].who,(round?'You started with '+first+'/'+parts+'. ':'')+prompt,'');panel.scrollIntoView({block:'nearest'})
 };draw()
}
function toolText(){const e=$('#slider');return e?e.getAttribute('aria-label'):'Connect the plug to the matching shape.'}

const lessons={
 count:['Look at the whole shape.','A circle cut down the middle has two parts.','Touch each part once as you count. Include the dark parts.'],
 name:['Look at one piece. How many pieces like it fill the shape?','Two equal pieces make halves.','Count all the pieces.'],
 picture:['Check that all the pieces are the same size.','A big slice and a tiny slice are not equal shares.','Check the sizes first. Then count how many pieces glow.'],
 tank:['The bottom number tells how many spaces there are. The top tells how many to light.','For 2/4, light two of four spaces.','Tap the plus button once for each space you want to light.'],
 bar:['Count all the pieces for the bottom number.','If two of five pieces glow, the fraction is 2/5.','How many pieces glow? That number goes on top.'],
 line:['Look at the spaces between the marks.','On a path with five equal jumps, the second stop is 2/5.','Count all the jumps for the bottom number. Count the jumps to the dot for the top.'],
 same:['You can cut the pieces smaller and still have the same amount.','Cut each fifth in two. Now 1/5 is 2/10.','Multiply the top and bottom by the same number. Look for a match.'],
 compare:['The bottom numbers match. Each piece is the same size.','Four tenths is more than three tenths. It has one more piece.','Compare the top numbers. Do you need more or less?'],
 size:['The top numbers match. Look at the size of each piece.','Cut one pizza in two and another in four. A fourth is smaller than a half.','More cuts make smaller pieces. Which size do you need?'],
 whole:['One whole means every piece.','A bar with all five pieces lit shows 5/5.','Look for the same number on top and bottom.'],
 like:['If the bottom numbers match, keep them the same.','For 4/10 plus 3/10, add four and three. You get 7/10.','Check the sign. Add or subtract just the top numbers.'],
 minus:['Before you subtract, make the bottom numbers match.','Multiply both numbers in 1/2 by two. That gives 2/4. Take away 1/4 and you have 1/4 left.','Make the pieces the same size. Then subtract the top numbers.'],
 plus:['Before you add, make the bottom numbers match.','Multiply both numbers in 1/3 by two. Now 2/6 plus 1/6 makes 3/6.','What number can both bottom numbers grow to? Multiply the top by the same amount as the bottom. Then add the tops.'],
 scale:['Match the bottom number to the number of spaces.','To show 1/5 in ten spaces, double both numbers. You get 2/10.','What did you multiply the bottom by? Multiply the top by that number too.'],
 packs:['Each group has the same amount.','Two packs of 3/10 give you 3/10 plus 3/10. That makes 6/10.','Add the top number once for each group. Keep the bottom number.'],
 of:['Split the total into equal groups.','For 2/5 of 15, make five groups of three. Take two groups.','Divide the total by the bottom number. Multiply that result by the top number.'],
 times:['Multiply top times top. Then bottom times bottom.','For 2/5 times 1/3, two times one is two. Five times three is fifteen. That makes 2/15.','Can you divide both numbers by the same number to make them smaller?'],
 mixed:['Add the whole numbers first. Then add the fractions.','For 1 1/5 plus 2 1/10, change 1/5 to 2/10. The sum is 3 3/10.','Make the bottom numbers match. Add the tops. Remember the whole numbers.'],
 trade:['If you need more pieces to subtract, break up one whole.','One whole makes five fifths. So 3 1/5 can become 2 6/5.','Break one whole into thirds. Now subtract the fractions and the whole numbers.'],
 share:['Everyone gets the same amount.','Split 1/3 between two people. Each gets 1/6.','Cut each piece into equal shares. How many small pieces fill a whole now?'],
 divide:['How many small pieces fit in each whole?','Three thirds fit in one whole. Two wholes hold six thirds.','Count how many halves fit in one whole. Multiply by the number of wholes.'],
 left:['Start with what you had. Take away what you used.','Start with 9/10 and use 2/10. That leaves 7/10.','How many pieces were lit? Turn off the number you used.'],
 portion:['Look only at the pieces that are lit.','If eight pieces glow, one fourth of those is two pieces.','Split the lit pieces into equal groups. How many groups do you need?']
};
const quizSkills={
 2:'count name picture count name picture count name name picture bar picture',
 3:'bar bar line same compare size line same whole line same compare',
 4:'same compare like same left compare like same packs left size packs',
 5:'plus minus times plus mixed of minus of share plus trade divide'
};
function lessonForQuiz(){
 if(grade>=3&&q>=3){
 const row=extraMissions[grade][scene*2+q-3],h=lessons[row[3]].slice();
 h[2]=row[4];
 if(grade===3&&scene===0&&q===4)h[2]='Count all cells, then check how many are dark.';
 if(grade===3&&scene===3&&q===3)h[1]='On a path of six jumps, move from the third stop to the fourth to travel one more sixth.';
 if(grade===4&&scene===3&&q===4)h[1]='One and two thirds plus two and two thirds gives three wholes and four thirds. Trade three thirds to get four and one third.';
 if(grade===5&&scene===3&&q===4)h[1]='Start with 4/6. Use half of that amount and 2/6 remains. Add 1/6 to reach 3/6.';
 return h;
 }
 if(grade===2&&q>=3)return bonusHints();
 if(grade===2&&q===0&&scene<3)return ['Count every part, even the dark ones.','If you see two bright parts and three dark parts, count all five.','Start at one side. Touch each part once as you count.'];
 if(grade===2&&q===1&&scene<3)return ['Count all the equal pieces for the bottom number. Count the glowing ones for the top.',scene===0?'One glowing piece out of four equal pieces is 1/4.':'One glowing piece out of two equal pieces is 1/2.','Which fraction has the right number of pieces on the bottom?'];
 if(grade===2&&scene===2&&q===2)return ['All the equal pieces together make one whole.','Two pieces of size 1/2 make one whole.','Count every piece of the full battery.'];
 const n=scene*3+q,k=quizSkills[grade].split(' ')[n],h=lessons[k].slice();
 if(grade===5&&n===1)h[2]='What times four makes eight? Multiply both the top and bottom by that number. Then subtract the tops.';
 if(grade===5&&n===9)h[2]='What times four makes eight? Use it to rename the fourths as eighths. Then add the tops.';
 if(grade===4&&n===9)h[2]='Write one whole in eighths. How many eighths can you take away?';
 else if(grade===4&&n===4)h[2]='Keep the denominator. Subtract the second numerator from the first.';
 if(grade===5&&n===1)h[1]='Multiply top and bottom of 1/3 by two. Now 2/6 minus 1/6 leaves 1/6.';
 if(grade===5&&n===5)h[2]='Split ten into fifths. How many groups does the numerator ask you to take?';
 if(grade===2&&n===9)h[2]='Look for a shape shared equally between two friends.';
 if(grade===2&&n===11)h[2]='Look for a shape shared equally among four friends.';
 if(grade===2&&n===10)h[2]='Point to each glowing piece. Count just those pieces.';
 if(grade===3&&n===7)h[2]='Look for a bar with the same share shaded, even if it has more pieces.';
 return h;
}
function lessonForMeter(parts){
 const n=scene*2+route;
 if(grade===2){
 const h=lessons.tank.slice();
 h[1]=parts===4?'For 1/3, light one of three spaces.':'For 1/4, light one of four spaces.';
 h[2]='Look at the top number. Tap plus that many times, starting from zero.';
 if(n===0)h[2]='Imagine sharing the tank equally with a friend. Light only your share.';
 if(n===6)h[2]='Split the meter into two equal groups. Light one group.';
 if(n===7)h[2]='A whole has no missing pieces. Check for dark spaces.';
 return h
 }
 if(grade===3)return lessons[[4,5].includes(n)?'tank':'scale'].slice();
 const skills=grade===4?(round?'left left left like left minus minus minus':'like packs scale scale like packs like plus'):(round?'minus portion portion minus portion plus portion portion':'plus plus plus plus plus times plus plus');
 const k=skills.split(' ')[n],h=lessons[k].slice();
 if(grade===5&&!round&&n===0){
 h[2]='Make both bottom numbers twelve. What did you multiply three by? Do the same to its top number. Repeat for fourths. Then add the tops.';
 }else if(grade===5&&round&&n===0){
 h[0]='The scanner uses part of a full tank. To subtract, first make the denominators match.';
 h[2]='How many twelfths make one sixth? Turn off that many lights.';
 }else if(k==='plus'||k==='minus')h[2]='Make the bottom numbers '+parts+'. Multiply each top by the same number you used for its bottom. Then '+(k==='plus'?'add':'subtract')+' the tops.';
 if(k==='portion')h[2]='Divide the starting number of lit pieces into equal groups. '+(n===2?'The top number tells how many groups to keep.':'The top number tells how many groups to take away. What stays lit?');
 if(grade===5&&!round&&n===5)h[2]='Multiply the fractions, simplify, then rename the result in tenths to match the meter.';
 return h
}
function workedModel(h){
 if(h[1]!==lessons.minus[1])return '';
 return '<div class="model" aria-label="One half is two fourths. Take away one fourth to leave one fourth.">'+mathText('1/2')+' <span class="stack-frac"><span class="frac-top">× 2</span><span class="frac-bottom">× 2</span></span> = '+mathText('2/4')+'<div class="demoBar"><i></i><i></i><i></i><i></i></div>'+mathText('2/4 − 1/4 = 1/4')+'</div>'
}
function bindHints(id,h){
 const button=$(id),box=$('#lesson');let i=-1;
 function show(n){
 i=n;const line=h[i];
 box.hidden=false;box.innerHTML='<small>'+['1 / 3 · Remember','2 / 3 · Different example','3 / 3 · Your turn'][i]+'</small><div>'+mathText(line)+'</div>'+(i===1?workedModel(h):'');
 button.textContent=['Show an example','Help me try it','Review hints'][i];
 coach(guide,line,'think');box.scrollIntoView({block:'nearest'})
 }
 button.onclick=()=>show((i+1)%3);
 return ()=>{if(i<0)show(0)}
}

let mishapIndex=0,broken=false,cutSerial=0;
function resetCut(){cutSerial++;broken=false;const e=$('#sceneCut');if(e){e.hidden=true;e.innerHTML='';e.classList.remove('mending')}}
function mend(){
 if(!broken)return;
 broken=false;
 const el=$('#sceneCut'),id=++cutSerial;
 if(!el)return;
 el.classList.add('mending');el.setAttribute('aria-label','Fixed!');tone(880,.1,.22);tone(1100,.13,.39);
 if(window.innerWidth<801)$('#map').scrollIntoView({block:'nearest'});
 later(()=>{if(cutSerial===id)resetCut()},reduceMotion?110:950)
}
// Scene coordinates are in the original illustrated 16:9 frame.
const circuits=[
 [[112,294],[214,224],[344,230],[424,288],[567,316],[686,360]],
 [[168,334],[307,286],[438,329],[580,232],[732,320],[838,271]],
 [[73,208],[192,307],[352,369],[461,336],[575,290],[765,189]],
 [[116,228],[236,155],[390,119],[541,149],[705,110],[823,165]]
];
function restoreLink(){
 const track=$('#links'),points=circuits[scene],color=['#73ffdc','#ffec60','#96ff5f','#70faff'][scene];
 const origin=points[q],goal=points[q+1],mid=[(origin[0]+goal[0])/2,Math.min(origin[1],goal[1])-60];
 const path='M'+origin+' Q'+mid+' '+goal;
 const symbol=[
 '<path d="M4 -23L-17 4H-3L-8 23L17 -5H2Z"/>',
 '<rect x="-17" y="-17" width="34" height="34" rx="6"/><path d="M-10 0H10M0 -10V10" stroke="#151029"/>',
 '<path d="M0 -22Q-31 15 0 20Q31 15 0 -22Z"/>',
 '<path d="M0 -25L6 -7L24 0L6 6L0 25L-6 6L-24 0L-6 -7Z"/>'
 ][scene];
 track.insertAdjacentHTML('beforeend','<g class="linkStep" stroke="'+color+'" fill="none"><path d="'+path+'" class="lineUnder"/><path d="'+path+'" class="lineOver" pathLength="1"/><g transform="translate('+goal+')"><circle class="wave" r="16"/><g class="charge"><circle r="25" fill="#170d30" stroke-width="4"/><g fill="'+color+'" stroke-width="2">'+symbol+'</g></g></g></g>');
 track.setAttribute('aria-label',(q+1)+' of 5 '+['power cores charged','gate relays linked','coolant cells ready','flight coordinates set'][scene]);
 if(q===4)track.classList.add('powered');
 tone(440+q*110,.24,.32);
}
function playGag(){
 const slot=$('#sceneCut');if(!slot||broken)return;
 resetCut();broken=true;
 const variant=mishapIndex++%3,part=['arm','antenna','boot'][variant];
 const still=reduceMotion||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const dx=[0,-42,1][variant],dy=[0,-127,100][variant];
 const drops=Array.from({length:19},(_,i)=>{
  const r=62+i*59%170,a=(i/18-.6)*1.7;
  return '<circle cx="264" cy="179" r="'+(3+i%6)+'" style="--dx:'+Math.round(r*Math.cos(a))+'px;--dy:'+Math.round(r*Math.sin(a))+'px;--lag:'+((i%5)*52)+'ms"/>'
 }).join('');
 slot.hidden=false;
 slot.setAttribute('aria-label','The alien lost a '+part+'. Solve the problem to put it back.');
 slot.innerHTML=`<div class="alienTake part${variant}${still?' still':''}" aria-hidden="true">
 <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" fill="${["#98ed40","#4ceaea","#ffc453"][variant]}" stroke="#170b31" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cx="210" cy="302" rx="124" ry="15" fill="#12092599" stroke="none"/>
 <path class="tug" d="${["M650 -10L649 100 324 199 315 154Z","M540 0L650 54 218 62 234 17Z","M650 224L650 342 247 301 252 263Z"][variant]}" fill="#7afffaaa" stroke="#cfffff"/>
 <g class="recoilBody">
 <path d="M167 217L153 275Q107 282 132 300H191L204 246 217 272H258L240 210" fill="#7261df"/><g class="boot"><path d="M212 267H259L266 273Q301 276 289 300H224Z" fill="#eb4aad"/><path d="M224 294H288" stroke="#fff676"/></g>
 <path d="M160 164Q102 156 91 209L77 214Q60 228 88 233Q88 254 105 240Q128 244 119 216L168 200Z"/>
 <path d="M162 143L242 143Q280 174 252 243Q199 263 149 238Q131 179 162 143Z" fill="#9781ff"/>
 <path d="M146 215Q201 235 258 213L254 239Q215 261 149 239Z" fill="#362778"/>
 <path d="M179 173L213 168 208 182 224 182 189 211 193 191 176 192Z" fill="#ffef5a" stroke-width="4"/>
 <g class="alienHead">
 <path d="M174 65L147 25" fill="none"/><circle cx="147" cy="25" r="10"/><g class="antenna"><path d="M221 65L245 25" fill="none"/><circle cx="245" cy="25" r="13" fill="#fff24f"/></g>
 <path d="M113 83Q124 38 196 42Q281 38 284 100Q280 147 216 166Q195 176 171 161Q97 133 113 83Z"/>
 <path d="M127 82Q145 66 180 116Q141 139 127 82ZM262 78Q231 75 215 115Q258 140 262 78Z" fill="#170b31"/>
 <circle cx="146" cy="94" r="7" fill="white" stroke="none"/><circle cx="240" cy="94" r="7" fill="white" stroke="none"/>
 <ellipse class="yelp" cx="198" cy="139" rx="12" ry="10" fill="#422350"/>
 <path d="M186 138Q198 146 211 138" fill="none" stroke-width="4"/>
 </g></g>
 <g transform="translate(${dx} ${dy})"><g class="squirt" fill="#bbff25" stroke-width="3"><path d="M253 168Q324 112 400 166Q332 144 258 189Q318 156 352 204Q302 186 254 197Z"/></g>
 <g class="spray" fill="#acff17" stroke-width="2">${drops}</g></g>
 <g class="looseArm">
 <path d="M250 159Q281 145 311 175L296 207Q278 192 249 195Q237 180 250 159Z" fill="#8c70fa"/>
 <path d="M292 164L316 170 309 208 286 203Z" fill="#65edff"/>
 <path d="M311 174L334 153Q346 147 345 160L338 171 368 161Q386 163 370 177L356 182 378 185Q393 202 365 201L352 199 364 208Q370 226 348 217L310 203Z"/>
 </g>
 <g class="impact" transform="translate(${257+dx} ${177+dy})" fill="#fff69e" stroke="none"><path d="M-43 -50L0 -14 28 -60 18 -7 69 1 20 16 41 52 0 23 -31 62 -20 12 -72 -1 -20 -8Z"/></g>
 <g class="rescueStar" transform="translate(415 118)"><path fill="#edff5c" d="M0 -53L14 -19 52 -15 23 9 31 49 0 29 -32 49 -24 9 -52 -15 -14 -19Z"/></g></svg></div>`;
 if(!still){tone(400,.1,.05);tone(940-variant*150,.1,.29);tone(220,.1,.55)}
 if(window.innerWidth<801)$('#map').scrollIntoView({block:'nearest'})
}
