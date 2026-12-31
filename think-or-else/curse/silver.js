import * as T from '../crash/assets/three.js'
// Only the nearby mirror needs parallax. Share a single clipped reflection
// between the galleries. Distant facets sample the court's light probe.
export function silver(scene,renderer,shop,mobile){
 const size=mobile?384:768
 const map=shop.own(new T.WebGLRenderTarget(size,size))
 const reflected=new T.PerspectiveCamera(),projection=new T.Matrix4()
 const live=shop.own(new T.ShaderMaterial({
  uniforms:{silver:{value:map.texture},reflection:{value:projection}},
  vertexShader:`uniform mat4 reflection;varying vec4 uvw;
  void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   uvw=reflection*p;gl_Position=projectionMatrix*viewMatrix*p;
  }`,
  fragmentShader:`uniform sampler2D silver;varying vec4 uvw;
  void main(){
   vec2 p=uvw.xy/uvw.w*.5+.5;
   gl_FragColor=vec4(texture2D(silver,p).rgb*vec3(.88,.96,1.)+vec3(.03,.06,.08),1.);
   #include <colorspace_fragment>
  }`
 }))
 const distant=shop.own(new T.MeshBasicMaterial({envMap:shop.au.envMap,color:0xe0faff}))
 let active,last=-1
 const origin=new T.Vector3(),normal=new T.Vector3(),aim=new T.Vector3(),plane=new T.Plane(),clip=new T.Vector4(),corner=new T.Vector4()
 function change(gear,mat){
  gear.traverse(o=>{if(o.material===live||o.material===distant)o.material=mat})
 }
 function update(cam,seals,t){
  const selected=cam.position.x<0?seals[4]:seals[1]
  const {gear}=selected
  gear.getWorldPosition(origin)
  normal.set(0,0,1).transformDirection(gear.matrixWorld)
  aim.subVectors(cam.position,origin)
  const next=aim.length()<7&&aim.dot(cam.getWorldDirection(reflected.up))<.5&&aim.dot(normal)>.35?gear:null
  if(next!==active){
   if(active)change(active,distant)
   active=next;last=-1
   if(next)change(active,live)
  }
  if(!active||t-last<(mobile?.09:.033))return
  last=t
  reflected.position.copy(aim.reflect(normal)).add(origin)
  reflected.up.set(0,1,0).applyQuaternion(cam.quaternion).reflect(normal)
  reflected.lookAt(cam.getWorldDirection(aim).reflect(normal).add(reflected.position))
  reflected.updateMatrixWorld()
  const lens=reflected.projectionMatrix.copy(cam.projectionMatrix)
  // The looking glass itself becomes the near plane.
  plane.setFromNormalAndCoplanarPoint(normal,origin).applyMatrix4(reflected.matrixWorldInverse)
  clip.set(...plane.normal.toArray(),plane.constant)
  corner.set(Math.sign(clip.x),Math.sign(clip.y),1,1).applyMatrix4(cam.projectionMatrixInverse)
  clip.multiplyScalar(2/clip.dot(corner))
  const e=lens.elements
  e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w
  reflected.projectionMatrixInverse.copy(lens).invert()
  projection.multiplyMatrices(lens,reflected.matrixWorldInverse)
  const old=renderer.getRenderTarget()
  try{
   gear.visible=false;renderer.setRenderTarget(map);renderer.render(scene,reflected)
  }finally{gear.visible=true;renderer.setRenderTarget(old)}
 }
 return {distant,update}
}
