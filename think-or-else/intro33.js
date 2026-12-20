// Render the opening from the theme clock, so a slow start never skips ahead of the song.
function movie(){
 main.innerHTML='<div id="movie"><canvas style="display:block;width:100%;height:100%"></canvas><h2></h2><button>Skip intro</button></div>'
 const m=$('#movie'),cv=m.firstChild,c=cv.getContext('2d'),img=src=>{let el=new Image();el.src=src;return el}
 const cast=Array.from({length:6},(_,i)=>img('actor'+i+'.webp')),bg=Array.from({length:4},(_,i)=>img(film33==='egypt'?'tomb'+i+'hd.webp':film33+'.webp'))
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
