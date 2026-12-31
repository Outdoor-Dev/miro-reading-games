// Reusable, self-lit display models. The world camera and renderer never
// participate in the turntable or in the reaction animations.
import * as T from '../crash/assets/three.js'
export const ink='#180d2b',cream='#fff2df',pink='#ff2281',gold='#ffbd2e',aqua='#31f6ff'
const materials=new Map(),pi=Math.PI
const outline=new T.ShaderMaterial({
 side:T.BackSide,vertexShader:`void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 p.xyz+=normalize(normalMatrix*normal)*.018;
 gl_Position=projectionMatrix*p;}`,
 fragmentShader:'void main(){gl_FragColor=vec4(.065,.021,.1,1.);}'})
function paint(hex){
 if(!materials.has(hex))materials.set(hex,new T.ShaderMaterial({
   uniforms:{tint:{value:new T.Color(hex)}},
   vertexShader:`varying vec3 n;
    void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 n;uniform vec3 tint;
    void main(){
     vec3 N=normalize(n);
     float key=dot(N,normalize(vec3(-.44,.86,.76)));
     float light=.47+.27*smoothstep(-.18,.01,key)+.34*smoothstep(.27,.34,key);
     vec3 c=tint*vec3(light,light,light+.12)+vec3(.016,.003,.04)*(1.-key);
     float rim=(1.-smoothstep(.08,.34,N.z));
     c+=mix(vec3(.08,.78,1.),vec3(1.,.028,.43),smoothstep(-.42,.36,N.x))*rim*.88;
     c+=vec3(1.,.88,1.)*.16*smoothstep(.93,.98,dot(N,normalize(vec3(-.3,.5,1.))));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`}))
 return materials.get(hex)
}
const sphere=new T.SphereGeometry(1,28,18),cube=new T.BoxGeometry()
export function group(p,x=0,y=0,z=0){
 const g=new T.Group();p.add(g);g.position.set(x,y,z);return g
}
function shape(p,geometry,c,x,y,z,edge=true){
 const m=new T.Mesh(geometry,paint(c));p.add(m);m.position.set(x,y,z)
 if(edge)m.add(new T.Mesh(geometry,outline))
 return m
}
export function oval(p,c,x,y,z,w,h=w,d=w,edge=true){
 const m=shape(p,sphere,c,x,y,z,edge);m.scale.set(w,h,d);return m
}
export function block(p,c,x,y,z,w,h,d,edge=true){
 const m=shape(p,cube,c,x,y,z,edge);m.scale.set(w,h,d);return m
}
export function badge(p,c,x,y,z,points,thick=.04){
 const s=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)));s.closePath()
 return shape(p,new T.ExtrudeGeometry(s,{depth:thick,bevelSegments:2,bevelSize:.012,bevelThickness:.012}),c,x,y,z)
}
export function cord(p,c,r,pts,edge=false){
 const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
 return shape(p,new T.TubeGeometry(path,18,r,9,false),c,0,0,0,edge)
}
export function link(p,c,r,start,end){
 const a=new T.Vector3(...start),b=new T.Vector3(...end),d=b.clone().sub(a)
 const piece=oval(p,c,...a.lerp(b,.5).toArray(),r,d.length()/2+r*.48,r)
 piece.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return piece
}
export function star(p,c,x,y,z,r){
 return badge(p,c,x,y,z,Array.from({length:10},(_,i)=>{
   const a=i*pi/5,d=r*(i%2?.47:1);return [Math.sin(a)*d,Math.cos(a)*d]
 }))
}
// A continuous curved, tapered plume. Split bands follow the curve.
function plume(p,path,width,colors){
 const spline=new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v)))
 const steps=36,sides=16,frames=spline.computeFrenetFrames(steps,false)
 for(let k=0;k<colors.length;k++){
   const geo=new T.BufferGeometry(),xyz=[],idx=[]
   const a=Math.round(k*steps/colors.length),b=Math.round((k+1)*steps/colors.length)
   for(let i=a;i<=b;i++){
     const t=i/steps,center=spline.getPointAt(t),r=width*Math.pow(Math.sin(pi*(.08+t*.92)),.49)*(.53+t)
     for(let j=0;j<sides;j++){
       const rad=2*pi*j/sides
       const v=center.clone().addScaledVector(frames.normals[i],r*Math.cos(rad)).addScaledVector(frames.binormals[i],r*Math.sin(rad))
       xyz.push(v.x,v.y,v.z)
       if(i>a){
         const u=(i-a)*sides+j,w=(i-a)*sides+(j+1)%sides
         idx.push(u-sides,w-sides,w,w,u,u-sides)
       }
     }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(idx);geo.computeVertexNormals()
   shape(p,geo,colors[k],0,0,0)
 }
}
export const bolt=[[.01,.14],[-.105,-.012],[-.01,-.012],[-.05,-.15],[.11,.04],[.015,.04]]
function equipment(body,head){
 const fins=group(body,0,1.31,-.34),orbit=group(head,0,1.02,0),cuffs=group(body)
 block(fins,ink,0,0,0,.57,.86,.3)
 for(const s of [-1,1]){
   const wing=group(fins,s*.13,0,-.13)
   wing.rotation.y=s*.3
   for(let i=0;i<3;i++){
     const h=.28-i*.215,r=1.3-i*.13
     badge(wing,gold,0,0,0,[[.06,h],[r,h+.48-.10*i],[r-.17,h+.19-.10*i],[.11,h-.17]].map(([x,y])=>[x*s,y]),.07)
     cord(wing,'#fff888',.022,[[s*.22,h,.095],[s*(r-.18),h+.34-i*.10,.095]])
   }
   const boot=group(cuffs,.327*s,.21,.05)
   oval(boot,aqua,0,0,0,.257,.106,.35)
   for(let i=0;i<2;i++)badge(boot,aqua,.24*s,0,-.14,[[0,0],[.04,.19],[.18,.26],[.11,.04]]).rotation.y=s*1.38
 }
 shape(orbit,new T.TorusGeometry(.67,.036,9,56),pink,0,0,0).rotation.x=pi/2
 for(let j=0;j<3;j++){
   const a=j*pi*2/3
   star(orbit,'#ffeb45',.67*Math.sin(a),0,.67*Math.cos(a),.114).rotation.y=a
 }
 const phones=group(head),crown=group(head,0,.56,.18),comet=group(body)
 for(const side of [-1,1]){
   for(const [size,offset,color] of [[.288,.82,ink],[.225,.91,aqua],[.163,.97,pink]])
     oval(phones,color,side*offset,.035,.21,.105,size,size)
 }
 for(let i=-2;i<=2;i++){
   const h=i===0?.39:Math.abs(i)===1?.26:.3
   const path=[[-.104,0],[.104,0],[.08,h-.12],[0,h],[-.08,h-.12]]
   badge(crown,gold,i*.168,.01,.404-i*i*.018,path)
   oval(crown,i%2?pink:aqua,i*.168,.13,.462-i*i*.018,.046)
 }
 oval(comet,ink,0,0,0,.225,.221,.21)
 oval(comet,pink,0,0,-.07,.248,.233,.174)
 for(const sign of [-1,1])oval(comet,aqua,sign*.081,.02,.204,.029,.065,.02,false)
 for(let j=0;j<4;j++)star(comet,j%2?gold:aqua,.085*j,.04*j,-.28-j*.16,.095-j*.017)
 for(const s of [-1,1]){
  oval(comet,gold,.25*s,.01,0,.16,.21,.053)
  oval(phones,gold,.87*s,.08,.24,.08,.23,.21)
  oval(cuffs,gold,.33*s,.3,.3,.18,.08,.074)
  oval(fins,aqua,.76*s,.33,0,.36,.054,.2)
 }
 oval(crown,gold,0,.31,.44,.18,.24,.066)
 oval(crown,aqua,0,.35,.5,.08,.14,.062)
 oval(orbit,gold,0,0,.68,.16)
 return {fins,boots:cuffs,orbit,phones,comet,crown}
}
export function crewFigure(i){
 const cat=i===0,mask=i===1
 const fur=['#a771cb','#887081','#ff841f'][i],light=['#ffdbf9','#fff0df','#ffda92'][i]
 const dark=['#513579','#352039','#ab371b'][i],iris=['#b3fa28','#aaf3ff','#ffd024'][i]
 const suit=mask?'#7231bd':'#382451',trim=cat?pink:mask?'#b46bff':gold
 const root=new T.Group(),body=group(root),chest=group(body,0,1.04,0),head=group(chest,0,1.16,0)
 const tail=group(chest,0,-.29,-.17),arms=[],eyes=[],ears=[]
 const path=cat?[[0,0,0],[-.47,.12,-.45],[-1,.34,-.64],[-1.22,1,-.59],[-.91,1.42,-.57]]:
 mask?[[0,0,0],[-.46,-.08,-.41],[-1.13,.08,-.5],[-1.36,.6,-.52],[-1.17,.97,-.44]]:
 [[0,0,0],[-.6,.1,-.48],[-1.02,.53,-.66],[-1.09,1.08,-.67],[-.65,1.42,-.63],[-.31,1.15,-.57]]
 plume(tail,path,cat?.25:mask?.34:.42,mask?[dark,light,dark,light,dark,light,dark]:[dark,fur,fur,light])
 oval(chest,suit,0,.13,0,.45,.58,.347)
 oval(chest,ink,0,-.217,0,.45,.116,.362)
 block(chest,trim,0,-.215,.361,.181,.121,.05)
 for(const s of [-1,1]){
   const boot=group(body,.327*s,.24,.05)
   link(body,suit,.193,[s*.2,1,0],[s*.33,.34,0])
   oval(boot,cream,0,-.132,.052,.244,.086,.376)
   oval(boot,dark,0,-.02,.05,.241,.173,.34)
   oval(boot,light,0,-.062,.248,.234,.115,.185)
   oval(boot,suit,0,.114,-.025,.218,.115,.225)
   for(let j=0;j<2;j++)block(boot,trim,0,.062+j*.071,.235-j*.035,.275,.032,.04,false)
   const arm=group(chest,.407*s,.42,0);arms.push(arm)
   link(arm,suit,.172,[0,0,0],[.165*s,-.36,.04])
   link(arm,mask?light:fur,.132,[.165*s,-.36,.04],[.193*s,-.61,.16])
   oval(arm,ink,.196*s,-.562,.134,.173,.104,.171)
   oval(arm,trim,.195*s,-.57,.141,.174,.038,.174,false)
   oval(arm,cat?light:fur,.194*s,-.74,.178,.165,.176,.159)
   oval(arm,light,.088*s,-.698,.279,.078,.099,.078)
   oval(arm,suit,0,0,.092,.202,.204,.171)
   if(cat)star(arm,pink,0,0,.269,.11)
   else if(!mask)badge(arm,gold,0,0,.264,bolt)
   else block(arm,aqua,0,0,.257,.18,.049,.036)
 }
 block(chest,ink,0,.146,.348,.062,.57,.037)
 for(let i=0;i<5;i++)block(chest,cream,0,i*.074,.373,.076,.02,.014,false)
 const collar=group(chest,0,.562,0)
 oval(collar,cat?pink:suit,0,0,0,.536,.187,.451)
 if(cat){
   const scarf=group(collar,.35,0,-.22)
   for(const d of [1,-1])badge(scarf,pink,0,0,0,[[0,.12],[.41,.07],[.86,.18*d],[1,.13*d],[.88,-.03+.17*d],[.92,-.17+.17*d],[.38,-.12],[0,-.09]]).rotation.x=d*.7
 }else if(mask){
   const radio=group(chest,0,.17,.391)
   block(radio,ink,0,0,0,.39,.334,.13)
   oval(radio,aqua,0,0,.082,.117,.117,.03)
   oval(radio,ink,0,0,.11,.056,.056,.019,false)
 }
 const skull=mask?'#6123aa':fur
 oval(head,skull,0,.033,-.066,.889,.755,.714)
 if(mask)oval(head,fur,0,-.066,.24,.799,.589,.571)
 // Pointed ears, tufts and carved cheek silhouettes.
 for(const s of [-1,1]){
   const ear=group(head,.59*s,.381,-.084);ears.push(ear)
   badge(ear,fur,0,0,0,[[-.33*s,.048],[.164*s,.54],[.247*s,-.075]],.115)
   badge(ear,'#ff6596',0,0,.14,[[-.161*s,.051],[.14*s,.412],[.174*s,.016]])
   for(let j=0;j<2;j++)badge(head,j?light:fur,0,0,.105,[[.54,-.06],[.966-j*.05,-.052-j*.15],[.74,-.326-j*.131],[.44,-.463]].map(([x,y])=>[s*x,y]))
   if(cat)for(let j=0;j<3;j++)link(head,cream,.011,[s*.37,-.23-j*.06,.772],[s*.92,-.17-j*.12,.73])
   if(!cat&&!mask)badge(head,fur,0,.57,.06,[[0,.04],[s*.23,.4],[s*.37,.07]],.11)
   if(mask)badge(head,dark,0,.02,.68,[[s*.45,.12],[s*.85,.23],[s*.57,-.17]],.08)
   if(mask)oval(head,dark,s*.384,-.038,.672,.384,.246,.123).rotation.z=s*.22
   oval(head,light,s*.219,-.287,.595,.358,.222,.182,false)
   const eye=group(head,.348*s,.006,mask?.765:.601);eyes.push(eye)
   eye.rotation.y=s*.4;eye.rotation.z=s*.26
   oval(eye,ink,0,0,0,.265,.206,.095)
   oval(eye,cream,0,-.012,.019,.248,.173,.106,false)
   oval(eye,iris,-.049*s,-.015,.103,.138,.157,.055,false)
   oval(eye,ink,-.056*s,-.008,.147,.077,.138,.031,false)
   oval(eye,'#ffffff',-.07*s,.067,.178,.04,.045,.012,false)
   cord(eye,ink,.035,[[-.237*s,.034,.071],[-.06*s,.138,.119],[.156*s,.156,.082],[.301*s,.19,0]])
   cord(eye,dark,.041,[[-.211*s,.245,.029],[0,.284,.036],[.14*s,.26,.01]])
 }
 oval(head,mask?ink:dark,0,-.183,.794,.091,.057,.065)
 cord(head,ink,.019,[[-.132,-.329,.771],[0,-.369,.78],[.177,-.335,.78],[.262,-.269,.771]])
 if(!cat&&!mask)for(const s of [-1,1])block(head,cream,.554,-.189,.627,.173,.048,.046).rotation.z=s*.71
 if(mask){
   const hood=group(head)
   cord(hood,suit,.082,[[-.779,-.086,.42],[-.62,.362,.534],[0,.601,.552],[.62,.362,.534],[.779,-.086,.42]],true)
   oval(hood,cream,0,.568,.592,.165,.141,.069)
   for(const s of [-1,1])oval(hood,ink,.063*s,.566,.651,.048,.053,.024,false)
   for(let j=-1;j<=1;j++)block(hood,cream,.058*j,.435,.622,.03,.08,.043,false)
   plume(head,[[0,.57,-.1],[-.131,.846,-.13],[-.469,.937,-.18],[-.651,.791,-.2]],.16,[suit,suit])
 }else{
   for(let j=-1;j<=1;j++)plume(head,[[j*.17,.576,-.08],[j*.18,.78,.02],[j*.205-.143,.956-Math.abs(j)*.08,.049],[j*.22-.29,1-Math.abs(j)*.12,.083]],.114,[fur,light])
   const strap=shape(head,new T.TorusGeometry(.762,.073,8,44),ink,0,.373,-.049)
   strap.rotation.x=pi/2;strap.scale.y=.79
   for(const d of [-1,1]){
     const lens=group(head,d*.341,.459,.467)
     lens.rotation.y=d*.44;lens.rotation.x=-.43
     oval(lens,ink,0,0,0,.345,.25,.107)
     oval(lens,cat?gold:'#fa9232',0,0,.056,.323,.226,.083)
     oval(lens,cat?'#15b4ef':'#ff52ad',0,0,.089,.275,.187,.077)
     for(const j of [0,1])block(lens,cream,-.088+j*.09,.036,.164,.036,.185-j*.048,.007,false).rotation.z=-.59
   }
 }
 const gear=equipment(body,head)
 return {root,gear,arms,animate(t,dance=0,reduce=false){
   chest.position.y=1.04+.026*Math.sin(t*(cat?2:mask?1.65:3.1))
   tail.rotation.z=Math.sin(t*(mask?1:2.4))*(cat?.13:mask?.09:.16)
   head.rotation.z=.059*Math.sin(1.37*t)
   head.rotation.y=.12*Math.sin(t*1.22)
   arms[0].rotation.z=-.12+.078*Math.sin(2*t)
   arms[1].rotation.z=.135+.099*Math.sin(t*2)+(cat?.39:mask?.26:2.19)*Math.pow((1+Math.cos(t*1.86))/2,4)
   eyes.forEach((e,j)=>e.scale.y=1-.948*Math.pow(Math.max(0,Math.cos(1.66*t+1.8+(mask&&j?1.18:0))),65))
   // Ease into a salute, side shuffle or two-paw hop. Secondary motion
   // trails the torso. The whole rig returns to idle on the loop seam.
   const age=2.9-dance,tempo=cat?5:mask?9:12
   const blend=reduce?(dance?1:0):Math.min(1,age*4,dance*4)
   const beat=reduce?.8:Math.sin(age*tempo),lag=reduce?0:Math.sin(age*tempo-.66)
   const phase=(age*(cat?1:mask?3:4)/2.9)%1
   const hop=reduce?0:blend*Math.max(0,Math.sin((phase-.19)*Math.PI/.69))
   const dip=reduce?0:blend*(phase<.19?Math.sin(Math.PI*phase/.19):phase>.88?Math.sin(Math.PI*(phase-.88)/.12):0)
   body.position.x=mask?.27*beat*blend:0
   body.position.y=hop*(cat?.06:mask?.13:.35)
   const stretch=.045*hop-.084*dip
   body.scale.set(1-stretch*.65,1+stretch,1)
   chest.rotation.z=blend*beat*(cat?.23:.12)
   chest.rotation.y=blend*(mask?.48:.19)*lag
   arms[0].rotation.z+=blend*((mask?-1.4+beat:cat?-.6:-2.1+beat*.45)-arms[0].rotation.z)
   arms[1].rotation.z+=blend*((cat?2.5+beat*.32:1.62+beat)-arms[1].rotation.z)
   head.rotation.z-=blend*lag*.25
   if(cat)eyes[1].scale.y*=1-.89*blend*Math.max(0,beat)**6
   tail.rotation.z+=blend*lag*.39
   ears.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.24*dip+.11*lag*blend))
   gear.orbit.rotation.y=t*1.65
   gear.comet.position.set(1.32+.1*Math.sin(t*1.4),2.21+.17*Math.sin(t*2.6),.38)
   gear.comet.rotation.z=.19*Math.cos(t*2.3)
 }}
}
