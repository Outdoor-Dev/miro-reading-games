import {T,group,pi,sin,cyan,navy,gold} from './art.js'

// Hand lamp, local +Y points out of the reflector.
export function lamp(A,parent){
 const g=group(parent)
 const {drum,ring,box}=A
 drum(g,navy,0,-.19,0,.24,1.33,'metal')
 for(let j=-3;j<=2;j++)drum(g,j%2?gold:0xe47811,0,j*.183-.2,0,.254,.124,'metal')
 drum(g,navy,0,.43,0,.25,.46,'metal',1.84)
 drum(g,gold,0,.72,0,.45,.17,'metal')
 drum(g,0xf2ffff,0,.812,0,.378,.035,'lit')
 ring(g,cyan,0,.82,0,.377,.021,'lit').rotation.x=pi/2
 box(g,navy,0,.11,.26,.26,.38,.1)
 box(g,cyan,0,.11,.33,.16,.18,.06,'lit')
 ring(g,gold,0,-.91,0,.12,.034)
 A.batch(g);g.userData.moving=true
 return g
}
export function diveLight(A,cam,level){
 const spot=new T.SpotLight(0xfff4d5,0,26,.59,.79,.21)
 A.scene.add(spot,spot.target)
 const volume=new T.ShaderMaterial({
  blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;void main(){
    float f=1.-v.y;
    float ray=.54+.46*pow(abs(sin(v.x*59.7)),4.);
    gl_FragColor=vec4(.33,.77,1.,.153*ray*smoothstep(0.,.06,f)*pow(1.-f,2.));
  }`})
 const mist=new T.Mesh(new T.CylinderGeometry(.064,3.35,10,36,1,true).translate(0,-5,0),volume)
 A.scene.add(mist)
 const down=new T.Vector3(0,-1,0),axis=new T.Vector3()
 return on=>{
  mist.visible=on
  spot.intensity=on?(level===2?12.6:10.5):0
  if(!on)return
  // A position just outside the diver's shoulder prevents near-field glare.
  spot.position.set(.29,-.161,-1.55).applyQuaternion(cam.quaternion).add(cam.position)
  spot.target.position.set(0,0,-9).applyQuaternion(cam.quaternion).add(cam.position)
  mist.position.copy(spot.position)
  mist.quaternion.setFromUnitVectors(down,axis.subVectors(spot.target.position,spot.position).normalize())
 }
}

// A receding shaft of surface light. The deep scenes have no sun.
export function twilight(A,s,racing){
 const {scene,animate}=A,abyss=s===3
 const ambient=new T.HemisphereLight(abyss?0xbcc6ff:0x68c2ff,abyss?0xc651ff:0x7350af,abyss?1.33:racing?1.64:.49)
 const edge=new T.DirectionalLight(abyss?0xff55bd:0x54bcff,abyss?1.85:racing?1.02:.91)
 edge.position.set(-6,7,-6);scene.add(ambient,edge)
 const core=new T.PointLight(abyss?0x27fcff:0x18cfee,0,abyss?31:16,1)
 core.position.set(0,abyss?7:4,racing?-15:-12);scene.add(core)
 const sky=new T.Mesh(new T.SphereGeometry(130,32,16),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{violet:{value:abyss?1:0},time:A.clock},
  vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 ray;uniform float violet,time;
  void main(){
   vec3 n=normalize(ray);
   float h=smoothstep(-.32,1.,n.y);
   float fog=pow(.5+.5*sin(n.x*9.+n.z*7.+time*.26+2.*cos(n.z*6.-time*.2)+n.y*4.),3.);
   vec3 sea=vec3(.001,.004,.023)+vec3(.002,.055,.132)*h;
   float fold=sin(n.x*5.+time*.35)+.6*cos(n.z*7.-time*.27);
   float glow=pow(max(0.,1.-abs(n.y-.51+.16*fold)),6.);
   vec3 voidSea=vec3(.022,.002,.084)+h*vec3(.07,.001,.19)+vec3(.08,.021,.24)*fog;
   voidSea+=glow*(.38+.62*fog)*mix(vec3(.02,.39,.68),vec3(.85,.008,.55),.5+.49*sin(6.*n.x+time*.18));
   gl_FragColor=vec4(mix(sea,voidSea,violet),1.);
   #include <colorspace_fragment>
  }`
 }))
 scene.add(sky)
 animate(core,t=>{core.intensity=(abyss?33:5.3)*(1+.16*sin(t*2.6))})
}

export function descent(A){
 const {scene,animate}=A
 const glow=new T.HemisphereLight(0x84efff,0x9a6cee,0)
 scene.add(glow)
 const fog=scene.fog,deep=fog.color.clone(),blue=new T.Color(0x005484)
 animate(glow,t=>{
  const mix=T.MathUtils.smoothstep(t,.15,1.78)
  glow.intensity=1.95*(1-mix)
  fog.color.copy(blue).lerp(deep,mix)
  fog.density=.066-mix*.014
 })
}
