import * as T from '../crash/assets/three.js'
import {pi,tau,cos,sin,group,box,ball,shard,hoop,drum,bar,batch,gem,light} from './art.js'
import {lapis,turq,clay} from './treasury.js'
export const sides=[-1,1],sat=x=>Math.max(0,Math.min(1,x))
export function tools(shop){
 const {au,ink,jade,band,relief,stone,tile,plate,rand,geometry,mesh,pigment}=shop
 function wheel(p,x,y,z,r,teeth=16){
  const g=group(p,x,y,z);g.scale.setScalar(r)
  hoop(g,au,0,0,0,.89,.12)
  hoop(g,jade,0,0,.05,.73,.055)
  drum(g,ink,0,0,0,.32,.33,1,12).rotation.x=pi/2
  shard(g,gem,0,0,.18,.15,.18)
  for(let i=0;i<teeth;i++){
   const a=group(g);a.rotation.z=tau*i/teeth
   box(a,au,0,.999,0,2.8/teeth,.23,.19)
   if(i%2===0)box(a,i%4?au:jade,0,.46,0,.113,.63,.14)
   if(i%4===0)shard(a,lapis,0,.9,.118,.066,.1)
  }
  batch(g);return g
 }
 function arch(p,x,y,z,width,h,depth=1.2){
  const a=group(p,x,y,z),r=width/2
  for(const s of sides){
   box(a,stone,s*(r+.53),h/2,0,1.06,h,depth)
   box(a,relief,s*(r+.53),h/2,depth*.5,.84,h-.23,.065)
   for(const b of [.23,h-.22])box(a,ink,s*(r+.53),b,0,1.36,.44,depth+.22)
  }
  for(let j=0;j<17;j++){
   const b=group(a,0,h,0);b.rotation.z=pi*((j+.5)/17-.5)
   box(b,j===8?au:j%2?stone:tile,0,r+.62,0,(r+.68)*.188,j===8?1.66:1.2,depth)
   box(b,j%2?jade:lapis,0,r+.28,depth*.5,(r+.3)*.18,.4,.12)
   shard(b,au,0,r+.28,depth*.5+.05,.125,.15)
  }
  return a
 }
 function paving(p,x,y,z,w,l,c=tile){
  const n=Math.ceil(w/2.3),m=Math.ceil(l/2.3)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)box(p,c,x+w*((i+.5)/n-.5),y-.21,z+l*((j+.5)/m-.5),w/n,.42,l/m)
 }
 function tower(p,x,y,z,r,h){
  const a=group(p,x,y,z)
  drum(a,0x5f446e,0,h/2,0,r,h,.88,10)
  for(let j=0;j<h-1;j+=3.2){
   drum(a,ink,0,j,0,r*1.13,.61,1,10);drum(a,au,0,j+.33,0,r*1.11,.17,1,10)
   for(let k=0;k<10;k++){
    const v=group(a);v.rotation.y=tau*(k+.5)/10
    box(v,k%3?light:gem,0,j+1.49,r*.94,r*.22,1.37,.28)
    drum(v,stone,r*.28,j+1.56,r*.9,.16,2.7)
   }
  }
  drum(a,au,0,h,0,r*1.15,.44,1,14)
  ball(a,jade,0,h+.2,0,r*.96,r*.86,r*.96)
  drum(a,au,0,h+.4,0,r,.36)
  shard(a,light,0,h+r,0,.23,1.5)
  return a
 }
 function cavern(p,len){
  for(let j=0;j<48;j++){
   const s=j%2?1:-1,d=rand()*(len+32)-14,h=rand()*17
   const a=group(p,s*(23+rand()*16),26,-d)
   drum(a,0x352357,0,6,0,8,13,1.25,7)
   drum(a,0x503672,0,-h*.5,0,1,h+4,5,7)
   for(let n=0;n<3;n++)shard(a,n%2?0xa768ea:turq,s*n,-h*.85,2,1.25,3+rand()*3)
  }
 }
 function falls(scene,x,y,z,w,h){
  const a=group(scene,x,y,z)
  const m=shop.own(new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{clock:{value:0}},
   vertexShader:`varying vec2 v; void main(){v=uv;vec3 p=position;p.z+=.25*(1.-uv.y)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec2 v;uniform float clock;void main(){
   float t=clock;float u=v.x*83.+sin(v.y*15.+t)*.44;float k=sin(u)*.21+sin(u*.39)*.2+sin(u*1.42+v.y*8.+t*7.)*.19;
   float w=smoothstep(-.1,.56,k+.24*sin(30.*v.y+u*.4+t*9.))+pow(1.-v.y,7.);
   gl_FragColor=vec4(mix(vec3(.01,.29,.55),vec3(.65,1.,.97),w),.61+.34*w);
   #include <colorspace_fragment>
   }`}))
  const sheet=mesh(a,geometry('fall',()=>new T.PlaneGeometry(1,1,4,18)),m,0,h/2,0)
  sheet.scale.set(w,h,5)
  const foam=group(a,0,0,1.25)
  for(let j=0;j<29;j++)ball(foam,j%3?gem:light,w*(rand()-.5),rand()*.48,rand(),.43,.15+.31*rand(),.44)
  batch(foam)
  return (t,u=1)=>{a.visible=u>.02;a.scale.x=Math.max(.01,u);m.uniforms.clock.value=t;foam.scale.y=1+.29*sin(6*t+x)}
 }
 function beacon(p,x,y,z){
  const a=group(p,x,y,z)
  for(let i=0;i<4;i++)drum(a,[ink,au,jade,ink][i],0,i*.21,0,.57-.06*i,.21)
  ball(a,light,0,1.02,0,.28,.52,.28)
  for(let j=0;j<5;j++)bar(a,au,[0,.64,0],[.42*sin(j*1.257),1.43,.42*cos(j*1.257)],.052)
  return a
 }
 return {wheel,arch,paving,tower,cavern,falls,beacon}
}
