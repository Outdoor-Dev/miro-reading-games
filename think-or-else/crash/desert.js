import * as T from './assets/three.js'
import {group,V,mesh,box,plate,lump,tube,cyl,label,canvas,face,glow,pool,place,range,rand,pi,tau,bake,mat} from './model.js'

import {sky} from './sky.js'
function terrain(world){
 const map=canvas(1024,1024,(c,w,h)=>{
   c.fillStyle='#ff7881';c.fillRect(0,0,w,h)
   for(let i=0;i<15000;i++){
     let x=rand()*w,z=rand()*h
     c.fillStyle=['#a43a6655','#fee5ae66','#85205233','#f09a7d88'][i%4]
     c.beginPath();c.moveTo(x,z);c.lineTo(x+range(1,15),z+range(-3,3));c.lineTo(x+range(2,6),z+range(1,4));c.fill()
   }
   for(let i=0;i<470;i++){
     const x=rand()*w,y=rand()*h
     c.fillStyle=i%3?'#711054a8':'#ffce77b0'
     c.beginPath();c.moveTo(x,y);c.lineTo(x+18,y-5);c.lineTo(x+42,y-7)
     c.lineTo(x+23,y-4);c.lineTo(x+11,y+1);c.fill()
   }
   for(let i=0;i<70;i++){
    let x=rand()*w,y=rand()*h
    c.beginPath();c.moveTo(x,y);c.lineTo(x+22,y-6);c.lineTo(x+30,y-3);c.lineTo(x+70,y-5);c.lineTo(x+38,y);c.lineTo(x+17,y-2);c.closePath();c.fillStyle='#8c2b5744';c.fill()
   }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(10,10)
 const g=new T.PlaneGeometry(160,160,104,104);g.rotateX(-pi/2)
 const pos=g.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i),d=Math.hypot(x,z)
   const u=Math.min(1,Math.max(0,(d-12)/12))
   pos.setY(i,-.008+u*(1+Math.sin(x*.3)+Math.sin(z*.35)*.6+rand()*.67))
   const f=range(.81,1.04);colors.push(f*(1-u*.4),f*(1-u*.32),f)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 mesh(world,g,new T.MeshStandardMaterial({map,flatShading:true,vertexColors:true}))
}
const dark='#241939',stone=['#562657','#713263','#9b405a','#3c2352']
function butte(parent,x,z,w,h,far){
 const p=group(parent,x,0,z),s=7
 const ring=Array.from({length:s},()=>range(.72,1.18))
 let prev=0,r=1.55
 for(let [u,m] of [[.22,1],[.28,.86],[.55,.82],[.59,.77],[.91,.7],[1,.61]]){
  let g=new T.CylinderGeometry(m*w,r*w,(u-prev)*h,s,1),a=g.attributes.position
  for(let i=0;i<a.count;i++){
    const f=ring[Math.round(Math.atan2(a.getX(i),a.getZ(i))/tau*s+s)%s]
    a.setX(i,a.getX(i)*f);a.setZ(i,a.getZ(i)*f)
  }
  g.computeVertexNormals()
  mesh(p,g,far?'#411e64':u===.59||u===1?'#ff487a':u===.28?'#460b60':'#761570',0,(u+prev)*h/2,0)
  prev=u;r=m
 }
}
export function cactus(p,x,z,h,obstacles){
 const g=group(p,x,0,z),green='#105563',mint='!#b9ea20'
 g.scale.setScalar(h/3);g.rotation.y=range(-.6,.6)
 for(let [i,dx,dy] of [[0,0,3],[-1,-.72,2.18],[1,.66,2.58]]){
   const y=i<0?1.05:1.4,r=!i?.21:.15
   // Project the trunk and bent arms with the same scale and yaw as the meshes.
   const offset=dx*g.scale.x
   const u=offset*Math.cos(g.rotation.y),v=-offset*Math.sin(g.rotation.y)
   obstacles.push([x+u,z+v,i?.17*g.scale.x:Math.max(.32,.23*g.scale.x)])
   if(Math.abs(offset)>.8)obstacles.push([x+u/2,z+v/2,r*g.scale.x])
   if(i)tube(g,green,[[0,y,0],[dx*.8,y+.06,0],[dx,y+.31,0]],r,6)
   const start=i?y+.26:0
   cyl(g,green,dx,(dy+start)/2,0,r,dy-start,r,9)
   lump(g,green,dx,dy,0,r,r,r)
   for(let j=0;j<6;j++){
     let a=j*tau/6
     const u=dx+r*.92*Math.cos(a),v=r*.92*Math.sin(a)
     cyl(g,mint,u,(dy+start)/2,v,.014,dy-start,.014,4)
     for(let t=start+.12;t<dy;t+=.33)cyl(g,'#ffd781',u,t,v,0,.092,.025,4).rotation.z=-Math.cos(a)*.95
   }
   if(i!==-1)for(let k=0;k<5;k++)lump(g,'#ff2981',dx+Math.cos(k*1.25)*.08,dy+r,.08*Math.sin(k*1.25),.071,.135,.071)
 }
}
function saucer(world){
 const hull=group(world,1.2,2.32,-14.25)
 hull.scale.setScalar(1.46);hull.rotation.z=.33;hull.rotation.x=-.08
 const g=group(hull),steel='#6655b7',rim='#ca92fe',night='#0b052c',glass='#0082ad'
 for(let [y,r,b,h,c] of [[-.82,6.9,3.6,1.32,steel],[-.33,7.37,6.95,.24,night],[-.13,7.56,7.4,.2,rim],[.15,7.35,7.55,.42,night],[.42,7.31,7.36,.14,rim],[.98,4.34,7.31,1,steel],[1.61,3.48,4.34,.28,rim],[1.88,3.13,3.54,.32,night],[2.1,3.24,3.35,.14,'!#29ebfb']])cyl(g,c,0,y,0,r,h,b,56)
 const canopy=mesh(g,new T.SphereGeometry(3.24,40,14,0,tau,0,pi/2),glass,0,2.16,0);canopy.scale.y=.7
 // Curved glass highlights and a branching impact fracture follow the actual dome.
 function glassLine(points,color,width){
    tube(g,color,points.map(([x,y])=>[x,2.16+y,Math.sqrt(Math.max(0,3.273**2-x*x-(y/.7)**2))]),width,9)
 }
 for(const x of [-1.61,-1.32,.28,.46,1.22]){
    glassLine([[x-.52,.35],[x,.98],[x+.43,1.61]],'!#54edff',x===.28?.049:.019)
 }
 for(const path of [[[1.13,.08],[.71,.6],[1.19,.85],[.84,1.24],[1.46,1.51]],[[1.19,.85],[1.64,1.02],[1.74,.87],[2.32,1.1]],[[.84,1.24],[.55,1.26],[.45,1.54]]]){
   glassLine(path,night,.044)
   glassLine(path.map(([x,y])=>[x-.045,y+.016]),'!#fcf3ff',.013)
 }
 const lights=new T.MeshBasicMaterial({color:'#276085'})
 for(let i=0;i<40;i++){
   const slice=group(g);slice.rotation.y=tau*i/40
   box(slice,i%4===0?'!#ff517c':lights,0,.142,7.51,.82,.16,.065)
   if(i%2===0){
     // Inlaid twin racing stripes and armored rivets above each intake.
     const armor=group(slice,-.24,1.024,5.915)
     armor.rotation.x=.325
     for(let k=0;k<2;k++)box(armor,k?'!#32e3ff':night,-.23+k*.126,.04,0,.093,.03,2.59)
     for(let z of [-1.07,.96])cyl(armor,rim,.05,.085,z,.054,.048,.054,6)
     box(slice,night,0,-.15,7.57,.99,.18,.077)
     for(let k=-1;k<=1;k++)box(slice,'!#ffb72f',k*.237,-.146,7.622,.127,.132,.03).rotation.z=-.49
   }
   const seam=box(slice,night,0,.98,5.82,.046,.04,3.19);seam.rotation.x=.325
   if(i%2===0){
    const vent=group(slice,.38,.87,6.21);vent.rotation.x=.325
    for(let k=0;k<4;k++)box(vent,night,0,.05,k*.113-.18,.39,.046,.055)
    cyl(slice,night,0,-.96,6.37,.51,.28,.38,12)
    cyl(slice,lights,0,-1.11,6.37,.28,.06,.31,12)
   }
   if(i%4===0){
     tube(slice,night,Array.from({length:10},(_,j)=>[0,2.13+Math.sin(j*pi/18)*2.31,Math.cos(j*pi/18)*3.25]),.096,10)
     const port=group(slice,0,1.74,3.76)
     box(port,night,0,0,0,1.75,.58,.28)
     box(port,'!#53f6ff',0,.015,.16,1.39,.28,.05)
     for(let t of [-.55,0,.55])box(port,steel,t,.015,.196,.075,.31,.036)
   }
 }
 cyl(g,night,0,4.46,0,.62,.24,.79)
 tube(g,rim,[[0,4.55,0],[0,5.26,0],[.85,5.47,.15],[.96,6.12,.1]],.057,8)
 lump(g,'!#ff537a',.96,6.12,.1,.21,.21,.21)
 glow(g,'#ff2065',.96,6.12,.13,1.85,.88)
 for(let x of [-3.5,3.5]){
   let jet=group(g,x,-1,2.75);jet.rotation.z=x>0?.34:-.38
   for(let i=0;i<6;i++)cyl(jet,i%2?night:steel,0,-i*.19,0,.72,.21,.8)
   cyl(jet,lights,0,-1.09,0,.62,.15,.6)
 }
 // Torn inspection cover and exposed, bent coolant lines.
 const fault=group(g,-2.72,1.25,4.83);fault.rotation.y=-.42;fault.rotation.x=.3
 box(fault,night,0,0,0,2.21,.31,1.65)
 for(let i=0;i<9;i++){
   const x=range(-1,1)
   box(fault,i%2?rim:steel,x,.25,range(-.5,.5),range(.08,.31),range(.4,1.09),.1).rotation.z=range(-1,1)
   tube(fault,i%2?'!#aaff24':night,[[x,0,0],[x,.77,.26],[x+.25,.41,.86]],.043,7)
 }
 for(let x of [1.7,2.2,2.65])tube(g,x===2.2?'#fa8d3b':night,[[x,.25,7],[x+.3,-.4,7.15],[x+.32,-1.65,6.92],[x+.41,-2.33,6]],.096)
 // Exposed radial engine. Its inner turbine engages after the relay locks.
 const engine=group(hull,2.57,-.73,6.59)
 engine.rotation.y=.31
 const mount=group(engine),rotor=group(engine,0,0,.27)
 for(const [r,z,color] of [[1.02,0,night],[.94,.11,rim],[.88,.18,night],[.74,.2,'!#ff346c'],[.67,.214,night]]){
   cyl(mount,color,0,0,z,r,.126,r,26).rotation.x=pi/2
 }
 for(let j=0;j<12;j++){
   const seg=group(mount)
   seg.rotation.z=j*pi/6
   box(seg,j%3?'#7f51b7':'!#ffd55b',0,.858,.21,.14,.121,.111)
   const fan=group(rotor);fan.rotation.z=j*pi/6
   box(fan,j%2?steel:rim,0,.435,.07,.108,.36,.086).rotation.z=-.32
 }
 cyl(rotor,lights,0,0,.19,.27,.15,.23,8).rotation.x=pi/2
 const engineGlow=glow(engine,'#26ffff',0,0,.62,3,.1)
 bake(mount);bake(rotor)
 for(let k=0;k<18;k++){
   const a=group(g)
   a.rotation.y=(k-9)*.088
   // Broken shield plates and chipped paint below the cockpit.
   const panel=group(a,0,-.37,7.18)
   panel.rotation.x=-.81
   box(panel,night,0,-.15,.02,.56,.36,.126)
   box(panel,k%3?steel:rim,0,-.15,.094,.49,.277,.077)
   for(let j=0;j<3;j++)box(panel,'#312152',.083*j,-.109-j*.05,.14,.27-j*.068,.018,.018).rotation.z=.18
 }
 bake(g)
 pool(world,'#210e2e',1,.02,-9,21,15,.97)
 const spill=pool(world,'#91ff09',-2,.04,-6.9,12,9,.72,true)
 const plasma=glow(fault,'#72ff04',0,.5,1,6,.94)
 const smoke=Array.from({length:33},(_,i)=>{
   const o=lump(world,['#8deb37','#bfff47','#5aa748'][i%3],0,0,0,1,1,1)
   o.material=new T.MeshBasicMaterial({color:['#b8ff43','#87e844','#cfff7a'][i%3],transparent:true,depthWrite:false})
   return o
 })
 // A few twisted hull fragments float in the magnetic coolant plume.
 const chips=Array.from({length:9},(_,j)=>box(world,j%2?'#8c6bb2':'!#cbff2d',0,0,0,.142,.243,.088))
 const wake=glow(world,'#54fbff',3,1,-4.3,8,.01)
 // Fly the same hull into the exact transform used by the playable wreck.
 const land=hull.position.clone(),tilt=hull.rotation.clone()
 const plume=group(world)
 for(let j=0;j<22;j++){
   const angle=j*2.4
   const o=lump(plume,j%2?'#fc9067':'#f5bc92',0,0,0,1,1,1)
   o.userData.angle=angle
 }
 return (t,on,flight)=>{
   const since=flight==null?10:flight-2.12,air=Math.max(0,-since/2.12)
   plume.visible=since>=0&&since<1.24
   if(plume.visible)for(const [j,o] of plume.children.entries()){
     const u=since/1.24,spread=3+u*(6+j%6),angle=o.userData.angle
     const r=(.44+j%4*.34)*Math.sin(Math.sqrt(u)*pi)
     o.scale.set(1.42*r,r,r)
     o.position.set(land.x+Math.cos(angle)*spread,1.3*u,-11+Math.sin(angle)*spread*.58)
   }
   hull.position.copy(land);hull.rotation.copy(tilt)
   if(air){
     hull.position.add(V(-24*air+Math.sin(air*6)*6,air*(21+6*Math.sin(air*3)), -29*air))
     hull.rotation.z+=Math.sin(air*11)*.58
     hull.rotation.x+=Math.sin(air*14)*.21
     hull.rotation.y=-air*3.7
   }else if(since<.64){
     const settle=Math.sin(since/.64*pi)*(1-since/.64)
     hull.position.y+=1.44*settle;hull.rotation.z+=.21*settle
   }
   rotor.rotation.z=t*(on?5.5:.09)
   engineGlow.material.opacity=on?.72+.22*Math.cos(t*11):.07
   lights.color.set(on?'#a0fffa':'#295781');wake.material.opacity=on?.58+.13*Math.sin(t*6):0
   plasma.material.opacity=spill.material.opacity=(on?.28:.8)+Math.sin(t*5)*.08
   spill.visible=air===0
   chips.forEach((o,j)=>{
     o.visible=air===0
     const u=(t*.32+j/9)%1
     o.position.set(-2.82+Math.cos(j*4+t)*.91,2.75+u*(on?.76:2.68),-6.8+Math.sin(t+j)*.78)
     o.rotation.set(t+j,t*3,j+u*8);o.scale.setScalar(Math.sin(pi*u))
   })
   smoke.forEach((o,i)=>{
     o.visible=air===0
    const k=(t*.17+i/33)%1,r=(.28+.57*k)*(1-k*.65)
    o.position.set(-3.35+k*1.5+Math.sin(k*8+t)*.55+Math.sin(i*17)*.38,3.45+k*7,-7.35+Math.cos(i)*.48)
    o.scale.set(r,r*1.5,r);o.rotation.z=k*5+i;o.material.opacity=(1-k)**1.3*(on?.26:.78)
   })
 }
}
export function desert(world,obstacles,beaconSite,relaySite){
 world.background=new T.Color('#ee7880')
 world.fog=new T.FogExp2('#a23e9e',.023)
 world.add(new T.HemisphereLight('#ffe6ff','#ff78ae',1.45))
 place(world,new T.DirectionalLight('#ffc48c',2.0),-8,6,1)
 place(world,new T.DirectionalLight('#93adff',2.2),3,3,-7)
 place(world,new T.PointLight('#aaff1b',40,7),-1,2,-5)
 place(world,new T.PointLight('#2feaff',4,4),4,.53,-.6)
 world.userData.sky=group(world);sky(world.userData.sky);terrain(world)
 const scenery=group(world)
 for(let i=0;i<65;i++){
   let a=i*tau/65,d=range(38,56)
   butte(scenery,d*Math.sin(a),d*Math.cos(a),range(3,9),range(4,12),true)
 }
 for(let [x,z,r,h] of [[-19,-18,4,7],[-23,-17,2,9],[-17,-16,1,5],[19,-14,4,8],[16,-12,1.2,6],[23,7,6,6],[9,22,4,9],[-13,21,3,7],[-23,3,4,6]])butte(scenery,x,z,r,h,false)
 // Paint static contact and cast shadows together, avoiding per-frame shadow maps.
 const shade=document.createElement('canvas')
 shade.width=shade.height=1024
 const pen=shade.getContext('2d')
 pen.translate(512,512);pen.scale(32,32)
 function shadow(x,z,w,d,length=0){
   pen.save()
   pen.translate(x,z);pen.rotate(.36)
   pen.fillStyle='rgba(39,7,56,.34)'
   pen.beginPath();pen.ellipse(length*.43,0,w+length*.55,d,0,0,tau);pen.fill()
   pen.scale(w*1.54,d*1.54)
   const ink=pen.createRadialGradient(0,0,.18,0,0,1)
   ink.addColorStop(0,'rgba(21,5,53,.79)');ink.addColorStop(1,'rgba(42,8,66,0)')
   pen.fillStyle=ink;pen.fillRect(-1,-1,2,2);pen.restore()
 }
 function rock(x,z,r,h=r*.9,solid=true){
   if(x>12&&Math.abs(z+3.5)<3.25)h*=.15
   const o=lump(scenery,stone[Math.floor(rand()*4)],x,h*.3,z,r,h,r*.8)
   o.rotation.set(range(-.25,.25),rand()*3,range(-.41,.41))
   if(r>.46&&solid)obstacles.push([x,z,r*.8])
   shadow(x,z,r,.77*r,h*.91)
 }
 for(let i=0;i<86;i++){
   let a=rand()*tau,d=range(13.8,18);rock(Math.sin(a)*d,Math.cos(a)*d,range(.5,2.25))
 }
 for(let [x,z,r] of [[-6,1,1.65],[6,3.5,1.24],[7,3.8,.94],[-8,8,2.1],[4,11,1.43],[-5.4,-4.9,1.61],[7.9,-6.25,1.32],[-9,-10,1.74],[-4,12,.73],[8,9,1.32]]){
   rock(x,z,r)
   for(let j=0;j<7;j++)rock(x+range(-r,r),z+range(-r,r),range(.12,.55),range(.12,.55),false)
 }
 for(let [x,z,h] of [[-5.86,3.35,3.3],[5.65,3.25,2.7],[9,6,4.2],[-8,-5,4.3],[7,.53,2.93],[-3.6,10,3.24],[-9,9,2.3],[1,12,2.2],[10,-9,2.3],[-11,1,4.5]]){
   cactus(scenery,x,z,h,obstacles)
   shadow(x,z,.39,.26,h*.85)
 }
 for(let i=0;i<500;i++){
   let x=range(-14,14),z=range(-12,14)
   if(Math.abs(x)<3&&rand()<.76)continue
   let r=range(.025,.145)
   rock(x,z,r,r*.56,false)
   if(i%4||Math.abs(x)<4)continue
   for(let j=0;j<9;j++){
    const blade=cyl(scenery,['#32827a','#f5864a','#344167'][i%3],x+range(-.17,.17),.1,z+range(-.17,.17),0,range(.31,.79),.066,4)
    blade.rotation.set(rand()-.5,0,range(-1.13,1.13))
   }
 }
 // Buried fragments, loose bolts, cooling fins and an abandoned cargo case.
 for(let [x,z] of [[-4.6,-1.6],[6.5,-5.65],[-3.5,-4.6],[3.9,6.6],[-6.7,6.5]]){
   const debris=group(scenery,x,.14,z);debris.rotation.set(-.26,range(-1,1),range(-.4,.4))
   plate(debris,dark,0,0,0,1.65,.68,.5)
   plate(debris,'#9981bb',0,.03,.21,1.55,.57,.15)
   for(let j=-3;j<=3;j++)box(debris,j===1?'!#ff7e40':dark,j*.17,0,.298,.075,.28,.05).rotation.z=-.32
   tube(debris,'#fe8b31',[[.72,0,0],[1,.45,.1],[1.1,.23,.5],[.9,-.3,.7]],.04)
   obstacles.push([x,z,.63]);pool(world,'#321038',x,.017,z,3,2)
 }
 const crate=group(scenery,-6,.42,4.6);crate.rotation.y=.7
 plate(crate,dark,0,0,0,1.4,.95,1)
 for(let x of [-.48,.48])box(crate,'#f88b33',x,0,0,.125,1.03,1.04)
 label(crate,'A • 51',0,0,.52,.76,.3,'#ffca54');obstacles.push([-6,4.6,.77])
 for(let j=0;j<27;j++)rock(range(-7,-3.5),range(-9,-6),range(.4,1.3),range(.54,1.49))
 for(const [x,z] of [[-4.85,7.63],[-6,4.6],beaconSite,[-3.5,2.1],[4.13,-.4],relaySite])shadow(x,z,1.21,.55,1.8)
 bake(scenery)
 const ship=saucer(world)
 obstacles.push([1.2,-14.25,10.36])
 const relayPort=[relaySite[0],.39,relaySite[1]]
 const lines=[
 [[-3.5,.41,2.1],[-2,.1,3.08],[.6,.1,2.35],[1.7,.1,1.33],[2,.1,.18],[4.13,.43,-.4]],
 [[4.13,.43,-.4],[4.5,.1,-.5],[3.5,.1,-1.6],[2.1,.1,-1.55],[.1,.1,-1.8],relayPort],
 [relayPort,[.5,.12,-2.95],[2.95,.1,-4.2],[3.65,1.6,-5.25],[3.8,3.8,-4.6]]]
 const shadows=face(world,new T.CanvasTexture(shade),0,.008,0,32,32,true)
 shadows.rotation.x=-pi/2
 const wires=lines.map(points=>{
   const cable=tube(world,dark,points,.095,36)
   const strand=tube(world,'#f58631',points.map(([x,y,z])=>[x+.1,y-.03,z+.13]),.057,36)
   pen.beginPath()
   for(let k=0;k<=56;k++){
     const {x,y,z}=cable.path.getPointAt(k/56)
     if(y<.56)pen.lineTo(x+.094,z+.11)
   }
   pen.strokeStyle='rgba(38,7,62,.55)';pen.lineWidth=.36;pen.stroke()
   const pulse=glow(world,'#5fffff',0,0,0,1,.85),dot=lump(world,'!#b3ffff',0,0,0,.132,.132,.132)
   return {path:cable.path,pulse,dot,strand,charge:0}
 })
 const dust=new T.BufferGeometry(),pts=[]
 for(let i=0;i<270;i++)pts.push(range(-14,14),rand()**2*6,range(-12,14))
 dust.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const motes=place(world,new T.Points(dust,new T.PointsMaterial({color:'#ffde81',depthWrite:false,size:.042,transparent:true,opacity:.7})))
 return (t,stage,flight)=>{
   ship(t,stage>=3,flight);motes.position.set(Math.sin(t*.23)*2,.15*Math.sin(t),0)
   wires.forEach((wire,i)=>{
     const {path,pulse,dot,strand}=wire
     dot.visible=pulse.visible=stage>i
     if(stage<=i){wire.charge=0;strand.material=mat('#f58631');return}
     if(!wire.charge)wire.charge=t
     const since=t-wire.charge
     if(since>.85)strand.material=mat('!#3eeaff')
     path.getPointAt((since*1.14)%1,dot.position);pulse.position.copy(dot.position)
   })
 }
}
