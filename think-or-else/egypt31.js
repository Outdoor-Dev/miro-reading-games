'use strict'
const $=s=>document.querySelector(s),root=$('#root'),modal=$('#modal'),pad=$('#pad'),params=new URLSearchParams(location.search)
const titles=['The shifting gate','Lotus crossing','The scarab vault','The last portal'],loot=['Sun disk','Lotus key','Scarab seal','Portal lens'],gear=['Solar halo','Lotus glow','Scarab wings','Portal orbit'],colors=['#ffde59','#50fff0','#f656ff','#abff59']
const gains={"The pyramid just flipped itself inside out! Solve the shape locks to get us home. Find a star in each room to unlock new gear.": 1.0, "The gate is open! Follow the stepping stones across the water.": 1.0, "The walls are moving! Wake the scarab to freeze them.": 1.0, "One last lock! We need the portal to get back outside.": 1.0, "We made it! Next time, nobody touch the shiny button.": 1.0, "That did it!": 1.0, "Nice work!": 0.979, "One more try. Check the hint.": 1.0, "Check your backpack for the portal code.": 1.0, "Look for a four-pointed star in each room. Tap it to unlock a new look for your suit!": 1.0, "Squirrel pressed a shiny button. Now the pyramid is folding in on itself! Tap a glowing statue to wake the gate.": 1.0, "The bridge sank! Tap a lotus to bring the stepping stones back up.": 1.0, "The scarab is asleep. Tap a crystal to send it a beam of light.": 1.0, "We're almost out! Tap an obelisk to charge the portal.": 1.0, "The seal is awake! Solve five locks to open the gate.": 1.0, "The water is rising. Solve five locks to raise the bridge.": 1.0, "The scarab is starting to glow. Five locks to go!": 1.0, "The portal needs more power. Let's finish those locks!": 1.0, "Tap the symbols in the same order, from left to right.": 1.0, "Tap the stones in order, from the fewest dots to the most.": 1.0, "Turn the scarab until the arrow points up.": 1.0, "Tap the symbols in reverse order. Start on the right.": 1.0, "You found the sun disk! Your first code digit is in the backpack.": 1.0, "You found the lotus key! That's the second digit.": 1.0, "The scarab seal is yours! You have all three digits now.": 1.0, "The portal lens is in place. Let's get out of here!": 1.0, "The portal is opening! Everybody jump!": 1.0, "We're out! Squirrel, please step away from the shiny button.": 1.0, "The pyramid is stable. Your mission is complete!": 1.0, "Good thinking!": 1.0, "That's it! Another lock is open.": 1.0, "You got it!": 0.977, "That one didn't fit. Let's try a hint.": 1.0, "Try the next stone.": 1.0, "You found a secret star! Check your collection.": 1.0, "How many corners does this seal have?": 1.0, "A corner is where two sides meet.": 1.0, "Start at the top. Count each corner once.": 1.0, "Trace the edge until you reach your starting point.": 1.0, "Which shape fits this lock?": 1.0, "Count the straight sides.": 1.0, "A triangle has three. A square has four equal sides and square corners.": 1.0, "A pentagon has five sides, a hexagon six and an octagon eight.": 1.0, "Count the tiles. There are 2 rows with 2 tiles in each row.": 1.0, "Tap a row to mark it as you count.": 1.0, "Each row has 2 tiles. Add 2 for each row you mark.": 1.0, "Start with 2. Keep adding until you have counted all 2 rows.": 1.0, "How many equal parts are in this tablet?": 1.0, "Look for spaces between the lines.": 1.0, "A single cut down the middle makes two parts.": 1.0, "Count the spaces, including the last one.": 1.0, "How many square faces does a cube have?": 1.0, "A face is a flat surface.": 1.0, "Imagine a box. Count the top and bottom.": 1.0, "Now count the sides too. Include the back.": 1.0, "Count the tiles. There are 2 rows with 3 tiles in each row.": 1.0, "Each row has 3 tiles. Add 3 for each row you mark.": 1.0, "Start with 3. Keep adding until you have counted all 2 rows.": 1.0, "Two triangles are apart. How many sides in all?": 1.0, "A side is a straight edge.": 1.0, "Count the sides on one triangle.": 1.0, "Add the same number again.": 1.0, "Count the tiles. There are 3 rows with 3 tiles in each row.": 1.0, "Start with 3. Keep adding until you have counted all 3 rows.": 1.0, "Two squares are apart. How many corners in all?": 1.0, "Trace one square and count its corners.": 1.0, "Double that count for two squares.": 1.0, "Count the tiles. There are 3 rows with 4 tiles in each row.": 1.0, "Each row has 4 tiles. Add 4 for each row you mark.": 1.0, "Start with 4. Keep adding until you have counted all 3 rows.": 1.0, "A row goes across.": 1.0, "Count two parts in the top row.": 1.0, "Add the parts in the bottom row too.": 1.0, "Three triangles are apart. How many corners in all?": 1.0, "Count the corners on one triangle.": 1.0, "Add that count three times.": 1.0, "Count the tiles. There are 2 rows with 4 tiles in each row.": 1.0, "Start with 4. Keep adding until you have counted all 2 rows.": 1.0, "Count the tiles. There are 3 rows with 2 tiles in each row.": 1.0, "Start with 2. Keep adding until you have counted all 3 rows.": 1.0, "Count the tiles. There are 2 rows with 5 tiles in each row.": 1.0, "Each row has 5 tiles. Add 5 for each row you mark.": 1.0, "Start with 5. Keep adding until you have counted all 2 rows.": 1.0, "Count the tiles. There are 4 rows with 3 tiles in each row.": 1.0, "Start with 3. Keep adding until you have counted all 4 rows.": 1.0, "Count the tiles. There are 4 rows with 2 tiles in each row.": 1.0, "Start with 2. Keep adding until you have counted all 4 rows.": 1.0, "Count the tiles. There are 3 rows with 5 tiles in each row.": 1.0, "Start with 5. Keep adding until you have counted all 3 rows.": 1.0, "Count the tiles. There are 4 rows with 4 tiles in each row.": 1.0, "Start with 4. Keep adding until you have counted all 4 rows.": 1.0, "Count the tiles. There are 4 rows with 5 tiles in each row.": 1.0, "Start with 5. Keep adding until you have counted all 4 rows.": 1.0, "A floor is 2 by 2 units. Find its area.": 1.0, "Area measures the space inside.": 1.0, "A floor two by three has two rows of three tiles.": 1.0, "Multiply the rows by the tiles in one row.": 1.0, "A floor is 5 by 3 units. Find its area.": 1.0, "A frame is 8 by 4 units. Find its perimeter.": 1.0, "Perimeter is the distance around the outside.": 1.0, "Opposite sides match on a rectangle.": 1.0, "Add the length and width, then double that sum.": 1.0, "Which tile is a quadrilateral?": 1.0, "A quadrilateral has straight sides.": 1.0, "A triangle has three sides and a pentagon has five.": 1.0, "Choose the closed shape with exactly four sides.": 1.0, "A square has sides of 7 units. How far around?": 1.0, "Around means perimeter.": 1.0, "All sides of a square are equal.": 1.0, "Add the side length four times.": 1.0, "A floor is 3 by 3 units. Find its area.": 1.0, "A floor is 6 by 4 units. Find its area.": 1.0, "A frame is 2 by 5 units. Find its perimeter.": 1.0, "Which shape has four equal sides and four square corners?": 1.0, "Look for four straight sides.": 1.0, "A rectangle has four square corners.": 1.0, "Now check that all sides must be equal.": 1.0, "A square has sides of 8 units. How far around?": 1.0, "A floor is 4 by 4 units. Find its area.": 1.0, "A floor is 7 by 5 units. Find its area.": 1.0, "A frame is 3 by 2 units. Find its perimeter.": 1.0, "Which shape must have four equal sides?": 1.0, "Think of a diamond shape.": 1.0, "A rectangle can have long and short sides.": 1.0, "Look for the shape that always has four matching sides.": 1.0, "A square has sides of 2 units. How far around?": 1.0, "A floor is 5 by 5 units. Find its area.": 1.0, "A floor is 8 by 2 units. Find its area.": 1.0, "A frame is 4 by 3 units. Find its perimeter.": 1.0, "Which shape cannot be a quadrilateral?": 1.0, "Count sides.": 1.0, "A quadrilateral has exactly four.": 1.0, "Find the shape with six sides.": 1.0, "A square has sides of 3 units. How far around?": 1.0, "A floor is 6 by 2 units. Find its area.": 1.0, "A floor is 2 by 3 units. Find its area.": 1.0, "A frame is 5 by 4 units. Find its perimeter.": 1.0, "A square has sides of 4 units. How far around?": 1.0, "A floor is 7 by 3 units. Find its area.": 1.0, "A floor is 3 by 4 units. Find its area.": 1.0, "A frame is 6 by 5 units. Find its perimeter.": 1.0, "A square has sides of 5 units. How far around?": 1.0, "A floor is 8 by 4 units. Find its area.": 1.0, "A floor is 4 by 5 units. Find its area.": 1.0, "A frame is 7 by 2 units. Find its perimeter.": 1.0, "A square has sides of 6 units. How far around?": 1.0, "A floor is 2 by 5 units. Find its area.": 1.0, "A floor is 5 by 2 units. Find its area.": 1.0, "A frame is 8 by 3 units. Find its perimeter.": 1.0, "A floor is 3 by 2 units. Find its area.": 1.0, "A floor is 6 by 3 units. Find its area.": 1.0, "A frame is 2 by 4 units. Find its perimeter.": 1.0, "A floor is 4 by 3 units. Find its area.": 1.0, "A floor is 7 by 4 units. Find its area.": 1.0, "A frame is 3 by 5 units. Find its perimeter.": 1.0, "A floor is 5 by 4 units. Find its area.": 1.0, "A floor is 8 by 5 units. Find its area.": 1.0, "A frame is 4 by 2 units. Find its perimeter.": 1.0, "What kind of angle is 35 degrees?": 1.0, "Compare it with a square corner.": 1.0, "A right angle is ninety degrees.": 1.0, "Acute is smaller. Obtuse is bigger but less than a straight line.": 1.0, "Two angles make 90 degrees. One is 50. Find the other.": 1.0, "Think of the angles as two parts of one total.": 1.0, "If the total is sixty and one part is twenty, subtract twenty from sixty.": 1.0, "Take the known angle away from your total.": 1.0, "Two angles make 180 degrees. One is 120. Find the other.": 1.0, "How many lines of symmetry does this regular shape have?": 1.0, "Imagine folding the shape in half.": 1.0, "Both halves must match exactly.": 1.0, "Try folds through corners and through the middle of sides.": 1.0, "Which lines stay the same distance apart?": 1.0, "Picture train tracks.": 1.0, "The rails run side by side.": 1.0, "Pick the lines that never meet.": 1.0, "What kind of angle is 90 degrees?": 1.0, "Two angles make 90 degrees. One is 60. Find the other.": 1.0, "Two angles make 180 degrees. One is 30. Find the other.": 1.0, "Which lines cross at a square corner?": 1.0, "Imagine the corner of a book.": 1.0, "Its edges meet at ninety degrees.": 1.0, "Choose the word for lines meeting at a right angle.": 1.0, "What kind of angle is 125 degrees?": 1.0, "Two angles make 90 degrees. One is 70. Find the other.": 1.0, "Two angles make 180 degrees. One is 45. Find the other.": 1.0, "Which goes on forever in just one direction?": 1.0, "Count endpoints.": 1.0, "A line has none and a segment has two.": 1.0, "Look for the one with a single endpoint.": 1.0, "What kind of angle is 65 degrees?": 1.0, "Two angles make 90 degrees. One is 80. Find the other.": 1.0, "Two angles make 180 degrees. One is 60. Find the other.": 1.0, "How many endpoints does a line segment have?": 1.0, "Picture a straight path between two dots.": 1.0, "Each dot marks a stopping point.": 1.0, "Count both ends.": 1.0, "Two angles make 90 degrees. One is 20. Find the other.": 1.0, "Two angles make 180 degrees. One is 75. Find the other.": 1.0, "What kind of angle is 50 degrees?": 1.0, "Two angles make 90 degrees. One is 30. Find the other.": 1.0, "Two angles make 180 degrees. One is 90. Find the other.": 1.0, "What kind of angle is 110 degrees?": 1.0, "Two angles make 90 degrees. One is 40. Find the other.": 1.0, "Two angles make 180 degrees. One is 105. Find the other.": 1.0, "What kind of angle is 75 degrees?": 1.0, "A vault is 2 by 2 by 2 units. Find its volume.": 1.0, "Volume counts unit cubes in a solid.": 1.0, "A two by three base has six cubes in each layer.": 1.0, "Multiply length by width, then by height.": 1.0, "A vault is 5 by 3 by 2 units. Find its volume.": 1.0, "A stone has volume 32 cubic units. Its base covers 4 square units. Find its height.": 1.0, "Height counts the layers.": 1.0, "A volume of twelve with four cubes per layer gives three layers.": 1.0, "Divide the volume by the base area.": 1.0, "From (4, 5), move 1 right. What is the new x coordinate?": 1.0, "The first coordinate is x.": 1.0, "Moving right increases x. Moving up changes y.": 1.0, "Add the steps to the first number only.": 1.0, "From (2, 7), climb 2 units. What is the new y coordinate?": 1.0, "The second coordinate is y.": 1.0, "Moving up increases y. Moving sideways changes x.": 1.0, "Add the climb to the second number only.": 1.0, "A vault is 3 by 3 by 3 units. Find its volume.": 1.0, "A vault is 6 by 4 by 3 units. Find its volume.": 1.0, "A stone has volume 10 cubic units. Its base covers 5 square units. Find its height.": 1.0, "From (5, 2), move 2 right. What is the new x coordinate?": 1.0, "From (3, 8), climb 3 units. What is the new y coordinate?": 1.0, "A vault is 4 by 4 by 4 units. Find its volume.": 1.0, "A vault is 7 by 5 by 4 units. Find its volume.": 1.0, "A stone has volume 6 cubic units. Its base covers 2 square units. Find its height.": 1.0, "From (6, 3), move 3 right. What is the new x coordinate?": 1.0, "From (4, 2), climb 4 units. What is the new y coordinate?": 1.0, "A vault is 5 by 5 by 2 units. Find its volume.": 1.0, "A vault is 8 by 2 by 2 units. Find its volume.": 1.0, "A stone has volume 12 cubic units. Its base covers 3 square units. Find its height.": 1.0, "From (7, 4), move 1 right. What is the new x coordinate?": 1.0, "From (5, 3), climb 2 units. What is the new y coordinate?": 1.0, "From (7, 4), move 2 right. What is the new x coordinate?": 1.0, "From (5, 3), climb 3 units. What is the new y coordinate?": 1.0, "A vault is 6 by 2 by 3 units. Find its volume.": 1.0, "A vault is 2 by 3 by 3 units. Find its volume.": 1.0, "A stone has volume 20 cubic units. Its base covers 4 square units. Find its height.": 1.0, "From (8, 5), move 3 right. What is the new x coordinate?": 1.0, "From (2, 4), climb 4 units. What is the new y coordinate?": 1.0, "A vault is 7 by 3 by 4 units. Find its volume.": 1.0, "A vault is 3 by 4 by 4 units. Find its volume.": 1.0, "A stone has volume 30 cubic units. Its base covers 5 square units. Find its height.": 1.0, "From (2, 2), move 1 right. What is the new x coordinate?": 1.0, "From (3, 5), climb 2 units. What is the new y coordinate?": 1.0, "A vault is 8 by 4 by 2 units. Find its volume.": 1.0, "A vault is 4 by 5 by 2 units. Find its volume.": 1.0, "A stone has volume 14 cubic units. Its base covers 2 square units. Find its height.": 1.0, "From (3, 3), move 2 right. What is the new x coordinate?": 1.0, "From (4, 6), climb 3 units. What is the new y coordinate?": 1.0, "A vault is 2 by 5 by 3 units. Find its volume.": 1.0, "A vault is 5 by 2 by 3 units. Find its volume.": 1.0, "From (4, 6), climb 4 units. What is the new y coordinate?": 1.0, "A vault is 2 by 5 by 4 units. Find its volume.": 1.0, "A vault is 5 by 2 by 4 units. Find its volume.": 1.0, "A stone has volume 24 cubic units. Its base covers 3 square units. Find its height.": 1.0, "From (4, 4), move 3 right. What is the new x coordinate?": 1.0, "From (5, 7), climb 2 units. What is the new y coordinate?": 1.0, "A vault is 3 by 2 by 2 units. Find its volume.": 1.0, "A vault is 6 by 3 by 2 units. Find its volume.": 1.0, "A stone has volume 8 cubic units. Its base covers 4 square units. Find its height.": 1.0, "From (5, 5), move 1 right. What is the new x coordinate?": 1.0, "From (2, 8), climb 3 units. What is the new y coordinate?": 1.0, "A vault is 4 by 3 by 3 units. Find its volume.": 1.0, "A vault is 7 by 4 by 3 units. Find its volume.": 1.0, "A stone has volume 15 cubic units. Its base covers 5 square units. Find its height.": 1.0, "From (6, 2), move 2 right. What is the new x coordinate?": 1.0, "From (3, 2), climb 4 units. What is the new y coordinate?": 1.0, "A vault is 5 by 4 by 4 units. Find its volume.": 1.0, "A vault is 8 by 5 by 4 units. Find its volume.": 1.0, "A stone has volume 8 cubic units. Its base covers 2 square units. Find its height.": 1.0, "From (7, 3), move 3 right. What is the new x coordinate?": 1.0};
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
 return '<div class="packShow" aria-hidden="true"><div class="packBag"><i></i><b>☥</b><em></em></div>'+data.map((d,i)=>items.includes(d.item)?'<span class="packDrop" style="--dx:'+[-97,97,-45,45][i]+'px;--dy:'+[-22,-22,-68,-68][i]+'px;--lag:'+(480+i*110)+'ms">'+lootIcon(i)+'</span>':'').join('')+'</div>'
}
function skinTokens(){return [...skin].sort().join(' ')}
function outfitName(){return [...skin].sort().map(i=>extras[i]).join(' + ')||extras[0]}
function stickerShelf(){
 const places=titles;
 return '<h3>Customize your suit</h3><div class="fitting"><div class="suitModel" id="model16" data-skin="'+skinTokens()+'"><div class="suit"><span>'+badges[avatar]+'</span><i></i></div></div><div><small>NOW WEARING</small><strong id="worn16" role="status">'+outfitName()+'</strong><button data-wear="0" aria-pressed="'+(!skin.size)+'">Original suit</button></div></div><h3>Secret stickers · '+finds.length+'/4</h3><p>Mix and match! Tap a sticker to put it on or take it off. Find one ✦ in each scene.</p><div class="locker16">'+['Cat','Raccoon','Squirrel','Portal'].map((n,i)=>{
 const ok=finds.includes(i),on=skin.has(i+1);
 return '<button data-wear="'+(i+1)+'" aria-pressed="'+on+'" '+(ok?'':'disabled')+'>'+(ok?'<img alt="'+n+' sticker" src="'+('tomb'+i+'hd.webp')+'">':'<span>✦</span>')+'<b>'+extras[i+1]+'</b><small>'+(ok?(on?'✓ Equipped':'Equip'):'Find in '+places[i])+'</small></button>'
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
  content=packView()+'<h3>Portal code · '+digits.map((v,i)=>items.length>i?v:'?').join('  ')+'</h3>'+(items.length?'<div class="menu-list">'+data.map((d,i)=>items.includes(d.item)?'<article class="loot-card">'+lootIcon(i)+'<div><b>'+d.item+'</b><p>'+lootNotes[i]+'</p></div></article>':'').join('')+'</div>':'<div class="loot-card"><div><b>Your backpack is empty.</b><p>Recover gear by solving the arithmetic challenges and completing the scene actions.</p></div></div>');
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

const lines=["Look for a four-pointed star in each room. Tap it to unlock a new look for your suit!", "Squirrel pressed a shiny button. Now the pyramid is folding in on itself! Tap a glowing statue to wake the gate.", "The bridge sank! Tap a lotus to bring the stepping stones back up.", "The scarab is asleep. Tap a crystal to send it a beam of light.", "We're almost out! Tap an obelisk to charge the portal.", "The seal is awake! Solve five locks to open the gate.", "The water is rising. Solve five locks to raise the bridge.", "The scarab is starting to glow. Five locks to go!", "The portal needs more power. Let's finish those locks!", "Tap the symbols in the same order, from left to right.", "Tap the stones in order, from the fewest dots to the most.", "Turn the scarab until the arrow points up.", "Tap the symbols in reverse order. Start on the right.", "You found the sun disk! Your first code digit is in the backpack.", "You found the lotus key! That's the second digit.", "The scarab seal is yours! You have all three digits now.", "The portal lens is in place. Let's get out of here!", "The portal is opening! Everybody jump!", "We're out! Squirrel, please step away from the shiny button.", "The pyramid is stable. Your mission is complete!", "Good thinking!", "That's it! Another lock is open.", "You got it!", "That one didn't fit. Let's try a hint.", "Try the next stone.", "You found a secret star! Check your collection."];
let main=root,phase='home',pilot='Rookie',avatar=0,skin=new Set(),finds=found,items=[],digits=code,activeMenu='',resumeIntro=false,muted=false,narration=true,musicOn=true,reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches
const names=['Cat','Raccoon','Squirrel'],portraits=names.map((_,i)=>'crew'+i+'.webp'),data=loot.map(item=>({item})),lootNotes=['Woke the gate.','Raised the bridge.','Unlocked the vault.','Powered the portal.'],achievementNames=['Gate keeper','River guide','Scarab whisperer','Portal pilot']
const currentMovie=()=>$('#movie')?theme:null
function lootIcon(i){return '<span class="loot-icon" style="color:'+colors[i]+'">'+['☀','❀','✥','◉'][i]+'</span>'}
function restartGame(){location.replace('egypt.html?v=31')}
function silence(){voice.pause()}
function talk(str,done){
 str=read31[str]||str;silence();voice.onended=voice.onerror=null
 if(!sound||!narration||!audio29[str]){if(done)setTimeout(done,900);return}
 voice.src='data:audio/mpeg;base64,'+audio29[str]
 voice.volume=gains[str]||.88;voice.playbackRate=.96
 if(done){let called=false;voice.onended=voice.onerror=()=>{if(!called){called=true;done()}}}
 voice.play().catch(()=>{if(done&&voice.onerror)voice.onerror()})
}
function score(){theme.muted=!sound||!musicOn}
function setMute(v){muted=v;sound=!v;if(v)silence();score();$('#mute').textContent='Sound: '+(sound?'on':'off')}
function voiceSettings(){return '<div class="setting-row"><b>Story voice</b><button id="narrate">'+(narration?'On':'Off')+'</button></div>'}
function bindVoiceSettings(){$('#narrate').onclick=()=>{narration=!narration;if(!narration)silence();$('#narrate').textContent=narration?'On':'Off'}}
function mount(){root.innerHTML='<div id="map" hidden></div><div id="stage"></div>';main=$('#stage')}
function welcome(){mount();phase='explore';showStar28()}
function render(){scene()}
function select(){
  root.innerHTML=`<section class="home-card"><div class="brand-panel"><img class="home-art" src="tomb0hd.webp" alt="Think or Else! crew on their Egypt adventure">${crew}<div class="brand-line">Teacher-created. Kid-inspired. Imagination-powered.</div></div><div class="home-controls"><small>Arithmetic</small><h1>The Pharaoh’s Glitch</h1><p>The tomb is shifting. Help the crew find the way out!</p>${profile()}<select id="grade" aria-label="Choose grade or level"><option value="" selected disabled>Choose grade or level</option><option value="2">Grade 2 · Add & subtract</option><option value="3">Grade 3 · Multiply & divide</option><option value="4">Grade 4 · Multi-digit practice</option><option value="5">Grade 5 · Operations & expressions</option></select><select id="focus31" aria-label="Practice skill" disabled><option>Choose practice</option></select><select id="trip" disabled aria-label="Question set"><option value="0">Set A · Sun disk</option><option value="1">Set B · Lotus key</option><option value="2">Set C · Scarab seal</option></select><div id="level-help">Three sets per grade. A new set is suggested each time you play.</div><small id="notice23" role="status"></small><button class="primary" id="play" disabled>▶ Play intro</button><button id="skip" disabled>Skip intro</button></div></section>`;

 const nick=$('#nick'),g=$('#grade'),trip=$('#trip')
 nick.oninput=()=>{pilot=nick.value.trim()||'Rookie';ready23()}
 document.querySelectorAll('[data-face]').forEach(b=>b.onclick=()=>{avatar=id=+b.dataset.face;document.querySelectorAll('[data-face]').forEach(x=>x.setAttribute('aria-pressed',x===b))})
 g.onchange=()=>{grade=+g.value;let t=$('#focus31');t.disabled=false;t.innerHTML=Object.entries(tracks[grade]).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('');focus31=validTrack(grade,params.get('focus'));t.value=focus31;t.onchange=()=>focus31=t.value;trip.disabled=false;let n=0;try{n=Number(localStorage.getItem('toe.egypt.'+grade))%3||0}catch{}trip.value=String([0,1,2].includes(set)?set:n);ready23()}
 if(grade>=2&&grade<=5){g.value=grade;g.onchange()}else grade=0
 $('#play').onclick=$('#skip').onclick=e=>{if(!ready23())return;set=+trip.value;name29=esc(nick.value.trim());pilot=nick.value.trim();list=locks(grade,set,focus31);try{localStorage.setItem('toe.egypt.'+grade,String((set+1)%3))}catch{}
 code=digits=Array.from({length:3},()=>Math.floor(Math.random()*9)+1);phase='intro';if(e.currentTarget.id==='play')movie();else welcome()}
}
$('#restart').onclick=restartGame;$('#mute').onclick=()=>setMute(!muted)
function dress(){$('#explorer').dataset.skin=skinTokens()}
function movie(){
 main.innerHTML='<div id="movie"><h1></h1><div></div><h2></h2><button>Skip intro</button></div>'
 const m=$('#movie');let last=-1,alive=true
 function stop(){if(!alive)return;alive=false;theme.pause();theme.onended=null;welcome()}
 m.querySelector('button').onclick=stop;theme.onended=stop;theme.muted=!sound||!musicOn;theme.play().catch(stop)
 function tick(){if(!alive)return;let k=Math.min(4,Math.floor(theme.currentTime/3));if(k!==last){last=k;m.style.setProperty('--bg','url('+(k===4?'tomb0hd':'tomb'+k+'hd')+'.webp)');m.querySelector('h2').textContent=['BIG IDEAS, BAD DECISIONS.','THREE WEIRD BRAINS ON SECRET MISSIONS.','CRACK THE CODE, STEAL THE SHOW.','READY, SET, LET’S GO!',name29.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')+' · YOU’RE IN!'][k];m.querySelector('h1').textContent=['','','THE GLITCH!','','THINK OR ELSE!'][k];m.querySelector('div').innerHTML=(k===0?[4]:k===2?[3,5]:[0,1,2]).map((i,j,arr)=>'<img alt="" style="left:'+((j+.5)*100/arr.length-15)+'%;width:30%;animation-delay:-'+j*.45+'s" src="crew'+i+'.webp">').join('')}requestAnimationFrame(tick)}tick()
}
function scene(){
 room=Math.floor(idx/5);main.style.setProperty('--bg','url(tomb'+room+'hd.webp)')
 main.innerHTML='<div class="title">'+titles[room]+' · G'+grade+' · '+'ABC'[set]+' <span id="stars">✦ '+found.length+'/4</span><div class="steps30"></div></div><div id="sky"><div id="explorer" data-skin=""><div class="suit"><span>'+badges[id]+'</span><i></i></div><b>'+name29+'</b></div><button aria-label="Secret star" class="star" style="left:'+ [66,28,80,49][room]+'%;top:'+ [16,43,50,11][room]+'%">✦</button></div><section class="glass" id="challenge"></section>'
 build31();dress();$('#sky').onclick=e=>{if(e.target.closest('button'))return;let r=$('#sky').getBoundingClientRect();$('#explorer').style.left=Math.min(88,Math.max(12,(e.clientX-r.left)*100/r.width))+'%';$('#explorer').style.top=Math.min(77,Math.max(24,(e.clientY-r.top)*100/r.height))+'%'}
 $('.star').onclick=e=>{e.target.remove();found.push(room);skin.add(room+1);refreshNav();dress();tone(1050);$('#stars').textContent='✦ '+found.length+'/4';burst31([66,28,80,49][room],[16,43,50,11][room],'#fff276')}
 const label=['statue','lotus','crystal','obelisk'][room]
 const prompt=lines[1+room]
 $('#challenge').innerHTML='<small>'+names[room%3]+' · Field mission</small><h2>'+prompt+'</h2><button id="repeat30">▶ Hear again</button>'
 talk(prompt);$('#repeat30').onclick=()=>talk(prompt)
 const sky=$('#sky')
 for(let i=0;i<2;i++){
 let b=document.createElement('button');b.className='target30';b.style.left=(i?79:21)+'%';b.style.top=(room===1?70:41)+'%';b.textContent=['☥','❀','♦','△'][room]+' '+label;b.setAttribute('aria-label',(i?'Right ':'Left ')+label);sky.append(b)
 b.onclick=()=>{
 sky.querySelectorAll('.target30').forEach(n=>n.remove());$('#explorer').style.left=b.style.left;$('#explorer').style.top='68%';if(room>=2)$('#explorer').style.left='72%'
 sky.insertAdjacentHTML('beforeend','<div id="charge" aria-hidden="true" class="effect'+room+'">'+['☥','❀','✥','◉'][room]+'</div>')
 move31(0);pulse();talk(lines[5+room]);$('#challenge').innerHTML='<h2>'+lines[5+room]+'</h2><button class="primary" id="investigate">Solve the locks →</button>'
 $('#investigate').onclick=question
 }}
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
 panel.innerHTML='<small>Lock '+(idx%5+1)+' / 5</small><h2>'+p+'</h2>'+picture(d)+'<div class="row options">'+opts.map((v,i)=>'<button data-opt="'+i+'">'+v+'</button>').join('')+'</div><div id="feedback" role="status"></div><div class="row tips"><button id="hint">Hint 1/3</button><button id="write">✎ Scratchpad</button><button id="hear">▶ Listen</button></div><div id="helper" hidden></div>'
 panel.scrollTop=0;tileHelp(d);talk(p);$('#hear').onclick=()=>talk(p);$('#write').onclick=()=>scratch(p)
 $('#hint').onclick=()=>{let i=record.hints%3;record.hints++;$('#helper').hidden=false;$('#helper').textContent=h[i];if(grade===2&&d&&d[1]&&p.startsWith('Count the tiles')&&i>0)$('#helper').textContent+='  '+Array(d[1]).fill(d[0]).join(' + ')+' = ?';$('#hint').textContent='Hint '+((i+1)%3+1)+'/3';if(i===0)talk(h[i]);else silence();panel.scrollTop=panel.scrollHeight}
 panel.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
 record.tries.push(b.textContent);if(+b.dataset.opt!==c){break31();tone(145);talk(lines[23]);$('#feedback').textContent='The lock slipped! Try again.';b.animate?.([{transform:'translateX(-5px)'},{transform:'translateX(5px)'}],{duration:75,iterations:3});return}
 pad.close();$('.steps30').children[idx%5].className='lit';panel.querySelectorAll('[data-opt]').forEach(x=>x.disabled=true);b.style.background='#006957';$('#helper').hidden=true;$('.tips').hidden=true;$('#sky').insertAdjacentHTML('beforeend','<img id="cheer" alt="" src="crew'+idx%3+'.webp">')
 repair31();burst31(48,37,colors[room]);pulse();talk(lines[20+idx%3]);tone(890);$('#feedback').innerHTML='<button id="next" class="go">'+(idx%5===4?'Open the seal':'Next lock')+' →</button>';action31()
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
 $('#cheer')?.remove();$('#charge')?.remove();let box=$('#challenge'),seq=[[1,2,0],[2,0,1],[1,0,2],[2,1,0]][room],symbols=['◆','☀','☾'],turn=0
 let tiles=[0,1,2].map(i=>(i+set+room)%3)
 box.innerHTML='<small>Field task · '+titles[room]+'</small><h2>'+['Copy the glyphs from left to right.','Cross from the fewest dots to the most.','Turn the scarab to face up.','Mirror the glyphs. Start on the right.'][room]+'</h2><p class="seal"></p><div class="row"></div><p id="note"></p>'
 talk(lines[9+room]);let row=box.querySelector('.row'),seal=$('.seal');$('#sky').insertAdjacentHTML('beforeend','<div id=field30></div>');$('#field30').append(seal,row);if(room===1)$('#field30').classList.add('riverTask')
 if(room===2){let angle=(set+1)*90;seal.innerHTML='<span style="display:inline-block;transition:.3s">⬆</span>';seal.firstChild.style.transform='rotate('+angle+'deg)';row.innerHTML='<button>↶ 90°</button><button>90° ↷</button>';[...row.children].forEach((b,i)=>b.onclick=()=>{angle+=i?90:-90;$('#scarab31').style.rotate=angle+'deg';seal.firstChild.style.transform='rotate('+angle+'deg)';tone(620);if(!(angle%360)){row.innerHTML='';setTimeout(reward,350)}});return}
 if(room===1){symbols=['●','●●','●●●'];seq=[0,1,2];if(!set)tiles=[2,0,1]}
 else{seq=seq.map(i=>(i+set)%3);seal.textContent=seq.map(i=>symbols[i]).join('   ');if(room===3)seq.reverse()}
 row.innerHTML=tiles.map(i=>'<button style="font-size:24px">'+symbols[i]+'</button>').join('')
 ;[...row.children].forEach((b,i)=>b.onclick=()=>{if(tiles[i]!==seq[turn]){break31();tone(180);talk(lines[24]);$('#note').textContent='Try a different stone.';return}repair31();cross31(turn);$('#note').textContent='';b.disabled=true;tone(500+turn*180);if(++turn===3)reward()})
}
function reward(){release31();
 $('#field30')?.remove();keys.push(room);items.push(loot[room]);refreshNav();talk(lines[13+room]);relic();let box=$('#challenge')
 box.innerHTML='<small>Relic recovered</small><h2>'+loot[room]+'</h2><p>'+(room<3?'Code digit saved in Backpack.':'The portal is ready.')+'</p><h3>Unlocked · '+['Scarab rush','Lotus leap','Crystal chase','Portal sprint'][room]+'</h3><div class="row"><button id="play" class="go">Play 25s ▶</button><button id="advance">'+(room===3?'Portal keypad':'Next room')+' →</button></div>'
 $('#advance').onclick=room===3?keypad:scene;$('#play').onclick=runGame
}
function runGame(){
 voice.pause();let el=document.createElement('section');el.id='run';el.innerHTML='<canvas></canvas><b id="hud"></b><button class="leave">Exit</button><div class="row"><button>◀</button><button>▶</button></div>';document.body.append(el)
 let canvas=el.firstChild,c=canvas.getContext('2d'),bg=new Image(),hero=new Image();bg.src='tomb'+room+'hd.webp';hero.src='crew'+room%3+'.webp'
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
 $('#del').onclick=()=>{s=s.slice(0,-1);update()};document.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>{s+=b.textContent;update();tone(600);if(s===code.join('')){run31();return}if(s.length===3){break31();tone(150);s='';$('#pin').textContent='Try again'}})}
function rows(missed){return '<table><tr><th>Lock</th><th>Question</th><th>Answer</th>'+(missed?'<th>Attempts</th><th>Hints</th>':'')+'</tr>'+list.map(([p,o,c,h,d],i)=>missed&&history29[i].tries.length<2?'':'<tr><td>'+(i+1)+'</td><td>'+p+picture(d)+'</td><td>'+o[c]+'</td>'+(missed?'<td>'+history29[i].tries.join(' → ')+'</td><td>'+history29[i].hints+'</td>':'')+'</tr>').join('')+'</table>'}
function report(guide){let count=history29.filter(x=>x.tries.length>1).length
 main.innerHTML='<section class="glass" id="record"><h2>Egypt · Grade '+grade+' · Set '+'ABC'[set]+' · '+tracks[grade][focus31]+'</h2>'+(guide?'<h3>Teacher answer key</h3>':'<p>'+name29+' · First try correct '+(20-count)+'/20</p><h3>Missed questions ('+count+')</h3>')+((guide||count)?rows(!guide):'<p>All correct on the first try!</p>')+'<div class="row"><button onclick="print()">Print / PDF</button><button id="back">Back</button></div></section>';$('#back').onclick=guide?()=>location.href='./#teachers':()=>finish(false)}
function finish(speak=true){phase="complete";refreshNav();if(speak)talk(lines[19]);main.style.setProperty('--bg','url(tomb0hd.webp)');main.innerHTML=crew+'<section class="glass"><div id="cert"><h3>THINK OR ELSE! · EGYPT</h3><h2>Keeper of the Portal</h2>'+face(id)+'<h2>'+name29+'</h2><p>The Pharaoh’s Glitch · Grade '+grade+' · '+tracks[grade][focus31]+'</p>20 locks solved · 4 relics · '+found.length+' stars</div><p class="row"><button class="go" onclick="print()">Print / PDF</button><button id="review">Teacher record</button><a href="./#missions">Missions →</a></p></section>';$('#review').onclick=()=>report(false)}
document.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>showMenu(b.dataset.menu));
$('#goHome').onclick=e=>{e.preventDefault();showMenu('home')};$('#menuClose').onclick=closeMenu;$('#menuLayer').onclick=e=>{if(e.target===$('#menuLayer'))closeMenu()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if(params.get('guide')==='yes'&&tracks[grade]&&[0,1,2].includes(set)){list=locks(grade,set,focus31);mount();report(true)}else select()
