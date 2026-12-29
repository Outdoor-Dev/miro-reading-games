import {midnight} from './midnight.js'
import {colony,gardens,pelagic} from './living.js'
import {T,group,random,tau,pi,sin,cos,navy,cyan,lemon,gold,coral} from './art.js'
const reefs=[0xff197e,0xff5722,0xffb203,0xc62dff,0xff3082,0x20dfb0,0x8556ff]
export function reef(A,p,x,y,z,s,seed){
 const {rock,rod,oval,drum}=A,r=random(seed+22),g=group(p,x,y,z)
 g.scale.setScalar(s);g.rotation.y=r()*tau
 for(let i=0;i<6;i++){
  const o=rock(g,[0x295486,0x4b51a0,0x237488,0x35356b,0x3c5395,0x037e91][i],r()*2-1,-.63,r()*1.8-1,.5+r(),.62+r()*.4,.6+r());o.rotation.z=r()*.45
 }
 // Staghorn branches fork into rounded, contrasting polyps.
 function branch(p,a,len,w,c,depth){
  const b=[p[0]+sin(a)*len,p[1]+cos(a)*len,p[2]+(r()-.5)*len*.71]
  rod(g,c,p,b,w,'reef',.75,6)
  if(depth){
   branch(b,a*.72+r()*.44-.22,len*.78,w*.76,c,depth-1)
   branch(b,a+(r()<.5?-1:1)*(.6+r()*.7),len*.79,w*.72,c,depth-1)
  }else oval(g,seed%2?0xffcc66:0xff91da,...b,w,w*1.4,w,'lit')
 }
 const species=seed%8
 if(species<5&&species!==1)colony(A,g,species,seed)
 else for(let i=0;i<3;i++)branch([-.7+i*.64,.04,r()*.44],i*.75-.75,.46+r()*.42,.105,reefs[seed%5],2)
 if(species>4)for(let i=0;i<8;i++){
  let a=r()*tau
  const q=group(g,cos(a)*1.26,.14,sin(a)*1.26);q.rotation.y=-a
  q.rotation.z=-.21-r()*.7
  const h=r()*.47+.28,rad=.11+r()*.1
  drum(q,reefs[(seed+3)%7],0,h*.55,0,rad,h*1.1,'reef',1.22,10)
  drum(q,0x401359,0,h*1.11,0,rad*.91,.02,'',1,10)
 }
 for(let i=0;i<12;i++){
  const a=r()*tau,l=r()*.81+.29
  const v=oval(g,[0x21cc7c,0x90e43b,0x0eb28a,0xbedf34][i%4],cos(a)*1.24,l*.63,sin(a)*1.25,.135,l,.065,'leaf')
  v.rotation.order='YXZ';v.rotation.y=-a;v.rotation.z=-r()*.6
 }
 if(species>4)for(let j=0;j<6;j++){
  const a=j*.54-1.4
  oval(g,reefs[(seed+j%2+2)%7],.34+cos(a)*.56,.15+j*.09,-1+.35*sin(a),.54,.092,.4,'reef').rotation.z=a*.14
 }
 return g
}
function swimmers(A,p,inside,level){
 const {oval,rod,animate,batch}=A,r=random(level+377)
 // School members share meshes. Local +X is the nose. Derive heading from
 // the actual trajectory, including the return sweep and vertical motion.
 function fish(species,scale){
  const g=group(p),c=[0xff9024,0xffd916,0x38daff,0xff4f8c,0x425ff9][species]
  const h=[.26,.41,.19,.3,.36][species]
  oval(g,c,0,0,0,.58,h,.184,'reef')
  for(let j=0;j<3;j++){
   let x=j*.25-.29,u=Math.sqrt(1-(x/.58)**2)
   oval(g,species%2?navy:0xfff2c2,x,0,0,.066,h*u+.017,.188*u+.007,j===1?'lit':'reef')
  }
  for(const d of [-1,1]){
   oval(g,0xffffff,.355,.056,d*.145,.088,.092,.041,'lit')
   oval(g,navy,.37,.056,d*.179,.057,.065,.022,'lit')
   oval(g,lemon,.388,.079,d*.2,.019,.022,.009,'lit')
   oval(g,c,-.08,d*h*.94,0,.18,.09,.049).rotation.z=d*.35
   oval(g,species===1?0xff9300:gold,-.01,-.06,d*.188,.17,.06,.047).rotation.z=.32
  }
  const tail=group(g,-.49,0,0)
  for(let s of [-1,1])oval(tail,c,-.126,s*.09,0,.19,.083,.057).rotation.z=-s*.65
  g.scale.setScalar(scale);return {g,tail}
 }
 const styles=[[0,9,.87],[1,9,.9],[2,14,.68],[3,8,.71],[4,8,.9],[1,10,.54]]
 const fishes=[]
 for(let [k,count,size] of styles)for(let j=0;j<count;j++){
  const {g,tail}=fish(k,size*(.7+r()*.46)),ang=styles.findIndex(v=>v[0]===k)*1.18+(size<.7?3:0)
  const phase=r()*.31+j*.088,dr=1.7*r(),yoff=r()*1.8-1
  const pos=t=>{
   const u=t*.27+phase-.42,lower=size<.6
   if(inside){
    const a=(k%2?-1:1)*u*.68+ang,d=lower?9.36:10.3+k*.43
    return [d*sin(a),(lower?.36:2.5+k*.98)+.69*yoff+.37*sin(t*1.46+phase*6),-d*cos(a)]
   }
   if(lower)return level===2?[.84*sin(u),.83+.15*sin(t+j),-10-2.18*cos(u)]:
    level===3?[4.1+1.1*sin(u),1.77+.25*sin(t+j),-13-3*cos(u)]:
    [1.2*sin(u),1.33+.34*sin(t*1.69+j),-6-4.8*cos(u)]
   if(!k)return [5.5*sin(u+level-1),6.39+yoff*.62+.45*sin(1.2*t+j),-3.6-1.22*cos(u)]
   // Keep the upper shoals off the clock plane, the wreck pulley and the arch crown.
   const z=-3-k*5-3*cos(u+ang)
   const lane=level===3&&k===1?-4.3+1.1*cos(u+ang):level===3&&k===2?z-2.4:z
   const rise=level===2&&k===1?2.1:level===1&&k===1?1.25:0
   return [7*sin(u+ang),8+rise+k*1.07+yoff+.35*sin(t+j),lane]
  }
  fishes.push({g,tail,pos,phase,k})
 }
 // Bake the shoals into dynamic instance matrices grouped by material.
 const by=new Map()
 for(const f of fishes){
  f.g.traverse(o=>{
   if(!o.isMesh)return
   const key=o.material.id+"-"+o.geometry.id
   if(!by.has(key))by.set(key,[])
   by.get(key).push(o)
  })
  f.g.removeFromParent()
 }
 for(const list of by.values()){
  const m=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);m.frustumCulled=false
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);p.add(m);list.mesh=m
 }
 let clock=0
 animate(group(p),(time,dt)=>{
  if(level!==3||A.progress>=2||time%7<4.1)clock+=dt
  for(const {g,tail,pos,phase,k} of fishes){
   const t=k<3?clock:time
   const a=pos(t),b=pos(t+.02)
   const eye=A.eye
   if(eye&&!inside){
    for(const point of [a,b]){
     const dist=Math.hypot(point[0]-eye.x,point[1]-eye.y,point[2]-eye.z)
     point[1]+=Math.max(0,2.1-dist)*.79
    }
    const d=Math.hypot(a[0]-eye.x,a[1]-eye.y,a[2]-eye.z)
    g.userData.base??=g.scale.x;g.scale.setScalar(g.userData.base)
    g.scale.multiplyScalar(Math.min(1,Math.max(0,(d-.65)/1.04)))
   }
   const [x,y,z]=b.map((v,i)=>v-a[i])
   g.position.set(...a);g.rotation.set(0,-Math.atan2(z,x),Math.atan2(y,Math.hypot(x,z)),'YXZ')
   tail.rotation.y=.58*sin(t*11+phase*14);g.updateMatrixWorld()
  }
  for(const l of by.values()){l.forEach((o,i)=>l.mesh.setMatrixAt(i,o.matrixWorld));l.mesh.instanceMatrix.needsUpdate=true}
 })
 // A spotted eagle ray banks past the glass, with independently waving wings.
 const ray=group(p)
 oval(ray,0x192876,0,0,0,1.67,.42,.87)
 oval(ray,0xb2ffee,.08,-.15,0,1.52,.34,.86)
 rod(ray,navy,[-1,0,0],[-5,-.55,0],.103,'',.075)
 const wings=[]
 for(const d of [-1,1]){
  for(let i=0;i<12;i++){
   let u=i/12,w=oval(ray,0x1a5285,-.85*u,0,d*(.63+u*3),1.28*(1-u)+.22,.24*(1-u)+.07,.34)
   wings.push([w,u]);oval(w,0x8bf9ff,.23,1,0,.077,.09,.21,'lit')
   if(i<8)oval(w,0x73dfe8,-.36,.98,.33,.112,.09,.22,'lit')
  }
  oval(ray,gold,1.03,.2,d*.57,.151)
  oval(ray,navy,1.11,.23,d*.64,.105)
  oval(ray,0x2e578a,1.52,-.05,d*.4,.61,.13,.165)
 }
 animate(ray,t=>{
  const a=t*.162-.33
  // Keep the ray's full wingspan clear of tall machinery.
  ray.position.set((inside?10:8)*sin(a),(inside?10.6:level===3?12.8:11.85)+sin(t*.63),inside?-3*cos(a):(level===3?-1:-7)-2*cos(a))
  if(A.eye&&!inside)ray.scale.setScalar(T.MathUtils.smoothstep(A.eye.distanceTo(ray.position),1,4.1))
  ray.rotation.set(.15*sin(t*.62),inside?-Math.atan2(3*sin(a),10*cos(a)):-Math.atan2(2*sin(a),8*cos(a)),.13*cos(t*.63),'YXZ')
  for(const [w,u] of wings)w.position.y=u*1.03*sin(t*2.13-u*1.9)
 })
}
import {twilight,descent} from './light.js'
export function ocean(A,inside,level=0,racing=false){
 const {scene,rock,mesh,animate,texture,clock}=A
 const r=random(427+level),violet=level===3
 const deep=level>=2
 const water=[0x0664a7,0x005e99,0x02112e,0x33145e][level]
 scene.background=new T.Color(water);scene.fog=new T.FogExp2(water,inside?.027:.022)
 if(deep){
  scene.fog.density=level===2?.062:.043
  twilight(A,level,racing)
  if(!racing&&!violet)descent(A)
 }else{
 scene.add(new T.HemisphereLight(0xfffaff,0xb593fc,1.59))
 const sun=new T.DirectionalLight(0xfff2c0,2.23);sun.position.set(-5,15,7);scene.add(sun)
 const rim=new T.DirectionalLight(0x61ffff,1.24);rim.position.set(4,6,-10);scene.add(rim)
 const sky=new T.Mesh(new T.SphereGeometry(135,48,28),new T.ShaderMaterial({
  uniforms:{deep:{value:new T.Color(water)},top:{value:new T.Color(inside?0x39fffc:0x03beff)},time:clock},
  side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;uniform vec3 top,deep;uniform float time;
  void main(){vec3 n=normalize(v);
  float a=atan(n.z,n.x),h=n.y;
  float light=smoothstep(-.19,.61,h);
  vec2 uv=n.xz/max(.08,h)*6.;
  uv+=.32*sin(uv.yx*2.+time*.6)+.19*cos(uv*4.-time*.38);
  float cell=sin(uv.x+sin(uv.y+time*.64))+cos(uv.y*1.8+sin(uv.x+time*.73));
  vec3 c=mix(deep*.52,top,light*light);
  c=mix(c,vec3(.022,.53,.94),smoothstep(.3,.95,h)*.69);
  c+=vec3(.5,.86,1.)*smoothstep(.3,.8,h)*(.2+.15*cell+.55*pow(1.-min(1.,abs(cell)),4.));
  float glow=pow(max(dot(n,normalize(vec3(.17,.71,-1.))),0.),19.);
  c+=vec3(.85,1.,.8)*glow*(.58+.42*sin(a*74.+time*.4));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`
 }));scene.add(sky)
 }
 const sand=inside?-4.6:-.14
 const terrain=new T.PlaneGeometry(168,racing?260:168,110,110);terrain.rotateX(-pi/2);if(racing)terrain.translate(0,0,-50)
 const a=terrain.attributes.position
 for(let i=0;i<a.count;i++){
  let x=a.getX(i),z=a.getZ(i)
  a.setY(i,sand+(.5*sin(x*.54+z*.5)+.88*cos(z*.48)+sin(x*2+z*.8)*.09)*(inside?1:.08))
 }
 terrain.computeVertexNormals()
 mesh(scene,terrain,violet?0x7852a2:deep?0x49618a:0xffd694,0,0,0,1,1,1,'reef')
 for(let j=0;j<80;j++){
  const a=j*2.4,d=(inside?30:52)+36*r()
  if(racing&&Math.abs(d*sin(a))<17)continue
  rock(scene,j%3?0x144583:0x103568,d*sin(a),sand-2,d*cos(a),3+r()*7,2+19*r(),3+6*r()).rotation.z=(r()-.5)*.6
 }
 if(inside){
  for(let j=0;j<46;j++){
   let a=j*2.4,d=12+r()*18
   if(Math.abs(sin(a))<.32&&cos(a)>0)continue
   const x=sin(a)*d,z=-cos(a)*d,h=1.4+r()*7+Math.max(0,d-20)*.35
   rock(scene,j%2?0x243383:0x007a94,x,sand,z,2+r()*2,h,2+r()*1.5)
   reef(A,scene,x,sand+h*.88,z,1+r()*1.6,j)
  }
  for(let j=0;j<28;j++){
   const a=j*tau/28
   reef(A,scene,10.55*sin(a),-.44+.68*sin(j*11),-10.55*cos(a),.77+r()*.52,j)
  }
 }
 if(!deep){
 const shaft=texture(128,256,(c,w,h)=>{
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const f=(1-y/h)*sin(pi*x/w)**2
   c.fillStyle='rgba(118,252,255,'+f*.37+')';c.fillRect(x,y,1,1)
  }
 })
 const mat=new T.MeshBasicMaterial({map:shaft,transparent:true,blending:T.AdditiveBlending,opacity:.59,depthWrite:false,side:T.DoubleSide})
 for(let i=0;i<34;i++){
  const a=i*2.4,d=12+r()*23,g=group(scene,d*sin(a),8,d*cos(a));g.rotation.y=a
  const m=mesh(g,new T.PlaneGeometry(1,1),mat,0,0,0,.53+r()*3.3,28,1)
  m.rotation.z=.32+r()*.035
 }
 }
 const dust=new T.BufferGeometry(),xyz=[]
 for(let i=0;i<1400;i++){
  const a=i*2.4,d=(inside?9:1)+23*r()
  xyz.push(d*cos(a),r()*17-4,d*sin(a))
 }
 dust.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 const specs=new T.Points(dust,new T.PointsMaterial({color:0xbfffff,size:.052,transparent:true,opacity:.68,depthWrite:false}))
 scene.add(specs);animate(specs,t=>{specs.rotation.y=t*.022;specs.position.y=1.4*sin(t*.45)})
 gardens(A,inside,level,racing)
 if(deep)return midnight(A,level,racing)
 pelagic(A,inside,level,racing)
 if(!racing)swimmers(A,scene,inside,level)
 else racingShoals(A)
}
function racingShoals(A){
 const {scene,oval,animate,batch}=A
 for(let j=0;j<6;j++){
  const side=j%2?1:-1,g=group(scene)
  for(let k=0;k<6;k++){
   const fish=group(g,cos(k)*.63,sin(k*11)*.86,k*.83)
   oval(fish,j%2?gold:cyan,0,0,0,.17,.33,.58)
   oval(fish,navy,0,0,0,.182,.355,.08)
   oval(fish,navy,-side*.14,.06,-.32,.07)
   for(let d of [-1,1])oval(fish,coral,0,.12*d,.58,.067,.094,.24).rotation.x=-d*.74
  }
  batch(g)
  animate(g,t=>{g.position.set(side*(6.5+.35*cos(t+j)),3.2+j%3+.36*sin(t+j),-6-j*13-(t*1.37)%90)})
 }
}
