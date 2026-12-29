// Small shared mesh palette. Static instances and swaying reef geometry are
// collected at construction, leaving just mechanisms and animals articulated.
import * as T from '../crash/assets/three.js'
export {T}
export const pi=Math.PI,tau=2*pi,{sin,cos}=Math,navy=0x171138,gold=0xffad27,lemon=0xffed7a,teal=0x028697,coral=0xff4635,cyan=0x47fffb
export function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
export function group(parent,x=0,y=0,z=0){
 const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
}
export function art(scene){
 const clock={value:0},geo=new Map(),paints=new Map(),textures=new Set(),animations=[]
 function shape(key,make){if(!geo.has(key))geo.set(key,make());return geo.get(key)}
 function paint(color,kind=''){
  if(color.isMaterial)return color
  const id=color+kind
  if(!paints.has(id)){
   const m=kind==='lit'?new T.MeshBasicMaterial({color}):new T.MeshPhongMaterial({color,shininess:kind==='metal'?46:14,specular:kind==='metal'?0xffd196:0x203049})
   if(kind==='reef'||kind==='leaf'){
    m.onBeforeCompile=s=>{
     s.uniforms.waterTime=clock
     s.vertexShader='uniform float waterTime; varying vec3 oceanPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
     vec4 pt=vec4(transformed,1.);
     #ifdef USE_INSTANCING
      pt=instanceMatrix*pt;
     #endif
     oceanPos=(modelMatrix*pt).xyz;
     ${kind==='leaf'?'transformed.x+=.19*sin(waterTime*1.6+oceanPos.z*.62+oceanPos.x*.4+oceanPos.y*.42)*(position.y+.8);':''}
     #include <project_vertex>`)
     s.fragmentShader='uniform float waterTime; varying vec3 oceanPos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec2 p=oceanPos.xz*2.+oceanPos.y*.6;
     float u=sin(p.x+sin(p.y+waterTime*.66))+cos(p.y+sin(p.x*.71+waterTime*.58));
     float glint=1.-smoothstep(.01,.18,abs(u));
     float caustic=pow(max(0.,1.-abs(sin(p.x*2.1+sin(p.y*2.+waterTime))+cos(p.y*2.2+sin(p.x*2.+waterTime*.73)))),6.);
     outgoingLight*=.89+.095*sin(oceanPos.y*8.+sin(oceanPos.x*3.)+oceanPos.z)+.045*cos(oceanPos.x*18.+oceanPos.z*17.);
     outgoingLight+=vec3(.09,.29,.26)*(glint+.65*caustic)*max(.1,normal.y+.07);
     #include <opaque_fragment>`)
    }
    m.customProgramCacheKey=()=>kind
   }
   paints.set(id,m)
  }
  return paints.get(id)
 }
 function mesh(p,g,c,x,y,z,w=1,h=1,d=1,k=''){
  const o=new T.Mesh(g,paint(c,k));o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o
 }
 const oval=(p,c,x,y,z,w,h=w,d=w,k='')=>mesh(p,Math.max(w,h,d)<.22||k==='leaf'?shape('bud',()=>new T.SphereGeometry(1,6,4)):shape('ball',()=>new T.SphereGeometry(1,11,7)),c,x,y,z,w,h,d,k)
 function rock(p,c,x,y,z,w,h,d){
  const geo=shape('stone',()=>{
   const b=new T.SphereGeometry(1,11,8),v=b.attributes.position
   for(let i=0;i<v.count;i++){
    const x=v.getX(i),y=v.getY(i),z=v.getZ(i),r=1+.079*sin(5*x+2*z)*cos(y*5)+.056*cos(7*z-3*y)
    v.setXYZ(i,x*r,.93*y+.08*sin(5*x+2*z),z*r)
   }
   b.computeVertexNormals();return b
  })
  return mesh(p,geo,c,x,y,z,w,h,d,'reef')
 }
 const box=(p,c,x,y,z,w,h,d,k='')=>mesh(p,shape('box',()=>new T.BoxGeometry()),c,x,y,z,w,h,d,k)
 const drum=(p,c,x,y,z,r,h,k='',ratio=1,n=24)=>mesh(p,shape('c'+ratio+':'+n,()=>new T.CylinderGeometry(ratio,1,1,n)),c,x,y,z,r,h,r,k)
 const ring=(p,c,x,y,z,r,t,k='',arc=tau)=>mesh(p,shape('r'+t/r+':'+arc+':'+(r<.45),()=>new T.TorusGeometry(1,t/r,r<.45?5:7,Math.max(12,Math.floor((r<.45?19:40)*arc/tau)),arc)),c,x,y,z,r,r,r,k)
 function rod(p,c,a,b,r,k='',ratio=1,n=8){
  const v=new T.Vector3(...a),e=new T.Vector3(...b),o=drum(p,c,...v.clone().lerp(e,.5).toArray(),r,v.distanceTo(e),k,ratio,n)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),e.sub(v).normalize());return o
 }
 function tube(p,c,pts,r,k='metal'){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),Math.max(12,pts.length*4),r,8,false),c,0,0,0,1,1,1,k)
 }
 function texture(w,h,draw){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h
  const ctx=cv.getContext('2d');draw(ctx,w,h)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;textures.add(map);return map
 }
 function plane(p,map,x,y,z,w,h,transparent=false){
  const mat=new T.MeshBasicMaterial({map,transparent,depthWrite:!transparent})
  return mesh(p,shape('plane',()=>new T.PlaneGeometry()),mat,x,y,z,w,h,1)
 }
 function sign(p,text,x,y,z,w,h,color='#ffed99',bg='#151235'){
  const map=texture(512,104,c=>{
   c.fillStyle=bg;c.fillRect(0,0,512,104)
   c.fillStyle=color;c.textAlign='center';c.font='bold 65px Body, sans-serif';c.fillText(text,256,74,490)
  })
  return plane(p,map,x,y,z,w,h)
 }
 function animate(o,fn){o.userData.moving=true;animations.push(fn);return o}
 function batch(root){
  root.updateWorldMatrix(true,true)
  const inv=root.matrixWorld.clone().invert(),sets=new Map()
  function index(o){
   if(o.userData.moving)return
   if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent&&!o.material.map&&!o.children.length){
    const key=o.geometry.id+':'+o.material.id+(o.matrixWorld.elements[14]<-32?':'+Math.floor(o.matrixWorld.elements[14]/30):'')
    if(!sets.has(key))sets.set(key,[])
    sets.get(key).push(o)
   }
   for(let a of o.children)index(a)
  }
  index(root)
  for(const list of sets.values()){
   if(list.length<2)continue
   const inst=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
   list.forEach((m,i)=>{inst.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));m.removeFromParent()})
   root.add(inst)
  }
  function prune(o){for(const c of [...o.children])if(c.isGroup&&!c.userData.moving){prune(c);if(!c.children.length)c.removeFromParent()}}
  prune(root)
 }
 function dispose(){
  const geometries=new Set(geo.values()),materials=new Set(paints.values())
  scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material)})
  for(const o of [...textures,...geometries,...materials])o.dispose()
  scene.clear();animations.length=0
 }
 return {scene,mesh,oval,rock,box,drum,ring,rod,tube,sign,texture,plane,animate,batch,dispose,paint,clock,update(t,dt){clock.value=t;for(let fn of animations)fn(t,dt)}}
}
