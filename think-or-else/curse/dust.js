import * as T from '../crash/assets/three.js'
import {pi,sin,cos,group,box,ball,drum,bar,shard,frieze,winged,batch,gold,blue,teal,gem,light,sand,rock,dark} from './art.js'
import {crewFigure} from './figures.js'
let fog
function gust(){
 if(fog)return fog
 const n=64,rgba=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){
  const u=(i%n-32)/32,v=(Math.floor(i/n)-32)/32
  rgba.set([255,255,255,255*Math.max(0,1-u*u-v*v)**2],4*i)
 }
 const tex=new T.DataTexture(rgba,n,n);tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 return fog=new T.SpriteMaterial({color:0xffb453,map:tex,transparent:true,opacity:.65,depthWrite:false})
}
function veil(p,x,y,z,w,h){
 const v=new T.Sprite(gust());v.scale.set(w,h,1);v.position.set(x,y,z);p.add(v);return v
}
export function deck(p,d){
 for(const side of [-1,1]){
  box(p,blue,3.41*side,.004,0,.52,.04,d)
  for(let j=0;j<12;j++){
   box(p,j%2?teal:gold,3.41*side,.031,((j+.5)/12-.5)*d,.29,.04,.29).rotation.y=pi/4
   box(p,0x945131,side*1.44,.003,(j/12-.5)*d,3,.011,.028).rotation.y=.013*cos(j*13)
  }
  for(let j=0;j<6;j++){
   const z=(j/6-.46)*d
   box(p,0x854623,side*(.42+.41*sin(j*14)),.006,z,.028,.013,d/6).rotation.y=.16*sin(j)
   if(j%2)bar(p,0xab622c,[side*3,0,z],[side*2.28,.017,z-.33],.023)
  }
  for(let j=0;j<3;j++){
   const z=(j-1)*(d/2-.36)
   drum(p,dark,3.77*side,.39,z,.17,1.02,.81,8)
   drum(p,gold,3.77*side,.88,z,.22,.22);shard(p,gem,3.77*side,1.13,z,.18,.28)
   if(j){
    const l=d/2-.36
    for(let k=0;k<6;k++)bar(p,0x702e28,[3.77*side,.81-.31*sin(k*pi/6),z-l*k/6],[3.77*side,.81-.31*sin((k+1)*pi/6),z-l*(k+1)/6],.05)
   }
  }
  for(let j=0;j<2;j++)box(p,teal,side*.55,.045,-d/2+1.15+j*.57,1.32,.033,.21).rotation.y=-side*.56
 }
 box(p,gold,0,.02,-d/2+.11,7.9,.09,.22)
 for(let j=-6;j<7;j++)box(p,dark,j*.55,.045,-d/2+.193,.23,.049,.24).rotation.y=.5
}
export function ravine(scene,stat,fx){
 // The ravine, towers and the suspension anchors never inherit a deck transform.
 const gusts=[],pennants=[]
 for(const s of [-1,1]){
  for(const d of [6,22,38,59]){
   const p=group(stat,s*6.74,-6,-d)
   for(let k=0;k<7;k++){
    box(p,k%2?0xbb5f38:0x9a4335,0,k*1.74,0,4.42-.26*k,1.68,4.4-.28*k)
    box(p,0xd57e3b,0,k*1.74+.74,0,4.62-.26*k,.215,4.7-.28*k)
   }
   box(p,blue,0,11.46,0,2.84,.5,3)
   box(p,gold,0,11.76,0,2.97,.13,3.13)
   drum(p,sand,0,13.74,0,1.93,4,.6,4).rotation.y=pi/4
   drum(p,gold,0,16.55,0,1.2,1.7,0,4).rotation.y=pi/4
   for(let j=0;j<3;j++)shard(p,j%2?teal:blue,0,12.4+j*.99,1.27-j*.125,.32,.49)
   bar(p,dark,[-s*2,10.76,1.46],[s*2,10.76,1.46],.066)
   const b=group(scene,s*6.74,4.76,-d+1.52)
   pennants.push(b)
   for(let j=0;j<9;j++){
    const a=group(b,0,-j*.38,0)
    box(a,j===7?gold:j%2?0xb61542:0xcd2346,0,0,0,j===8?1.14:1.81,.41,.08)
    if(j>0&&j<6)box(a,gold,0,0,.045,j===3?.91:.3,.39,.03)
   }
  }
  for(let i=0;i<26;i++){
   const d=i*2.8
   const a=group(stat,s*(9.1+2*sin(i*72)),-6,-d)
   for(let k=0;k<4;k++)drum(a,k%2?0xb0482f:0xc26a3b,0,k*.77,0,3.1-k*.33,.92,.93,7).rotation.y=i*3
   gusts.push(veil(scene,9*s,-2,-d,13,6))
  }
 }
 for(const d of [22,59]){
  box(stat,rock,0,5.07,-d,13,1.63,2.64)
  frieze(stat,0,5.21,-d+1.4,13)
  winged(stat,0,5.21,-d+1.99,.65)
 }
 const wall=group(scene)
 for(let j=0;j<38;j++)veil(wall,sin(4*j)*18,1+j%8,cos(j)*1.5,17,19)
 const hero=crewFigure(fx.crew??0),body=hero.root
 for(const [key,g] of Object.entries(hero.gear))g.visible=!!fx.gear?.some(a=>a.key===key&&a.on)
 scene.add(body);body.visible=false
 const spray=group(scene)
 for(let j=0;j<18;j++)veil(spray,0,0,0,2,1)
 spray.visible=false
 let age=-1
 return {
  wind(t,d){
   wall.position.z=-d
   gusts.forEach((o,j)=>{o.position.x=9*(j<26?-1:1)+2*sin(j+t);o.position.y=-1.72+1.2*sin(1.47*t+j*27)})
   pennants.forEach((a,j)=>a.children.forEach((b,k)=>{b.position.z=k*.055*sin(j-k*.41+t*5);b.position.x=k*.035*cos(t*4-k*.3)}))
  },
  start(){age=0;fx.air(960,.68,.44,70);fx.tone(292,.21,.095);fx.tone(179,.37,.1,.16)},
  get active(){return age>=0},
  step(cam,x,z,dt,t,reset){
   age+=dt
   const k=age,drop=Math.min(4.69,.47+3.7*k*k)
   body.visible=true
   body.position.set(x,-drop,-z);body.scale.setScalar(.64)
   body.rotation.set(-.16-.34*k,-pi/2,.29*sin(8*k))
   hero.animate(t)
   hero.arms.forEach((o,i)=>o.rotation.z=(i?1:-1)*(2.29+.47*sin(k*19+i)))
   cam.position.set(x-2.96,1.16-drop*.73,-z-.16);cam.lookAt(x,1.04-drop,-z)
   if(k>.68){
    if(!spray.visible)fx.air(165,.48,.49,820)
    spray.visible=true;spray.position.set(x,-5,-z)
    spray.children.forEach((o,j)=>o.position.set(sin(j)*1.04,(k-.68)*(8+5*sin(27*j)),cos(j*5)*1.36))
   }
   if(age>=1.22){body.visible=spray.visible=false;age=-1;reset();cam.rotation.set(-.21,0,0)}
  }
 }
}
