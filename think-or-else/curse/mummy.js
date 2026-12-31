import * as T from '../crash/assets/three.js'
import {group,oval,link,cord,star,badge,ink,cream,pink,gold,aqua} from './figures.js'
import {stage} from '../crash/viewer.js'
const tau=2*Math.PI,{sin,cos}=Math,sat=v=>Math.max(0,Math.min(1,v))
const linen='#ffe3a5',shadow='#d58b48',plum='#451e59'
// An open helix. As cloth comes off the cheek, its free end curls and whips away.
function strip(p,y,width,rx,rz,slope,c){
 const count=84,g=new T.BufferGeometry(),xyz=new T.BufferAttribute(new Float32Array((count+1)*6),3),indices=[]
 for(let i=0;i<count;i++){const k=i*2;indices.push(k,k+2,k+1,k+2,k+3,k+1)}
 g.setAttribute('position',xyz);g.setIndex(indices)
 const m=new T.Mesh(g,new T.MeshToonMaterial({color:c,side:T.DoubleSide}))
 m.frustumCulled=false;p.add(m)
 function shape(u){
  m.visible=u<1
  if(!m.visible)return
  for(let j=0;j<=count;j++){
   const f=j/count,t=(f-.5)*tau*1.06,loose=sat((u-.95*(1-f))*2)
   const x=rx*sin(t)+loose*(2+u*1.7)+.17*loose*cos(t*5)
   const z=rz*cos(t)+loose*(.26+.42*sin(t*2))
   const h=y+slope*sin(t)+.056*f+loose*(.6*sin(t*2-u*8)+u*1.74)
   for(let i=0;i<2;i++)xyz.setXYZ(j*2+i,x,h+(i-.5)*width,z+i*.005)
  }
  xyz.needsUpdate=true;g.computeVertexNormals()
 }
 shape(0);return shape
}
function actor(){
 const root=new T.Group(),body=group(root),head=group(body,0,2.38,0)
 root.add(new T.HemisphereLight(0xfff1ce,0x9575ff,1.94))
 const key=new T.DirectionalLight(0xfff2cb,2.34);key.position.set(-4,5,6);root.add(key)
 const eyes=[],arms=[],brows=[],ribbons=[],stars=[]
 oval(body,plum,0,1.03,0,.69,.85,.52)
 for(let k=0;k<6;k++)strip(body,.46+k*.213,.229,.55+.14*sin(k*.62),.45+.093*sin(k*.62),.078*(k%2?1:-1),k%3?linen:cream)
 oval(head,plum,0,0,0,1.06,1.05,.86)
 for(const s of [-1,1]){
  oval(body,shadow,s*.37,.214,.085,.32,.21,.43)
  oval(body,linen,s*.37,.25,.16,.326,.184,.44)
  const arm=group(body,s*.61,1.37,0);arms.push(arm)
  link(arm,linen,.19,[0,0,0],[s*.32,-.67,0])
  oval(arm,cream,s*.14,-.31,.01,.22,.113,.21).rotation.z=s*.42
  oval(arm,plum,s*.34,-.74,0,.215,.24,.25)
  oval(arm,plum,s*.19,-.67,.14,.11)
  const eye=group(head,s*.431,.071,.79);eyes.push(eye)
  oval(eye,'#fffefa',0,0,0,.393,.44,.18)
  oval(eye,ink,-s*.056,.016,.13,.188,.241,.107)
  oval(eye,aqua,-s*.06,-.087,.216,.107,.086,.023,false)
  oval(eye,cream,-s*.107,.11,.23,.063,.067,.02,false)
  const brow=oval(head,ink,s*.47,.54,.93,.286,.067,.06);brows.push(brow)
  oval(head,pink,s*.77,-.267,.61,.127,.068,.06)
  for(let k=0;k<3;k++)stars.push(star(root,k%2?gold:aqua,0,0,0,.135+.069*k))
 }
 const mouth=group(head,0,-.48,.81)
 oval(mouth,ink,0,0,0,.27,.206,.062)
 oval(mouth,pink,0,-.08,.069,.168,.086,.022,false)
 for(let i=0;i<4;i++)strip(head,.39+i*.181,.211,1.041-i*i*.047,.872-i*i*.038,i%2?.125:-.146,i%2?cream:linen)
 oval(head,linen,0,.95,0,.64,.177,.59)
 for(let i=0;i<3;i++)ribbons.push(strip(head,-.85+.21*i,.226,.71+.155*i,.657+.106*i,i%2?-.091:.072,i===1?cream:linen))
 badge(head,gold,0,.723,.893,[[0,.36],[.25,0],[0,-.27],[-.25,0]],.049)
 oval(head,aqua,0,.755,.968,.102,.146,.054)
 return (t,loss,win,aside)=>{
  const wave=sin(Math.PI*t)
  body.position.y=win?.47*wave:.17*wave
  body.rotation.y=aside?-.26:.29*sin(t*7)*wave
  head.rotation.z=aside?-.14:wave*(win?.26:-.39)*sin(t*8)
  head.rotation.x=win?-.09:.11*wave
  eyes.forEach((e,j)=>{e.scale.y=win&&t>.53?.34:1+.19*wave;e.rotation.z=(j?1:-1)*wave*.18})
  brows.forEach((e,j)=>e.rotation.z=(j?1:-1)*(.41*loss+.09))
  arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(.11+wave*(win?2.74:2.13)+.16*sin(22*t)*wave))
  mouth.scale.y=win?1.2:.6+.47*wave
  ribbons.forEach((f,i)=>f(sat(loss*1.46-.23*i)))
  stars.forEach((o,j)=>{o.visible=win&&!aside;o.position.set((j<3?-1:1)*(1.09+wave*.51),1.3+.7*(j%3)+t,0);o.rotation.z=t*6+j;o.scale.setScalar(wave)})
  return root
 }
}
function sand(el){
 const c=el.getContext('2d')
 function draw(u){
  if(u<=0||u>=1){el.hidden=true;return}
  el.hidden=false
  const w=el.width=800,h=el.height=Math.max(280,Math.round(w*innerHeight/innerWidth))
  const r=Math.hypot(w,h)*.68*sat(u*2.52),drop=h*1.7*sat((u-.55)/.45)**1.72
  c.translate(w*.53,h*.46+drop)
  const grad=c.createRadialGradient(-32,-59,0,0,0,Math.max(60,r))
  grad.addColorStop(0,'#fff6b1');grad.addColorStop(.54,'#ffc03b');grad.addColorStop(1,'#ae4811')
  c.fillStyle=grad;c.beginPath()
  for(let j=0;j<149;j++){
   const t=tau*j/148,k=r*(1+.079*sin(t*19+3*u)+.055*cos(29*t))
   c.lineTo(k*sin(t),k*cos(t))
  }
  c.closePath();c.fill()
  for(let j=0;j<2200;j++){
   const k=r*(.061+1.21*Math.sqrt((j*7919%2201)/2201)),t=j*2.37+u*.41
   c.fillStyle=['#ffea86af','#ff932ccc','#ac4727ab','#fffbc3b0'][j%4]
   c.fillRect(k*sin(t),k*cos(t)+u*u*(j%39),1+j%5,1+j%3)
  }
 }
 return draw
}
export function mummy(tone){
 const el=document.createElement('div')
 document.body.append(el);el.id='mummy';el.hidden=true
 el.innerHTML='<div></div><b></b><canvas hidden></canvas>'
 const host=el.firstChild,label=el.children[1],dust=sand(el.lastChild),display=stage()
 const slow=matchMedia('(prefers-reduced-motion:reduce)').matches
 let busy=false,pose,epoch=0
 function stop(){epoch++;busy=false;display.stop();el.hidden=true;dust(0)}
 function restore(q){
  stop();if(!q.attempts)return
  el.hidden=false;el.className='aside';label.textContent=''
  pose??=actor();display.show(host,pose(0,1,false,true),4.24,1.84,()=> 'hold')
 }
 function play(q,win,cb){
  stop();busy=true;const id=epoch
  const ms=slow?740:win?1440:q.attempts===1?2330:1450
  el.className='';el.hidden=false
  label.textContent=win?'All wrapped up!':['My good linens!','A loose end!','I’m on a roll!'][(q.attempts-1)%3]
  pose??=actor()
  ;(win?[392,494,587,784]:[350,256,170]).forEach((n,i)=>tone(n,.21,.083,i*.11))
  let start
  display.show(host,pose(0,win?1:0,win,false),4.49,1.96,()=>{
   const now=performance.now();start??=now
   const u=sat((now-start)/ms),v=slow?(u>.46?1:0):sat((u-.1)/.42)
   pose(slow?0:u,win?1-v:v,win,false)
   if(!win&&!slow)dust((u-.51)/.49)
   if(u===1){
    requestAnimationFrame(()=>{if(id!==epoch)return;win?stop():restore(q);cb?.()})
    return 'hold'
   }
  })
 }
 return {get busy(){return busy},stop,restore,miss:(q,cb)=>play(q,false,cb),correct(q){stop();if(q.attempts>1)play(q,true)}}
}
