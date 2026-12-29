// Shared ink pipeline. A three-band key, cool fill and printed shadow hatching
// are evaluated in world space. No per-light shadow maps or cloned meshes.
import * as T from './assets/three.js'
export const lighting={value:0}
export function enamel(color){
 return new T.ShaderMaterial({
  uniforms:{base:{value:new T.Color(color)},power:lighting},
  vertexShader:`
   varying vec3 n,p;
   void main(){
    n=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
    vec4 w=modelMatrix*vec4(position,1.);
    p=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
   }`,
  fragmentShader:`
   uniform vec3 base;
   uniform float power;
   varying vec3 n,p;
   void main(){
    vec3 eye=normalize(cameraPosition-p),N=normalize(n);
    float sun=dot(N,normalize(vec3(-.86,.66,.26)));
    float key=smoothstep(.02,.065,sun),hit=smoothstep(.65,.69,sun);
    float rim=1.-smoothstep(.08,.29,abs(dot(eye,N)));
    vec3 lit=base*mix(vec3(.27,.10,.56),vec3(1.12,.72,1.34),key);
    lit+=hit*base*vec3(.77,.39,.03);
    lit+=rim*(vec3(.015,.39,.66)*(1.-key)+vec3(.97,.06,.31)*key)*.75;
    float hatch=sin(dot(p,vec3(99.,74.,53.)));
    lit*=1.-.43*(1.-key)*smoothstep(.44,.49,hatch)*(1.-smoothstep(.5,1.9,fwidth(hatch)));
    vec3 spill=p-vec3(-2.6,1.6,-6.9);
    lit+=vec3(.14,1.,.01)*max(0.,1.-dot(spill,spill)*.073)*(.25+key);
    lit+=vec3(.02,.32,.68)*power*max(0.,1.-length(p-vec3(2.,1.,-4.))*.22);
    float fog=smoothstep(13.,62.,length(p-cameraPosition));
    gl_FragColor=vec4(mix(lit,vec3(.32,.018,.57),fog*.81),1.);
   }`
 })
}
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
    c=mix(c,vec3(.003,.001,.013),ink*.91);
    c+=light*.32;
    c*=1.05-.43*dot(v-.5,v-.5);
    // Recede nearby hardware so its in-world labels cannot be mistaken
    // for a second interactive panel. Keep perspective and edges intact.
    if(dim){
      float room=smoothstep(3.2,4.8,d);
      c=c*mix(.012,.26,room)+vec3(.004,.003,.018);
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),glow)
 quad.frustumCulled=false
 const lens=new T.OrthographicCamera()
 // Finish each view with its own depth before reusing the targets. In
 // particular, a cleared inspection depth buffer must never ink the world.
 function paint(scene,camera,dim,overlay){
   uniforms.planes.value.set(camera.near,camera.far)
   uniforms.dim.value=dim;uniforms.overlay.value=overlay
   renderer.setRenderTarget(paper);renderer.render(scene,camera)
   quad.material=glow;renderer.setRenderTarget(haze);renderer.render(quad,lens)
   quad.material=finish;renderer.setRenderTarget(null)
   if(overlay)renderer.autoClear=false
   renderer.render(quad,lens)
 }
 return (scene,camera,economy)=>{
   renderer.getDrawingBufferSize(size)
   const {x,y}=size
   paper.setSize(x,y);haze.setSize(Math.ceil(x/(economy?9:5)),Math.ceil(y/(economy?9:5)))
   unit.set(1/x,1/y);uniforms.width.value=Math.max(.79,y/690)
   // The complete room, including the real machine, always uses the player's
   // lens and layer mask. Only the separate control surface is off-axis.
   const inspecting=camera!==eyes
   paint(scene,eyes,inspecting,false)
   if(!inspecting)return
   const sky=scene.background,clear=renderer.autoClear
   try{
     scene.background=null
     paint(scene,camera,false,true)
   }finally{
     renderer.autoClear=clear;scene.background=sky
   }
 }
}
