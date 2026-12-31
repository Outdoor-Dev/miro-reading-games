// Original Egyptian panels and cast poses. The intro uses the same four
// three-second cuts, highlighted lyric pairs and final cover as the other films.
const load=src=>{const image=new Image();image.src=src;return image}
const sets=[0,1,2,3].map(n=>load('./reel/tomb'+n+'hd.webp'))
const crew=[0,1,2,3,4,5].map(n=>load('../actor'+n+'.webp'))
const sunrise=load('../egypt.webp')
const lyrics=[
 ['Big ideas,','bad decisions.',1.36],
 ['Three weird brains','on secret missions.',4.31],
 ['Crack the code,','steal the show.',7.36],
 ['Ready, set,','let’s go!',10.12]
]
const sat=t=>Math.min(1,Math.max(t,0)),ease=t=>1-(1-sat(t))**3
const ink='#100622',lemon='#fff050',cyan='#65fff3',pink='#ff3d92'
export function comicReel(canvas,still){
 const c=canvas.getContext('2d'),pi=Math.PI
 function picture(img,x,y,w,h,r=0){
  if(!img?.naturalWidth)return
  c.save();c.translate(x,y);c.rotate(r)
  c.drawImage(img,-w/2,-h/2,w,h);c.restore()
 }
 function pose(i,x,y,size,r=0){
  const a=crew[i]
  if(a?.naturalWidth)picture(a,x,y,size,size*a.naturalHeight/a.naturalWidth,r)
 }
 function word(str,x,y,size,col='white',r=0,border=10){
  c.save();c.translate(x,y);c.rotate(r);c.transform(1,0,-.105,1,0,0)
  c.font=size+'px Title';c.lineJoin='round';c.lineWidth=border;c.strokeStyle=ink;c.fillStyle=col
  c.strokeText(str,0,0);c.fillText(str,0,0);c.restore()
 }
 function sparks(x,y,u){
  if(u<=0||u>=1)return
  c.save();c.globalAlpha=sat(2-2*u)
  for(let i=0;i<36;i++){
   const a=i*2.4,r=(60+u*360)*(1+.12*(i%5))
   c.save();c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.64);c.rotate(a)
   c.fillStyle=[pink,lemon,'white',cyan][i%4];c.fillRect(0,0,4+46*(1-u),3+i%7);c.restore()
  }
  c.restore()
 }
 function disk(x,y,r,t){
  c.save();c.translate(x,y);c.rotate(t)
  for(let j=0;j<24;j++){
   c.rotate(pi/12);c.fillStyle=j%3?cyan:lemon
   c.fillRect(-3,-r-9,6,j%3?14:32)
  }
  c.strokeStyle=cyan;c.lineWidth=4;c.beginPath();c.arc(0,0,r,0,pi*2);c.stroke()
  c.restore()
 }
 function draw(t,end=false){
  const n=end?5:Math.min(4,Math.floor(t/3)),u=still?.67:sat((t-n*3)/3)
  const entry=still?1:ease(u*5),bob=still?0:Math.sin(u*7)*13
  const h=n<4?606:720
  c.fillStyle='#0a071b';c.fillRect(0,0,1280,720)
  c.textAlign='center';c.textBaseline='middle'
  c.save();c.beginPath();c.rect(0,0,1280,h);c.clip()
  const zoom=1+u*.083
  picture(end?sunrise:sets[n%4],640,h*.5,1280*zoom,720*zoom)
  if(n===0){
   // A scanner wakes up the gate. Squirrel springs back on the drum hit.
   const pop=ease((u-.43)*5)
   pose(1,288+50*u,389+bob,408,-.11)
   disk(646,352,60+pop*73,3*u)
   pose(pop?5:2,895+139*pop,362-38*pop+bob,383+pop*45,.18*pop)
   sparks(645,352,(u-.43)*1.6)
   word(pop?'KRAK!':'DO NOT TOUCH',645,101,pop?110:69,pop?pink:lemon,-.055)
  }else if(n===1){
   pose(4,60+320*u,375+bob,285,-.26)
   pose(3,280+762*u,335-155*Math.sin(pi*u),378,.07)
   pose(5,978+110*u,408+bob,290,.18)
   sparks(937,506,u)
   word('SPLASH!',736,495,76,cyan,-.12)
  }else if(n===2){
   disk(643,281,185+25*u,-2*u)
   pose(1,200+99*entry,355+bob,423,.08)
   if(u>.43){sparks(650,279,(u-.43)*1.6);word('CLICK!',917,186,104,lemon,.13)}
  }else if(n===3){
   disk(766,250,185,5*u)
   pose(0,185+350*u,335+bob,379,-.24)
   pose(4,797+180*u,374-bob,342,-.36)
   pose(5,1172-174*u,112+165*u,245,.25)
   word('WHOOOSH!',497,503,86,cyan,-.075)
  }else{
   const veil=c.createLinearGradient(0,0,0,410)
   veil.addColorStop(0,'#100728df');veil.addColorStop(1,'#2c0b3815');c.fillStyle=veil;c.fillRect(0,0,1280,720)
   sparks(647,380,u)
   pose(0,307,496+bob+225*(1-entry),427,-.035)
   pose(2,965,509-bob+225*(1-entry),426,.055)
   pose(1,635,478+160*(1-entry),443)
   if(end)word('THE CURSE IS BROKEN!',640,106,98,lemon,-.03,16)
   else{
    const words=['THINK','OR','ELSE!'],colors=['white',lemon,pink]
    c.font='124px Title'
    const widths=words.map(w=>c.measureText(w).width)
    let left=640-(widths.reduce((a,b)=>a+b)+42)/2
    for(let i=0;i<3;i++){
     word(words[i],left+widths[i]/2,99,124,colors[i],0,17)
     left+=widths[i]+21
    }
    word('PHARAOH’S CURSE',640,196,58,lemon,0,9)
   }
  }
  c.restore()
  if(n<4){
   const [first,second,beat]=lyrics[n],a=first.toUpperCase(),b=second.toUpperCase()
   c.font='54px Title'
   const w=c.measureText(a).width,v=c.measureText(b).width
   word(a,640-v/2-8,661,54,t<beat?lemon:'white',0,3)
   word(b,640+w/2+8,661,54,t>=beat?lemon:'white',0,3)
  }
 }
 return {draw}
}
