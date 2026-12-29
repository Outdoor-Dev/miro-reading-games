// Midnight water. Routes sit above the rig, in front of the clock or outside
// the travel lanes. The crew is free to look around during every encounter.
import {T,group,random,tau,pi,sin,cos,cyan,gold,navy,lemon,coral} from './art.js'
const pink=0xff409e,ice=0x95ffff,blue=0x5443ff
const smooth=T.MathUtils.smoothstep

function radiance(A){
 const map=A.texture(96,96,c=>{
  const g=c.createRadialGradient(48,48,0,48,48,48)
  for(const [r,a] of [[0,1],[.1,.83],[.28,.38],[.65,.085],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,96,96)
 })
 const paints=new Map()
 return (p,c,x,y,z,w,h=w)=>{
  if(!paints.has(c))paints.set(c,new T.SpriteMaterial({map,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.81}))
  const light=new T.Sprite(paints.get(c));p.add(light)
  light.position.set(x,y,z);light.scale.set(w,h,1)
  return light
 }
}

// One particle buffer. A moving diver disturbs the nearby plankton, with a
// short delayed wake. Particles near the eye fade before reaching the lens.
function plankton(A,abyss,racing){
 const rand=random(279),n=racing?450:1550
 const g=new T.BufferGeometry(),pos=new Float32Array(3*n)
 for(let j=0;j<n;j++){
  pos[3*j]=rand()*32-16;pos[3*j+1]=rand()*18
  pos[3*j+2]=rand()*34-29
 }
 g.setAttribute('position',new T.BufferAttribute(pos,3))
 const wake=new T.Vector3(),flow={value:0},energy={value:0}
 const mat=new T.ShaderMaterial({
  uniforms:{drift:flow,wake:{value:wake},stir:energy,abyss:{value:+abyss}},
  blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  vertexShader:`uniform float drift,stir,abyss;uniform vec3 wake;varying vec3 tint;
  void main(){
   vec3 p=position;
   float k=fract(position.x*51.34+position.y*73.1);
   p.y=mod(p.y+drift*(.09+.18*k),18.);
   p.xz+=.74*vec2(sin(p.y+drift*.32),cos(position.x+drift*.25));
   float nearWake=(1.-smoothstep(.5,4.,distance(p,wake)))*stir;
   p+=nearWake*vec3(sin(k*48.+drift*2.),cos(k*48.+drift*2.),.36);
   vec4 v=modelViewMatrix*vec4(p,1.);
   float d=-v.z;
   float sparkle=pow(.5+.5*sin(k*230.+drift*2.2),4.);
   vec3 color=mix(vec3(.04,1.,.78),vec3(.12,.5,1.),k);
   if(k>.83)color=mix(vec3(1.,.76,.17),vec3(1.,.18,.85),abyss);
   tint=color*(.18+1.2*sparkle+1.8*nearWake)*smoothstep(.85,2.8,d)*(1.-smoothstep(10.,24.,d));
   gl_PointSize=clamp((46.+k*60.+nearWake*36.)/max(d,1.),1.,23.);
   gl_Position=projectionMatrix*v;
  }`,
  fragmentShader:`varying vec3 tint;
   void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-r);
   gl_FragColor=vec4(tint,.45*a*a+smoothstep(.73,1.,a));}`
 })
 const pts=new T.Points(g,mat);pts.frustumCulled=false;A.scene.add(pts)
 if(A.eye)wake.copy(A.eye)
 A.animate(pts,(t,dt)=>{
  flow.value+=dt*(abyss&&A.progress<3?-.75:1)
  if(A.eye){
   energy.value=Math.min(1,wake.distanceTo(A.eye)*1.31)
   wake.lerp(A.eye,1-Math.exp(-dt*4))
  }
 })
}

// A single translucent shader draws the eight travelling rows of cilia.
function comb(A,halo,seed){
 const g=group(A.scene),{oval,tube}=A
 const membrane=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{age:A.clock,seed:{value:seed}},
  vertexShader:`varying vec2 v;varying float rim;
   void main(){v=uv;vec4 pt=modelViewMatrix*vec4(position,1.);
   rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(-pt.xyz)));
   gl_Position=projectionMatrix*pt;}`,
  fragmentShader:`varying vec2 v;varying float rim;uniform float age,seed;
   void main(){
    float wave=v.y*9.-age*2.7+seed+v.x*3.;
    vec3 iridescence=.54+.46*cos(vec3(0.,2.1,4.2)+wave);
    float comb=smoothstep(.76,.96,cos(v.x*50.265+sin(v.y*5.+age)*.6));
    float line=comb*(.5+.5*smoothstep(-.5,.6,cos(v.y*136.+age*8.)));
    gl_FragColor=vec4(vec3(.1,.47,.87)*(.29+rim)+iridescence*(line+.6*rim),.21+.59*rim+.65*line);
   }`
 })
 A.mesh(g,new T.SphereGeometry(1,24,18),membrane,0,0,0,.58,.93,.58)
 oval(g,0x9afaff,0,-.14,0,.091,.41,.091,'lit')
 halo(g,cyan,0,0,0,1.45,2.14)
 for(const d of [-1,1])tube(g,seed%2?pink:ice,[[d*.14,-.82,0],[d*.25,-1.24,.1],[d*.052,-1.68,.25],[d*.25,-2,.43]],.017,'lit')
 return g
}

function bell(A,halo){
 const {oval,ring,tube}=A,g=group(A.scene)
 oval(g,0x7954dc,0,.1,0,.63,.39,.63)
 oval(g,0xf397ff,0,-.01,0,.56,.175,.56,'lit')
 ring(g,ice,0,-.05,0,.59,.037,'lit').rotation.x=pi/2
 for(let j=0;j<8;j++){
  const a=tau*j/8,c=cos(a),s=sin(a)
  oval(g,ice,c*.41,.385,s*.41,.056,.031,.056,'lit')
  tube(g,j%2?0x868dff:0xf38dff,[[c*.42,0,s*.42],[c*.29,-.5,s*.3],[c*.39,-.89,s*.39+.2],[c*.24,-1.31+.23*s,s*.31+.31]],j%2?.018:.031,'lit')
 }
 halo(g,0xc54eff,0,-.22,0,2.35)
 A.batch(g);return g
}
function eyes(A,g,x,y,z,r){
 for(const d of [-1,1]){
  A.oval(g,navy,x,y,d*z,r*1.16,r*1.16,r*.64)
  A.oval(g,0x61efff,x,y,d*(z+r*.25),r,r,r*.56,'lit')
  A.oval(g,0x180831,x+.05*r,y,d*(z+r*.49),r*.79,r*.86,r*.5)
  A.oval(g,0xffffff,x+.24*r,y+r*.34,d*(z+r*.97),r*.26,r*.26,r*.11,'lit')
 }
}
function dumbo(A,halo){
 const g=group(A.scene),{oval,animate}=A
 oval(g,0xff596b,0,.14,0,.66,.78,.65)
 oval(g,0xffab4f,.14,-.23,0,.62,.43,.61)
 eyes(A,g,.32,.09,.47,.228)
 for(const d of [-1,1]){
  const ear=group(g,-.18,.48,.38*d)
  oval(ear,coral,-.06,.03,.44*d,.43,.094,.55)
  oval(ear,lemon,.07,.08,.56*d,.23,.044,.26,'lit')
  animate(ear,t=>ear.rotation.x=-d*(.44+.71*sin(3*t)))
 }
 for(let j=0;j<8;j++){
  const a=j*pi/4,f=group(g,.33*cos(a),-.37,.33*sin(a));f.rotation.y=-a
  oval(f,0xff674c,.13,-.18,0,.43,.145,.285)
  oval(f,0xffbc41,.51,-.096,0,.16,.12,.15)
  oval(f,0xffcb65,.38,-.27,0,.063,.042,.063,'lit')
  animate(f,t=>f.rotation.z=.3*sin(t*3+j))
 }
 halo(g,0xff4728,0,.3,0,2.2);A.batch(g);return g
}
function angler(A,halo){
 const g=group(A.scene),{oval,rod,tube,animate}=A
 oval(g,0x462271,0,0,0,1.22,.92,.82)
 oval(g,0x972999,.21,-.33,0,1.02,.66,.77)
 for(let j=0;j<6;j++){
  const x=-.99+.218*j
  rod(g,j%2?0xc33387:0x7133bb,[x,.36,0],[x-.2,.82+.35*sin(j*.65),0],.186,'',.075)
  for(const d of [-1,1])oval(g,j%2?cyan:0xfb83d8,x,-.08+.11*sin(j),d*(.85-.35*x*x),.052,.042,.056,'lit')
 }
 const tail=group(g,-.94,0,0)
 for(const d of [-1,1]){
  const fin=oval(tail,0x8f4ae5,-.57,.24*d,0,.57,.24,.105)
  fin.rotation.z=-.62*d
  oval(tail,cyan,-.94,.5*d,0,.113,.068,.094,'lit')
 }
 animate(tail,t=>tail.rotation.y=.72*sin(t*3.6))
 oval(g,0x160a28,1.07,-.24,0,.34,.55,.76)
 oval(g,0xbf3972,1.09,-.65,0,.34,.16,.68)
 for(let k=-3;k<=3;k++){
  const z=k*.188,x=1.37-.26*z*z
  for(const d of [-1,1])rod(g,0xffedb8,[x,-.22+d*(.41-.28*z*z),z],[x+.02,-.22+.17*d,z],.061,'lit',.03,5)
 }
 eyes(A,g,.63,.335,.575,.287)
 const lure=group(g,.46,.68,0)
 tube(lure,0x8a61bd,[[0,0,0],[.25,.83,0],[1.02,1.03,0],[1.6,.62,0],[1.62,.22,0]],.062)
 oval(lure,lemon,1.62,.18,0,.19,.237,.19,'lit')
 const glow=halo(lure,0xffde35,1.62,.18,0,2)
 animate(lure,t=>{lure.rotation.z=.11*sin(t*2.6);glow.scale.setScalar(1.87+.24*cos(t*3))})
 A.batch(g);return g
}

// Lane depth, clearance and camera separation are independent of the motion clock.
export function midnight(A,level,racing){
 const halo=radiance(A),abyss=level===3
 plankton(A,abyss,racing)
 outcrops(A,halo,abyss,racing)
 if(!racing&&!abyss)crossing(A,halo)
 const drifters=[]
 function place(g,x,y,z,size,range=1){
  g.userData.moving=true
  drifters.push({g,x,y,z,size,range})
 }
 if(!racing){
  // Keep the lures above Echo and clear of the wreck's depth wheel.
  place(angler(A,halo),-3.1,abyss?6.14:4.96,abyss?-6.8:-5.46,.77,1.24)
  place(angler(A,halo),4,11.45,-16.4,.7,1.85)
  place(dumbo(A,halo),4.32,4.85,abyss?-3.55:-5.75,.76,.9)
  place(dumbo(A,halo),-4.35,2.1,-13,.53,.65)
  place(dumbo(A,halo),.51,1.35,-7.3,.4,.63)
 }
 for(let i=0;i<(racing?4:10);i++){
  const d=i%2?1:-1
  const body=i%3?comb(A,halo,i):bell(A,halo)
  // Allow the full trailing filaments to clear the tall Flux and Depth posts.
  const lift=abyss?({4:1.65,5:3.55,7:1.15}[i]||0):0
  place(body,d*(racing?8.7:5.4+(i%3)*1.18),racing?4.4:6.2+i%4*1.46+lift,-1.7-i*2.12,.48+(i%4)*.122,.46)
 }
 let elapsed=0
 A.animate(group(A.scene),(t,dt)=>{
  // The drifting colony is caught in the broken clock until the orbit is fixed.
  const stuck=abyss&&!racing&&A.progress<2&&(t%7)>4.1
  if(!stuck)elapsed+=dt
  for(const [j,{g,x,y,z,size,range}] of drifters.entries()){
   const a=elapsed*.38+j*1.8,b=elapsed*1.11+j
   g.position.set(x+range*sin(a),y+.38*cos(b),z+.69*cos(a))
   g.rotation.set(.12*sin(b),j<5&&!racing?(j===2?-2.69:-.49)-.34*sin(a):a,.13*sin(elapsed+j),'YXZ')
   const dist=A.eye?A.eye.distanceTo(g.position):10
   g.scale.setScalar(size*smooth(dist,.62,1.96))
   g.scale.y*=1+.08*sin(b*2.7)
  }
 })
}

// The squid travels mantle-first, high above the gantry. A single deforming
// mesh carries all ten tapered arms, including the two longer feeding arms.
function crossing(A,halo){
 const {scene,oval,animate,ring}=A
 const g=group(scene),mantle=group(g,0,0,0),wine=0x912478
 const profile=[[0,1.13],[.58,1.34],[2.03,1.28],[3.7,.94],[4.8,.46],[5.53,.02]]
 const skin=new T.LatheGeometry(profile.map(([x,r])=>new T.Vector2(r,x)),28)
 A.mesh(mantle,skin,wine,0,0,0,1,1,1,'metal').rotation.z=-pi/2
 oval(g,0x693c9f,-.82,0,0,1.53,1.12,1.29)
 ring(g,pink,0,0,0,1.27,.083,'lit').rotation.y=pi/2
 eyes(A,g,-1.09,-.34,1.06,.54)
 for(const d of [-1,1]){
  const wing=group(mantle,3.47,0,d*.44)
  oval(wing,0xa5419c,.2,0,d*.81,1.85,.16,1.13).rotation.y=-d*.43
  oval(wing,0x673dc5,.22,-.12,d*.87,1.45,.073,.92).rotation.y=-d*.43
  for(let k=0;k<6;k++)oval(wing,pink,.2+.21*k,-.176,d*(1.73-.095*k),.083,.062,.085,'lit')
  A.batch(wing);animate(wing,t=>wing.rotation.x=d*.43*sin(t*1.87))
  for(let k=0;k<14;k++){
   const x=k*.32,r=1.33-.052*x*x
   oval(mantle,k%2?0x66faff:pink,x,-.75*r,.68*d*r,.09,.068,.085,'lit')
  }
 }
 const parts=[],uv=[],idx=[],normals=[]
 for(let j=0;j<10;j++){
  const a=tau*j/10,reach=j===2||j===7,base=parts.length/3
  for(let k=0;k<=34;k++){
   const f=k/34,r=reach?.098+.22*Math.exp(-((f-.91)**2)*440):.25*(1-f*.91)
   for(let h=0;h<8;h++){
    const b=tau*h/8,y=cos(b),z=sin(b),i=base+k*8+h,ii=base+k*8+(h+1)%8
    parts.push(-1.41-f*(reach?11:6+1.1*sin(j*32)),cos(a)*(.62+1.32*f)+r*y,sin(a)*(.69+1.61*f)+r*z)
    normals.push(0,y,z);uv.push(f,a)
    if(k<34)idx.push(i,i+8,ii,ii,i+8,ii+8)
   }
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,arr,stride] of [['position',parts,3],['normal',normals,3],['uv',uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,stride))
 geo.setIndex(idx)
 const mat=new T.MeshPhongMaterial({color:0x7a32a3,emissive:0x250736,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.tide=A.clock
  shader.vertexShader='uniform float tide; varying vec2 arm;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    vec3 transformed=position;arm=uv;
    float f=uv.x;
    transformed.y+=f*(.69*sin(f*8.-tide*1.95+uv.y*3.)-.83);
    transformed.z+=f*.78*sin(f*8.-tide*1.4+uv.y);
  `)
  shader.fragmentShader='varying vec2 arm;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight+=vec3(.55,.12,.51)*smoothstep(.68,1.,cos(arm.x*120.))*max(0.,normal.y+.16);
   #include <opaque_fragment>
  `)
 }
 A.mesh(g,geo,mat,0,0,0)
 halo(g,pink,-1,-.74,1.1,3.3)
 for(let k=0;k<10;k++)oval(g,ice,.15+k*.34,-1.22+k*k*.006,.36,.061,.047,.059,'lit')
 // Broad silhouette, with a clear gap above the tallest pulleys.
 g.scale.set(1.13,1.28,1.17)
 A.batch(mantle);mantle.userData.moving=true;A.batch(g)
 animate(g,t=>{
  const time=(t+3.5)%35
  g.visible=time<21
  if(!g.visible)return
  g.position.set(-21+time*2.65,15.91+.61*sin(time*.54),-12.48+1.6*sin(time*.49))
  g.rotation.set(.34+.18*sin(t*.8),-.16*cos(time*.49),.14*cos(time*.54),'YXZ')
  mantle.scale.y=1+.064*sin(t*2.25)
 })
}

// Colonies sit on the perimeter, outside the free swimming volume.
function outcrops(A,halo,abyss,racing){
 const {scene,rock,rod,ring,drum,oval}=A,r=random(417)
 const clouds=[]
 for(let j=0;j<(racing?6:12);j++){
  const d=j%2?-1:1,z=.4-4.57*Math.floor(j/2),base=group(scene,d*(10.93+.3*r()),0,z)
  const vent=abyss&&j%3!==2,h=vent?4.7+r()*2.6:1.94+r()*1.51
  rock(base,0x291743,0,.22,0,1.68,.84,1.76)
  const glow=vent?0xff7455:j%2?0x56fff2:0xfc51cd
  if(vent){
   for(let k=0;k<5;k++){
    const w=1.02-.124*k
    drum(base,k%2?0x514985:0x2b1b50,0,h*(.1+.2*k),0,w,h*.236,'reef',.86,8)
    ring(base,glow,0,h*(.16+.2*k),0,w*.95,.025,'lit').rotation.x=pi/2
   }
   oval(base,lemon,0,h+.04,0,.49,.095,.49,'lit')
   halo(base,glow,0,h+.34,0,3.25)
   clouds.push([base.position.x,h,z])
  }
  for(let k=0;k<10;k++){
   const a=k*2.4,b=group(base,1.18*cos(a),.53,1.18*sin(a))
   b.rotation.set(.39*sin(a),0,-.39*cos(a))
   const l=1.26+r()*h*.85
   if(abyss){
    drum(b,k%2?blue:0x1686ce,0,l*.47,0,.18,l,'metal',.85,5)
    rod(b,k%2?cyan:pink,[0,l*.94,0],[0,l+.38,0],.157,'lit',.01,5)
    rod(b,ice,[.12,0,0],[.121,l,0],.018,'lit')
   }else{
    rod(b,0x294691,[0,0,0],[0,l,0],.071,'reef',.5)
    for(let n=0;n<4;n++){
     const u=n*2.4
     oval(b,glow,cos(u)*.14,l,sin(u)*.14,.12,.26,.13,'lit').rotation.z=.48*cos(u)
    }
    oval(b,ice,0,l+.16,0,.119,.17,.119,'lit')
   }
  }
  halo(base,glow,-d*.99,h*.56,0,3.7,4)
 }
 if(!clouds.length)return
 const xyz=[],uv=[]
 for(const [x,h,z] of clouds)for(let k=0;k<31;k++){
  xyz.push(x,h,z);uv.push(r(),r())
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const plume=new T.Points(geom,new T.ShaderMaterial({
  uniforms:{time:A.clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`uniform float time;varying float f;
   void main(){
    f=fract(uv.x+time*(.22+.08*uv.y)); vec3 p=position;
    p.y+=f*5.;p.xz+=vec2(sin(f*5.+uv.y*12.),cos(f*8.+uv.y*12.))*(.19+f*.86);
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((320.+f*800.)/max(-v.z,1.),1.,135.);
   }`,
  fragmentShader:`varying float f;
   void main(){float a=max(0.,1.-length(gl_PointCoord-.5)*2.);
    gl_FragColor=vec4(mix(vec3(1.,.34,.14),vec3(.23,.41,.95),smoothstep(.02,.64,f)),.28*a*a*(1.-f));}`
 }))
 plume.frustumCulled=false;scene.add(plume)
}
