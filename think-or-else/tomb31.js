// Layered temple props. Each lock changes the physical state of this room.
const svg31=(w,h,body)=>'<svg viewBox="0 0 '+w+' '+h+'" width="100%" height="100%" aria-hidden="true" stroke="#200d35" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
const wrap31='<path fill="#f8d89c" d="M36 143Q-2 205 37 212L70 164Z"/><path fill="#fbdeaa" d="M51 134L41 236Q72 255 93 226L103 203L110 240Q134 253 151 231L142 134Z"/><path stroke="#99517a" fill="none" d="M53 163L136 185M47 203L145 165M52 220L92 212M113 219L146 213M23 175L47 192"/><path fill="#00dada" d="M39 129L99 185L156 128Z"/><path fill="#ffbd22" d="M77 151L100 138L122 151L100 177Z"/><g transform="rotate(-7 100 88)"><path fill="#d7987d" d="M16 90Q5 13 98 11Q182 3 186 86Q196 148 103 150Q16 148 16 90Z"/><path fill="#31163d" d="M18 63L181 51L186 107L16 122Z"/><path fill="#8bff33" stroke="#32ff9e" d="M33 72L85 84Q59 134 33 72M114 81L164 61Q154 123 114 81"/><path fill="#fff4cd" d="M16 72Q7 36 39 31L158 29L185 56Z M17 104L186 93Q189 155 90 150Q19 146 17 104Z"/><path fill="#ffe6b2" d="M30 42Q31 7 101 8Q144 8 175 45Z M26 126L181 95L168 119L58 144Z"/><path fill="#ffb628" d="M74 16L95 2L119 16L98 56Z"/><circle cx="97" cy="23" r="10" fill="#24fff6"/></g>'
const arm31='<g class="limb31"><path fill="#ffebb9" d="M135 151Q142 125 172 149L205 136L212 108Q228 89 229 126Q266 122 252 153L220 174Q161 211 135 151Z"/><path fill="none" stroke="#96516c" d="M162 151L177 181M179 147L201 177M200 141L216 168M227 145L253 141"/><path fill="#ffac0b" d="M192 140L204 132L225 173L209 180Z"/></g>'
const mummy31=()=>svg31(280,258,wrap31+arm31)
const wing31='<path fill="#ffbe14" d="M138 101Q59 99 6 19Q-2 158 138 147Z"/><path stroke="#0b495a" stroke-width="9" fill="none" d="M18 61L106 122M38 109L89 128"/>'
const bug31=svg31(330,210,wing31+'<g transform="translate(330) scale(-1 1)">'+wing31+'</g><circle cx="165" cy="41" r="32" fill="#ffbb16"/><path fill="#0a929c" d="M121 74Q165 20 209 74L228 145L165 201L102 145Z"/><path fill="#39ffe6" d="M104 100L165 121L226 100L203 150L165 181L120 150Z"/><path d="M165 121V181M138 74L151 80M192 74L179 80" stroke="#ffe765" stroke-width="9"/>')
const sun31=svg31(300,380,'<rect x="5" y="4" width="290" height="370" rx="9" fill="#542045"/>'+Array.from({length:5},(_,i)=>'<rect x="13" y="'+(i*72+10)+'" width="274" height="69" rx="7" fill="#a55342" stroke="#ed9635"/><path fill="#643045" d="M28 '+(i*72+24)+'h244l-24 15H52Z"/>').join('')+'<circle cx="150" cy="190" r="90" fill="#ffae18"/><circle cx="150" cy="190" r="72" fill="#29103c" stroke="#fffb9d"/><path d="M150 134L205 225H95Z" fill="#00dace"/><path fill="#fff" d="M113 200Q150 162 187 200Q150 227 113 200Z"/><circle cx="150" cy="198" r="12" fill="#36134e"/>')
function burst31(x,y,color,count=23){
 const sky=$('#sky');if(!sky||reduceMotion)return
 for(let i=0;i<count;i++){
 let particle=document.createElement('i'),a=6.28*i/count,r=32+(i*37)%115
 particle.style.cssText='position:absolute;z-index:9;pointer-events:none;border-radius:80% 20% 65% 35%;left:'+x+'%;top:'+y+'%;width:'+(5+i%11)+'px;height:'+(7+i%14)+'px;box-shadow:0 0 9px currentColor;background:currentColor;color:'+(i%4?color:'#fff8ac')
 sky.append(particle)
 particle.animate([{transform:'scale(.2)'},{transform:'translate('+r*Math.cos(a)+'px,'+(r*Math.sin(a)-34)+'px) rotate(100deg)',offset:.48},{transform:'translate('+r*1.35*Math.cos(a)+'px,'+(r*Math.sin(a)+76)+'px) rotate(300deg)',opacity:0}],{duration:610+i%6*66,fill:'forwards'}).onfinish=()=>particle.remove()
 }}
function break31(){
 const sky=$('#sky')
 if(!$('.oops31')){
 sky.insertAdjacentHTML('beforeend','<div role="img" aria-label="Mummy lost an arm! Solve the lock to fix it." class="oops31">'+mummy31()+'</div>')
 }
 burst31(58,51,'#95ff13',32);tone(106)
}
function repair31(){
 const m=$('.oops31');if(!m)return
 m.className='fixed31';burst31(55,51,'#12ffea')
 setTimeout(()=>m.remove(),750)
}
function build31(){
 const props=[
 '<div class="doorframe31"><div id="door31">'+sun31+'</div></div>',
 '<div id="river31">'+Array.from({length:18},(_,i)=>'<i style="left:'+i*6+'%;animation-delay:-'+i*.63+'s"></i>').join('')+'</div>'+Array.from({length:5},(_,i)=>'<div class="slab31" style="left:'+(10+i*16)+'%;top:'+(59+(i%2)*7)+'%">◆</div>').join(''),
 '<div id="pursuit31">'+mummy31()+'</div><div class="beam31"></div><div id="scarab31">'+bug31+'</div>',
 '<div id="rock31"></div><div id="rift31"></div>']
 $('#sky').insertAdjacentHTML('afterbegin','<div id="fx31" class="chamber'+room+'">'+props[room]+'</div>')
}
function move31(n){
 const fx=$('#fx31');if(!fx)return
 fx.classList.add('awake31')
 if(room===0)$('#door31').style.transform='translateY(-'+n*20+'%)'
 if(room===1){
 $('#river31').style.top=(n===6?86:72-n*7)+'%'
 document.querySelectorAll('.slab31').forEach((s,i)=>s.classList.toggle('raised31',i<n))
 }
 if(room===2){
 $('#pursuit31').style.left=(2+n*10)+'%';$('#scarab31').style.filter='drop-shadow(0 0 '+(5+n*5)+'px cyan) saturate('+(1+n*.4)+')'
 if(n===5)$('#pursuit31').classList.add('freeze31')
 }
 if(room===3){
 $('#rock31').style.left=(n*10-5)+'%';$('#rock31').style.rotate=(n*115)+'deg'
 $('#rift31').style.scale=.38+n*.15
 }
 if(n>0){burst31(room===1?1+n*16:50,48,colors[room]);$('#explorer').style.left=(room===2||room===3?60+n*5:10+n*14)+'%';$('#explorer').style.top=room===1?'44%':'72%'}
}
function cross31(turn){
 if(room!==1)return
 $('#explorer').style.left=[18,50,82][turn]+'%';$('#explorer').style.top='46%'
 burst31([18,50,82][turn],62,'#66ffff')
}
function release31(){
 repair31()
 const fx=$('#fx31');if(!fx)return
 fx.classList.add('released31')
 if(room===1)$('#river31').style.top='87%'
 burst31(50,44,'#ffcf2f',35)
}
function run31(){
 const sky=$('#sky'),box=$('#challenge')
 if(!sky||!box)return
 repair31();$('#fx31').classList.remove('released31')
 $('#rock31').style.cssText='left:0%;rotate:0deg'
 $('#explorer').style.cssText='left:22%;top:65%'
 let turn=0
 const course=[[20,28],[47,55],[73,22],[85,59]]
 box.innerHTML='<small>FINAL ESCAPE</small><h2>Tap the glowing steps. Beat the boulder!</h2>'
 talk('The boulder is rolling! Get the crew through the portal!')
 const step=document.createElement('button');step.id='jump31';sky.append(step)
 function next(){
 const [x,y]=course[turn]
 step.style.left=(turn===3?85:x)+'%';step.style.top=(turn===3?53:y)+'%'
 step.textContent=turn===3?'Jump in!':'➜ '+(turn+1)
 }
 step.onclick=()=>{
 $('#explorer').style.left=step.style.left;$('#explorer').style.top=step.style.top
 burst31(parseFloat(step.style.left),parseFloat(step.style.top),'#63ffdc');tone(510+turn*135)
 $('#rock31').style.left=(turn*18+9)+'%';$('#rock31').style.rotate=(turn*160+155)+'deg'
 if(++turn<4)next()
 else{step.remove();$('#fx31').classList.add('released31');box.innerHTML='<h2>Everybody jump!</h2>';setTimeout(escape30,reduceMotion?0:600)}
 }
 next()
}
function action31(){
 const btn=$('#next'),i=idx%5
 btn.textContent=i===4?['Break the seal','Cross the bridge','Turn the scarab','Align the portal'][room]:['Lift gate ↑','Jump →','Fire beam ⚡','Roll away →'][room]
 btn.style.setProperty('--nx',[50,Math.min(75,26+i*16),60,69][room]+'%')
 btn.style.setProperty('--ny',[57,59,44,51][room]+'%')
 $('#sky').append(btn)
 btn.onclick=()=>{
 btn.remove();move31(i+1);tone(440+i*80)
 idx++
 if(idx%5)question();else field()
 }
}
