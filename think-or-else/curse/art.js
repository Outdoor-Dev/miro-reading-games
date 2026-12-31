import * as T from '../crash/assets/three.js'
export const pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos
export const gold=0xffb632,blue=0x164784,teal=0x008c98,gem='!#54fff2',light='!#fff1a2',rock=0xcc7950,sand=0xffbf73,dark=0x39203e
export const group=(p,x=0,y=0,z=0)=>{const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const geo=new Map(),mats=new Map()
function shape(p,key,make,c,x,y,z,w=1,h=1,d=1){
 if(!geo.has(key))geo.set(key,make())
 if(!c.isMaterial&&!mats.has(c))mats.set(c,typeof c==='string'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:c===gold?.32:.88,metalness:c===gold?.27:0,flatShading:true}))
 const o=new T.Mesh(geo.get(key),c.isMaterial?c:mats.get(c));p.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o
}
export const box=(p,c,x,y,z,w,h,d)=>shape(p,'b',()=>new T.BoxGeometry(),c,x,y,z,w,h,d)
export const ball=(p,c,x,y,z,w,h=w,d=w)=>shape(p,'o',()=>new T.SphereGeometry(1,14,10),c,x,y,z,w,h,d)
export const drum=(p,c,x,y,z,r,h,t=1,n=12)=>shape(p,'d'+t+'-'+n,()=>new T.CylinderGeometry(t,1,1,n),c,x,y,z,r,h,r)
export const hoop=(p,c,x,y,z,r,b=.065)=>shape(p,'h'+b,()=>new T.TorusGeometry(1,b,7,40),c,x,y,z,r,r,r)
export const shard=(p,c,x,y,z,r,h)=>shape(p,'s',()=>new T.OctahedronGeometry(),c,x,y,z,r,h,r)
export function bar(p,c,a,b,r){
 const v=new T.Vector3(...a),end=new T.Vector3(...b),diff=end.clone().sub(v),o=drum(p,c,...v.lerp(end,.5).toArray(),r,diff.length(),1,7)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),diff.normalize());return o
}
export function batch(p){
 p.updateMatrixWorld(true)
 const all=new Map(),inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh){const key=o.material.id+'-'+o.geometry.id;if(!all.has(key))all.set(key,[]);all.get(key).push(o)}})
 for(const list of all.values()){
 if(list.length<3)continue
 const m=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((o,i)=>{m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));o.removeFromParent()})
 p.add(m)
 }
}
export function sky(scene,level,action=false){
 const night=level>=2
 const top=[0x1c7ac9,0x1266bf,0x17144e,0x1a1344][level],bottom=[0xffc581,0xffdfad,0x5389ad,0x9c516e][level]
 scene.fog=new T.FogExp2(action&&level===0?0xe09758:bottom,night?.014:.011)
 const sky=new T.Mesh(new T.SphereGeometry(230,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{hi:{value:new T.Color(top)},lo:{value:new T.Color(bottom)},outside:{value:night?0:1}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;uniform vec3 hi,lo;uniform float outside;
 void main(){vec3 n=normalize(v);float t=pow(clamp(n.y*1.48,0.,1.),.55);float d=distance(n,normalize(vec3(-.43,.36,-1.)));vec3 sky=mix(lo,hi,t);
 sky+=vec3(1.,.76,.32)*outside*(.55*exp(-5.*d)+1.4*(1.-smoothstep(.082,.084,d)));
 gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`}))
 sky.renderOrder=-2;scene.add(sky)
 scene.add(new T.HemisphereLight(night?0x96f1ff:0xfffaff,night?0x9e4baf:0xf09274,night?1.65:1.84))
 const sun=new T.DirectionalLight(night?0xffd084:0xffecd3,night?2.5:2.2);sun.position.set(-13,18,7);scene.add(sun)
 const rim=new T.DirectionalLight(night?0x32faff:0x9cdcff,1.65);rim.position.set(4,5,-7);scene.add(rim)
 return sky
}
export function pillar(p,x,y,z,h=9,c=sand){
 const a=group(p,x,y,z);a.scale.setScalar(h/9)
 for(const [r,yy,d,t,color] of [[1.38,.25,.5,1,rock],[1.23,.62,.25,1,gold],[1,.94,.4,.89,blue],[.89,4.2,6.2,.78,c],[.72,7.63,1,1.6,teal],[1.2,8.23,.22,1,gold],[1.23,8.55,.41,1,blue]])drum(a,color,0,yy,0,r,d,t,16)
 for(const yy of [1.3,1.65,6.3,6.55,6.98])drum(a,yy===1.65||yy===6.55?blue:gold,0,yy,0,yy<3?.92:.79,.16)
 for(let i=0;i<8;i++){
 const g=group(a);g.rotation.y=i*pi/4
 shard(g,gold,0,7.66,.94,.15,.62)
 box(g,rock,0,4,.804,.31,3.95,.07)
 for(let j=0;j<4;j++){
 const t=group(g,0,2.75+j*.84,.85)
 box(t,j%2?blue:gold,0,0,0,.14,.48,.065).rotation.z=j%2?.68:0
 box(t,blue,0,.16,0,.34,.073,.06)
 }
 }
 box(a,c,0,8.89,0,2.68,.48,2.68)
 return a
}
export function frieze(p,x,y,z,w){
 box(p,blue,x,y,z,w,1.04,.54)
 for(const side of [-1,1])box(p,gold,x,y+side*.49,z,w,.12,.64)
 for(let i=0;i<Math.floor(w);i++){
 const a=x-(Math.floor(w)-1)/2+i
 box(p,i%2?teal:gold,a,y,z+.3,.51,.51,.1).rotation.z=pi/4
 box(p,i%2?gold:dark,a,y,z+.36,.2,.2,.06).rotation.z=pi/4
 }
}
export function palm(p,x,y,z,size=1){
 const a=group(p,x,y,z);a.scale.setScalar(size);a.rotation.y=x
 for(let n=0;n<10;n++)drum(a,n%2?0x924832:0xab6043,.5*sin(n*.22),n*.55,z*0,.33-n*.011,.64,.74,8).rotation.z=-.18*cos(n*.22)
 for(let n=0;n<12;n++){
 const leaf=group(a,.42,5.42,0);leaf.rotation.y=n*2.4;leaf.rotation.z=n%2?.35:-.09
 for(let j=0;j<5;j++){
 const k=j*.61+.27,slab=shard(leaf,[0x1b9574,0x89c334,0x00876c,0x387c36][n%4],k,1.3*k-.47*k*k,0,.4,.61)
 slab.rotation.z=-pi/2+Math.atan(1.3-.94*k);slab.scale.x=.135;slab.scale.z=.75-.084*j
 }}
 for(let n=0;n<4;n++)ball(a,rock,.47+.31*cos(n*2),5.1,.3*sin(n*2),.23)
}
export function jackal(p,x,y,z,h=9,boss=false){
 const root=group(p,x,y,z);root.scale.setScalar(h/10)
 const armor=boss?0x22315b:0x344372
 for(const s of [-1,1]){
 box(root,armor,s*.67,1.7,0,.96,3.4,1.12);box(root,gold,s*.67,.38,.25,1.14,.61,1.88)
 drum(root,gold,s*.67,1.35,0,.73,.29)
 }
 drum(root,blue,0,3.18,0,1.96,1.9,.54,8)
 drum(root,gold,0,2.36,0,1.95,.2,.94,8)
 const torso=group(root,0,3.8,0)
 drum(torso,armor,0,1.03,0,1.05,2.43,1.82,8)
 for(let j=0;j<4;j++)drum(torso,[gold,teal,gold,blue][j],0,1.58+j*.21,0,1.84-j*.05,.24,.99,16)
 const head=group(torso,0,3.66,0)
 drum(head,armor,0,0,0,1.48,2.51,.72,8)
 box(head,dark,0,-.34,1.26,1.41,.94,1.99)
 box(head,0x151128,0,-.12,2.2,1.12,.61,.51)
 box(head,gold,0,-.64,2,.93,.11,.65)
 const arms=[],eyes=[]
 for(const s of [-1,1]){
 const ear=group(head,s*.85,1,0);ear.rotation.z=-s*.16
 drum(ear,armor,0,.79,0,.59,2.9,.055,4)
 shard(ear,gold,0,.66,.32,.24,1.25)
 eyes.push(ball(head,gem,s*.74,.28,1.15,.39,.14,.24));eyes.at(-1).rotation.z=s*.27
 for(let i=0;i<8;i++)box(head,i%2?gold:blue,s*(1.12+.054*i),.43-i*.32,.23,.5,.33,1.68)
 const arm=group(torso,s*1.96,1.96,0);arms.push(arm)
 ball(arm,gold,0,0,0,.91);drum(arm,armor,0,-1.44,0,.57,2.84)
 for(const k of [.71,2.15,2.46])drum(arm,gold,0,-k,0,.68,.22)
 ball(arm,armor,0,-3,.22,.64,.72,.71)
 }
 drum(head,gold,0,.68,0,1.32,.29)
 shard(head,gem,0,.7,1.33,.22,.43)
 shard(torso,gem,0,1.66,1.83,.48,.65)
 return {root,torso,head,arms,eyes}
}
export function winged(p,x,y,z,size){
 const g=group(p,x,y,z);g.scale.setScalar(size)
 for(const s of [-1,1])for(let j=0;j<7;j++){
 const a=group(g);a.rotation.z=s*(.09+j*.083)
 box(a,[gold,teal,blue][j%3],s*(2.3+.18*j),0,0,3.2+.32*j,.3,.22)
 }
 drum(g,gold,0,0,.14,1.16,.33,1,24).rotation.x=pi/2
 ball(g,0xf25622,0,0,.45,.82,.82,.24);hoop(g,light,0,0,.59,.92)
 return g
}
export function pyramid(p,x,y,z,h){
 const a=group(p,x,y,z)
 drum(a,sand,0,h*.5,0,h*1.12,h,0,4).rotation.y=pi/4
 for(let j=0;j<15;j++){
 const w=1-j/15
 drum(a,0xdf9255,0,j*h/15,0,h*1.12*w,.19,1,4).rotation.y=pi/4
 }
 drum(a,gold,0,h*.95,0,h*.115,h*.103,0,4).rotation.y=pi/4
 return a
}
export function water(p,x,y,z,w,d){
 box(p,0x10afbc,x,y,z,w,.3,d)
 for(let j=0;j<58;j++)box(p,j%4?0x67ebd8:gem,x+sin(j*157)*w*.456,y+.16,z+cos(j*32)*d*.486,w*.077,.018,.082)
}
export function panorama(scene,stat,level,length,action=false){
 const bg=sky(scene,level,action),deep=level>1,rnd=(()=>{let m=418;return()=>((m=m*16807%2147483647)/2147483647)})()
 for(let i=0;i<68;i++){
 const x=(i%2?1:-1)*(25+rnd()*63),z=30-rnd()*(length+100),h=4+rnd()*23
 const c=deep?[0x404382,0x382456,0x296387][i%3]:[0xcc6e45,0xc75b36,0xd58a5d][i%3]
 drum(stat,c,x,h*.4-4,z,7+rnd()*8,h,.61,7)
 drum(stat,deep?blue:sand,x,h*.9-4,z,7,.8,.92,7)
 if(deep){
 drum(stat,c,x*.8,27,z,9,17,1.8,6)
 for(let n=0;n<4;n++)shard(stat,n%2?0x1ce7ca:0xae90ff,x*.7,2,z+n*1.6,1.4,3+5*rnd()).rotation.z=rnd()-.5
 }
 }
 if(!deep)for(const [x,z,h] of [[-36,-23,29],[42,-40,23],[-13,58,28],[18,-length-35,32]])pyramid(stat,x,-2,z,h)
 if(deep){
 for(let i=0;i<35;i++){
 const a=i*2.4
 drum(stat,0x29235a,sin(a)*i,30,cos(a)*i-length/2,1.2,5+rnd()*12,3,7)
 }
 }
 for(let i=0;i<56;i++){
 const x=(i%2?1:-1)*(13+rnd()*12),z=20-rnd()*(length+36)
 if(!deep||i%3===1)palm(stat,x,-1,z,.6+rnd()*.85)
 for(let j=0;j<7;j++)shard(stat,j%2?0x13ac75:0x72cd53,x+sin(j),0,z+cos(j),.38,.8+rnd()).rotation.z=sin(j)
 }
 const dots=new T.BufferGeometry(),a=[]
 for(let j=0;j<490;j++)a.push(rnd()*64-32,rnd()*24,rnd()*(length+26)-length-10)
 dots.setAttribute('position',new T.Float32BufferAttribute(a,3))
 const dust=new T.Points(dots,new T.PointsMaterial({size:deep?.11:.068,color:deep?0x75ffff:0xffec9d,transparent:true,opacity:.8}));scene.add(dust)
 return (time,cam)=>{dust.position.set(sin(time*.36)*3,sin(time*.74)*.66,cos(time*.4));bg.position.copy(cam.position)}
}
export function gate(p,z,y,c=sand){
 for(const s of [-1,1]){
 const a=group(p,s*6,y,z)
 box(a,c,0,5,0,6,10,3)
 for(let k=0;k<5;k++)box(a,rock,0,.7+k*1.95,1.52,5.94,.065,.08)
 pillar(a,0,0,2,9.76)
 box(a,gold,-s*2.85,5,1.53,.35,10,.25)
 }
 box(p,c,0,y+9.3,z,19,2.3,4);frieze(p,0,y+10,z+2,19);winged(p,0,y+8.76,z+2,.78)
}
export function release(scene){
 scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isPoints||o.material?.isShaderMaterial){o.geometry.dispose();o.material.dispose()}})
 scene.clear()
}
