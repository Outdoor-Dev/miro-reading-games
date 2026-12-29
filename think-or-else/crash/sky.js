import * as T from './assets/three.js'
import {mesh,canvas,place,glow,range,rand,tau} from './model.js'
function oval(c,x,y,a,b,fill,angle=0){
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,a,b,angle,0,tau);c.fill()
}
function lunar(c){
 const g=c.createRadialGradient(450,441,80,512,512,503)
 g.addColorStop(0,'#ffa1f0');g.addColorStop(.79,'#ff69df');g.addColorStop(.97,'#ffb1f6');g.addColorStop(1,'#fff9e8')
 oval(c,512,512,499,499,g);c.clip()
 for(let i=0;i<240;i++){
   const x=range(32,986),y=range(25,980),r=rand()**3*50+2
   oval(c,x,y,r*1.6,r,i%3?'#dc0ba22a':'#fffaca45',-.3)
 }
 for(let [x,y,r] of [[204,317,91],[112,431,48],[357,435,80],[702,205,132],[778,438,51],[483,763,97],[765,717,69],[281,650,26],[472,212,54],[201,721,33],[613,529,28],[470,638,19]]){
   c.save();c.translate(x,y);c.rotate(Math.atan2(y-512,x-512))
   c.scale(1-Math.hypot(x-512,y-512)*.0011,1)
   oval(c,0,0,r*1.08,r*1.08,'#fff6e0')
   oval(c,0,-r*.085,r,r,'#ea23b3')
   oval(c,r*.13,r*.04,r*.89,r*.92,'#ff54cc')
   for(let j=0;j<11;j++)oval(c,range(-r,r),range(-r,r),r*.11,2,'#ffcdf6ab',-.4)
   c.restore()
 }
 for(let i=0;i<110;i++)oval(c,rand()*1024,rand()*1024,range(6,72),range(1,3),'#fff3ff83',-.18)
 c.strokeStyle='#fffdea';c.lineWidth=21;c.beginPath();c.arc(512,512,493,0,tau);c.stroke()
}
function paint(c,w,h){
 const g=c.createLinearGradient(0,400,0,1070)
 for(const [u,color] of [[0,'#030016'],[.37,'#130042'],[.55,'#4100b0'],[.7,'#8305fe'],[.81,'#ed1fc6'],[.91,'#ff6856'],[1,'#ffb538']])g.addColorStop(u,color)
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<4200;i++){
    let x=rand()*w,y=658+Math.sin(x*.008)*113+range(-93,93)
    oval(c,x,y,range(6,60),range(2,19),i%2?'#ca0cfe08':'#6837fe0e',-.3)
 }
 for(let i=0;i<9200;i++){
    const x=rand()*w,y=rand()*990,r=.13+rand()**6*1.36
    oval(c,x,y,r,r,i%3?'#fceaff':'#85edff')
    if(i%75===0){
      c.save();c.translate(x,y)
      const flare=c.createRadialGradient(0,0,1,0,0,15)
      flare.addColorStop(0,'#fffffa');flare.addColorStop(.26,'#ffbcff80');flare.addColorStop(1,'#d540ff00')
      oval(c,0,0,15,15,flare);oval(c,0,0,1,8,'#fff');oval(c,0,0,6,.83,'#fff');c.restore()
    }
 }
 // Tapered windswept banks. Each shadow is painted over its sunset rim.
 for(let i=0;i<79;i++){
   c.save();c.translate(rand()*w,range(794,1018));c.rotate(range(-.19,-.05));c.scale(range(.38,1.44),range(.32,1.03))
   for(let [color,dy] of [['#ffa4df',4],[i%2?'#820da6':'#b811b5',0],['#440984',-6]]){
    c.fillStyle=color;c.beginPath();c.moveTo(-183,dy)
    c.lineTo(-59,-6+dy);c.quadraticCurveTo(-28,-29+dy,-8,-16+dy)
    c.bezierCurveTo(28,-61+dy,69,-39+dy,84,-12+dy)
    c.lineTo(108,-11+dy);c.lineTo(195,-5+dy);c.lineTo(31,dy+3);c.fill()
   }
   for(let j=0;j<6;j++)oval(c,range(-119,154),range(-4,12),range(12,78),range(.6,1.8),'#ff94f5aa')
   c.restore()
 }
}
export function sky(world){
 const dome=canvas(4096,2048,paint)
 mesh(world,new T.SphereGeometry(116,64,32),new T.MeshBasicMaterial({map:dome,side:T.BackSide,fog:false}))
 const orb=place(world,new T.Sprite(new T.SpriteMaterial({map:canvas(1024,1024,lunar),fog:false,depthWrite:false})),-30,24,-68)
 orb.scale.set(32,32,1);orb.renderOrder=-2
 const halo=glow(world,'#ff52dc',-30,24,-68,73,1);halo.material.fog=false;halo.renderOrder=-3
}
