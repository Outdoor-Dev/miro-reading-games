import * as T from '../crash/assets/three.js'
const vertexShader=`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`
export function inkPass(renderer,eyes){
 const paper=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1)})
 const haze=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const unit=new T.Vector2(),size=new T.Vector2()
 const uniforms={dim:{value:false},overlay:{value:false},page:{value:paper.texture},depth:{value:paper.depthTexture},glare:{value:haze.texture},unit:{value:unit},planes:{value:new T.Vector2()},width:{value:1}}
 const glow=new T.ShaderMaterial({vertexShader,uniforms:{page:uniforms.page,unit:uniforms.unit},
  fragmentShader:`varying vec2 v;uniform sampler2D page;uniform vec2 unit;
   void main(){
    vec3 sum=vec3(0.);
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec3 q=texture2D(page,v+unit*vec2(float(i),float(j))*2.).rgb;
     sum+=q*smoothstep(.72,1.,max(q.r,max(q.g,q.b)));
    }
    gl_FragColor=vec4(sum/9.,1.);
   }`})
 const finish=new T.ShaderMaterial({vertexShader,uniforms,depthTest:false,depthWrite:false,fragmentShader:`
   varying vec2 v;
   uniform sampler2D page,depth,glare;
   uniform vec2 unit,planes;
   uniform float width;
   uniform bool dim,overlay;
   float z(vec2 uv){return planes.x/(1.-texture2D(depth,uv).x*(1.-planes.x/planes.y));}
   void main(){
    if(overlay && texture2D(depth,v).x>=1.)discard;
    vec2 x=vec2(unit.x*width,0.),y=vec2(0.,unit.y*width);
    float d=z(v);
    float edge=max(max(abs(d-z(v-x)),abs(d-z(v+x))),max(abs(d-z(v-y)),abs(d-z(v+y))));
    float ink=smoothstep(.038,.105,edge/d);
    vec3 c=texture2D(page,v).rgb;
    vec3 light=texture2D(glare,v).rgb*.24;
    for(int i=0;i<6;i++){
      float a=1.0472*float(i);
      light+=.126*texture2D(glare,v+unit*vec2(cos(a),sin(a))*6.).rgb;
    }
    c=mix(c,vec3(.003,.001,.013),ink*.60);
    c+=light*.14;
    c*=1.04-.32*dot(v-.5,v-.5);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),glow),lens=new T.OrthographicCamera()
 quad.frustumCulled=false
 function draw(scene,camera,economy){
   renderer.getDrawingBufferSize(size)
   const {x,y}=size
   paper.setSize(x,y);haze.setSize(Math.ceil(x/(economy?9:5)),Math.ceil(y/(economy?9:5)))
   unit.set(1/x,1/y);uniforms.width.value=Math.max(.75,y/825)
   renderer.setRenderTarget(paper);renderer.render(scene,camera)
   quad.material=glow;renderer.setRenderTarget(haze);renderer.render(quad,lens)
   quad.material=finish;renderer.setRenderTarget(null);renderer.render(quad,lens)
 }
 draw.dispose=()=>{for(const a of [paper,haze,glow,finish,quad.geometry])a.dispose()}
 return draw
}
export function daylight(scene,renderer,mobile,run=false){
 const [sun,rim]=scene.children.filter(c=>c.isDirectionalLight)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 scene.children.find(c=>c.isHemisphereLight).intensity=1.27
 rim.intensity=.92;sun.intensity=3.05
 const z=run?-32:-18
 sun.position.set(-26,32,z+14);sun.target.position.set(0,0,z);scene.add(sun.target)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1024:2048)
 const d=run?43:32
 Object.assign(sun.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:.2,far:109})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00027;sun.shadow.normalBias=.038
 scene.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.transparent)o.castShadow=o.receiveShadow=true})
 return ()=>{sun.shadow.dispose();renderer.shadowMap.enabled=false;renderer.shadowMap.autoUpdate=true}
}
