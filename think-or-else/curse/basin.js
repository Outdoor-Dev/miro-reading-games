import * as T from '../crash/assets/three.js'
import {pi,sin,cos,group,box,ball,drum,hoop,shard,batch,gem} from './art.js'
import {lapis,turq} from './treasury.js'
// Every basin has an actual recessed bed. The same steps define collision and masonry.
const court=[[-5.5,9,7,15],[5.5,9,7,15],[-5.5,25,7,13],[5.5,25,7,13],[0,39,6,5]]
const height=-.24
function steps(x,d,areas){
 for(const [a,b,w,h] of areas){
  const edge=Math.min(w/2-Math.abs(x-a),h/2-Math.abs(d-b))
  if(edge>0)return Math.min(w===6?6:7,Math.ceil(edge/.36))
 }
 return 0
}
export function pools(scene,p,shop,garden,fx,areas=court){
 const {tile,au,ink,own,mesh,relief,rand}=shop
 const faces=group(scene),cloud=group(scene)
 // View-dependent reflections shared by the water and both mirrors via the local environment probe.
 const surface=own(new T.ShaderMaterial({
  uniforms:{clock:{value:0},env:{value:null}},transparent:true,side:T.DoubleSide,depthWrite:false,
  vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:`varying vec3 w;uniform samplerCube env;uniform float clock;
  void main(){
   vec2 p=w.xz;float t=clock;
   float a=sin(p.x*3.+sin(p.y*4.+t)+t)*.027+sin(p.y*17.-t*2.+p.x*3.)*.009;
   float b=sin(p.y*6.+p.x*1.5+t*1.4)*.032+cos(3.*p.x-t)*.025;
   vec3 n=normalize(vec3(a,1.,b));vec3 i=normalize(w-cameraPosition);
   vec3 r=reflect(i,n);float f=pow(1.-abs(dot(n,i)),3.);
   vec3 reflected=textureCube(env,r).rgb;
   vec3 color=mix(vec3(.005,.46,.48),reflected,.27+.66*f);
   float glint=pow(max(0.,dot(r,normalize(vec3(-.65,.67,.34)))),180.);
   color+=vec3(1.,.94,.6)*(glint+smoothstep(.065,.092,b+a)*.5);
   gl_FragColor=vec4(color,.45+.51*f);
   #include <colorspace_fragment>
  }`
 }))
 faces.visible=false
 const plane=own(new T.PlaneGeometry(1,1))
 const caustic=own(new T.ShaderMaterial({uniforms:surface.uniforms,
 vertexShader:`varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`varying vec2 p;uniform float clock;void main(){vec2 a=p*3.;float t=clock*.7;
 float wave=sin(a.x+cos(a.y+t))+cos(a.y+sin(a.x-t))+sin(a.x*.54+a.y*.7+t);
 gl_FragColor=vec4(vec3(.018,.5,.51)+vec3(.27,.61,.44)*pow(1.-abs(sin(wave)),6.),1.);
 #include <colorspace_fragment>
 }`}))
 for(const [x,d,w,h] of areas){
  for(let k=0;k<(w===6?6:7);k++){
   const m=k*.36,y=-.75-k*.46
   for(const s of [-1,1]){
    box(p,k%2?0x1a976f:0x137e87,x+s*(w/2-m-.18),y,-d,.36,.58,h-2*m)
    box(p,k%2?0x1a976f:0x137e87,x,y,-d+s*(h/2-m-.18),w-2*m-.72,.58,.36)
    if(!k){
     box(p,ink,x+s*(w/2+.12),.014,-d,.24,.05,h+.46)
     box(p,au,x+s*(w/2+.12),.05,-d,.038,.034,h+.46)
     box(p,ink,x,.014,-d+s*(h/2+.12),w,.05,.24)
     box(p,au,x,.05,-d+s*(h/2+.12),w,.034,.038)
    }
   }
  }
  const f=mesh(faces,plane,surface,x,height,-d);f.rotation.x=-pi/2;f.scale.set(w,h,1)
  const bed=mesh(faces,plane,caustic,x,w===6?-2.755:-3.21,-d);bed.rotation.x=-pi/2;bed.scale.set(w,h,1)
  if(w!==7)continue
  for(const s of [-1,1]){
   const a=group(p,x+s*1.49,-2.59,-d-s*1.6)
   drum(a,relief,0,.65,0,.38,1.8,.93,18)
   for(let j=0;j<2;j++)drum(a,j?au:lapis,0,1.41+j*.16,0,.46,.16)
   for(let j=0;j<8;j++){
    const X=x+s*(w*.39-rand()*1.4),Z=-d+s*(h*.45-rand()*1.7)
    drum(p,0x168845,X,height+.023,Z,.14+rand()*.35,.035)
    if(j%3===0)garden.lotus(p,X,height+.04,Z,.6)
   }
  }
 }
 for(let j=0;j<26;j++)ball(cloud,j%2?gem:0x6de2ff,0,0,0,.04,.09,.046)
 const wave=hoop(scene,gem,0,height+.08,0,1,.022);wave.rotation.x=pi/2
 const haze=new T.FogExp2(0x056b87,.159),normal=scene.fog
 let y=1.68,v=0,air=0,wet=false,age=2,under=false
 const floor=(x,d)=>-.46*steps(x,d,areas)
 return {
  init(){faces.visible=true;surface.uniforms.env.value=au.envMap},
  allowed(x,d){return !areas.some(([a,b,w])=>w===7&&[-1,1].some(s=>Math.hypot(x-a-s*1.49,d-b-s*1.6)<.79))},
  get wet(){return wet},
  dive(){if(wet)v=-4.8},
  jump(){if(wet||air<2){v=wet?5.45:8.4;air++}},
  move(pos,dt,t,stairs){
   const base=Math.max(floor(pos.x,-pos.z),stairs)+1.68
   const wasWet=wet
   if(wet&&y<1.24){
    // Slow sink while exploring, with deliberate upward strokes and diving.
    v+=(-.83-v)*Math.min(1,dt*2.36)
    if(y>.18&&v>0)v*=Math.exp(-dt*7)
   }else v-=24*dt
   y+=Math.max(v,wet?-4.8:-16)*dt
   if(y<=base){y=Math.max(base-.18,Math.min(base,y+dt*11));v=0;air=0}
   pos.y=y
   wet=y<1.28;under=y<height
   if(wet&&!wasWet&&age>.45){
    cloud.position.set(pos.x,height,pos.z);wave.position.set(pos.x,height+.08,pos.z);age=0
    fx.air(1700,.61,.39,150);fx.air(240,.29,.3,770)
    for(let j=0;j<6;j++)fx.tone(300+rand()*540,.14,.048,.067*j,'sine')
   }
   scene.fog=under?haze:normal
   surface.uniforms.clock.value=t
   age+=dt;wave.visible=cloud.visible=age<.71
   if(cloud.visible){
    wave.scale.setScalar(.2+age*3.3)
    cloud.children.forEach((o,j)=>{const k=(.55+age*3)*(1+.4*sin(j));o.position.set(k*sin(2.4*j),age*(6+2*sin(j)-10*age),k*cos(2.4*j))})
   }
  }
 }
}
