import {choices,lessons} from './lessons.js'
import {titles} from './expedition.js'
export {choices}
export const degrees=x=>x*Math.PI/180
const shapes=['triangle','rectangle','square','pentagon','hexagon','octagon']
const quads=['rectangle','square','rhombus','parallelogram','trapezoid']
export const outlines={
 triangle:[[0,4],[3,0],[6,4]],rectangle:[[0,0],[6,0],[6,4],[0,4]],square:[[1,0],[5,0],[5,4],[1,4]],
 pentagon:[[3,0],[6,2],[5,5],[1,5],[0,2]],hexagon:[[0,2],[1,0],[5,0],[6,2],[5,4],[1,4]],octagon:[[2,0],[4,0],[6,2],[6,4],[4,6],[2,6],[0,4],[0,2]],
 rhombus:[[0,2],[3,0],[6,2],[3,4]],parallelogram:[[2,0],[6,0],[4,3],[0,3]],trapezoid:[[1,0],[5,0],[6,4],[0,4]],
 scalene:[[0,4],[1,0],[6,4]],right:[[0,0],[0,4],[3,4]],obtuse:[[0,2],[1,0],[6,2]],
 equilateral:[[0,5],[3,5-Math.sqrt(27)],[6,5]]
}
const solids=['square pyramid','triangular prism','rectangular prism','cylinder','cone','sphere','triangular pyramid']
export const props=[
 'One square base and four triangular faces','Two triangular bases and three rectangular faces','Six rectangular faces','Two circular bases and a curved surface','One circular base and an apex','One curved surface and no flat faces','Four triangular faces']
const kinds=['acute','right','obtuse','straight','reflex']
export function classify(n){return kinds[n<90?0:n===90?1:n<180?2:n===180?3:4]}
const sym=['rectangle','triangle','square','parallelogram','hexagon','trapezoid','scalene','rhombus','pentagon','octagon']
export const axes={triangle:['vertical'],rectangle:['vertical','horizontal'],square:['horizontal','vertical','rising','falling'],hexagon:['vertical','horizontal'],pentagon:['vertical'],rhombus:['horizontal','vertical'],trapezoid:['vertical'],parallelogram:[],scalene:[],octagon:['horizontal','vertical','rising','falling']}
const pair=(x,y)=>'('+x+', '+y+')'
const roll=(xs,j)=>xs[(j%xs.length+xs.length)%xs.length]
function options(answer,all,n){
 const pool=[...new Set(all.map(String))].filter(x=>x!==String(answer))
 const out=Array.from({length:Math.min(pool.length,3)},(_,k)=>roll(pool,n+k))
 out.splice((n*7+Math.floor(n/3))%(out.length+1),0,String(answer))
 return out
}
function task(g,k,j,set){
 const n=j+set*7, seed=j*5+set*17+Math.floor(j/4)
 let q={}
 function ask(c,p,a,all,visual,tool='pick',voice=p){
  let [name,...tips]=lessons[c]
  return {concept:c,category:c,name,tips,attempts:0,hints:0,tries:[],prompt:p,voice,correct:String(a),options:all?options(a,all,seed):[],visual,tool}
 }
 if(k==='shapes'||k==='quad'){
  let group=k==='quad'?quads:shapes
  let form=roll(group,Math.floor(j/4)+set+([0,2,3,1][j%4]))
  const pts=outlines[form], visual={form,rotate:j%4===3?0:15*((set+j)%5-2)+(j>=20?9:0)}
  if(j%4===3){
   const target=pts.map(p=>p.join(',')).join('|')
   q=ask(k==='quad'?k:'draw','Trace the '+form+' on the guide dots. Close the outline.',form,null,{form,target,tilt:j>=20?22:0},'trace')
  }else if(k==='quad'){
   const reason=['four square corners and two long sides','four equal sides and four square corners','four equal sides without square corners','two parallel pairs, unequal neighboring sides and no square corners','exactly one pair of parallel sides'][group.indexOf(form)]
   if(j%4===0)q=ask(k,'Which is the most specific name for this tile?',form,group,visual)
   else if(j%4===1)q=ask(k,'Which tile has '+reason+'?',form,group,{pictures:true})
   else q=ask(k,'How many pairs of opposite sides are parallel?',form==='trapezoid'?1:2,[0,1,2,3],visual)
  }else if(j%4===0)q=ask(k,'What is the most specific name for this tile?',form,group,visual)
  else if(j%4===1){
   const curved=(Math.floor(j/4)+set)%3===0,open=(Math.floor(j/4)+set)%3===1
   q=ask('edge','Which edge description fits the outline?',curved?'Closed with a curve':open?'Open with straight sides':'Closed with straight sides',['Closed with a curve','Open with straight sides','Closed with straight sides','Open with a curve'],{...visual,curved,open})
  }else if((j+set)%3===0)q=ask(k,'Which tile has four equal sides and four square corners?','square',['square','hexagon','rectangle','triangle'],{pictures:true})
  else q=ask(k,'How many '+(j%8===2?'vertices':'straight sides')+' does this tile have?',pts.length,[3,4,5,6,7,8],visual)
 }else if(k==='symmetry'){
  const form=roll(sym,j+set*3), valid=axes[form],line=roll(['horizontal','vertical','rising','falling'],seed+Math.floor(j/2))
  if(g===3&&valid.length&&j%3===1)q=ask(k,'Draw a mirror line through the center. Tap two opposite pins.',valid.join(' or '),null,{form,valid},'fold')
  else if(j%3===2)q=ask(k,'How many mirror lines does this whole tile have?',valid.length,[0,1,2,4],{form})
  else q=ask(k,'Would both halves match if you folded on the gold line?',valid.includes(line)?'Yes':'No',['Yes','No'],{form,line})
 }else if(k==='lines'){
  const list=['point','ray','segment','line'],paths=['parallel','perpendicular','crossing without a square corner']
  const multi=j%2===1, pool=multi?paths:list, form=roll(pool,Math.floor(j/4)+set+(j%4>=2?2:0))
  const visual={path:form,rotate:roll([-28,-12,0,19,35],n)}
  if(j%4>=2)q=ask(multi?'paths':k,multi?'Build two lines: '+form+'.':'Build a '+form+'.',form,null,{...visual,choices:pool},'line',multi?'Build the requested pair of lines. Check the crossing.':'Build the requested path. Check its ends.')
  else q=ask(multi?'paths':k,multi?'How are the two gold lines related?':'Which geometric object is marked in gold?',form,pool,visual)
 }else if(k==='types'){
  const a=roll([20,90,125,180,230,45,155,303,73,90,110,191,180,8,95,275,59,139,355,90,85,166,180,206],j+set*4)
  q=ask(k,j%2?'Classify the gold turn on the wheel.':'Which angle does the gold arc show?',classify(a),kinds,{a,rotate:(seed%7)*30+j*3,tile:j%2===0,dial:j%2===1})
  q.options=kinds
 }else if(k==='measure'||k==='unknown'){
  const a=15+(j*13+set*37)%150,b=8+(j*17+set*11)%(a-9)
  if(k==='unknown'||j%4===3){
   const eq=k==='unknown'&&j%3===0
   const part=k==='unknown'&&(j%2===1||eq)
   const visual={a,b,part,dial:true}
   if(eq)q=ask(k,'Build an equation for the missing turn x.',b+' + x = '+a,null,visual,'equation')
   else q=ask(part?'unknown':'sum',part?'How many degrees are left for the second turn?':'How many degrees do the two turns cover together?',part?a-b:a,null,visual,'number')
  }else if(j%4===0){
   const near=roll([30,45,60,90,180],Math.floor(j/4)+set)
   q=ask('estimate','Which estimate is closest to the marked turn?',near,[30,45,60,90,180],{a:near+(near===180?-3:-3+(n%7))})
  }else if(j%4===1)q=ask('measure','Measure the angle in degrees. Start at zero on the right.',a,null,{a,ruler:true},'number')
  else q=ask('turn','Draw a turn of '+a+' degrees on the protractor.',a,null,{a,ruler:true},'turn')
 }else if(k==='triangle'){
  if(j%3===2){
   const forms=['square','rectangle','rhombus','parallelogram','trapezoid']
   const reasons=['Square • equal sides and four right angles','Rectangle • four right angles and two longer sides','Rhombus • equal sides and no right angles','Parallelogram • unequal neighbors, no square corners','Trapezoid • exactly one parallel pair']
   const m=(Math.floor(j/3)+set)%5
   q=ask('family','Which claim and reason fit this stone?',reasons[m],reasons,{form:forms[m],rotate:seed%45})
  }else{
   const m=(Math.floor(j/3)+set+(j%3))%5,form=['equilateral','triangle','right','scalene','obtuse'][m]
   const bySide=j%3===0
   const reasons=bySide?['Equilateral • all three equal','Isosceles • exactly two equal here','Scalene • no equal sides']:['Acute • all angles below 90°','Right • one angle of 90°','Obtuse • one angle above 90°']
   q=ask(k,bySide?'Classify by the side lengths. Which reason fits?':'Classify by the angles. Which reason fits?',reasons[(bySide?[0,1,2,2,2]:[0,0,1,0,2])[m]],reasons,{form,marks:bySide?'length':'angle',rotate:seed%33})
  }
 }else if(k==='solid'){
  const m=(j+set*3)%solids.length,solid=solids[m]
  if(j%3===2)q=ask(k,'Which solid matches this clue?',solid,solids,{clue:props[m]},'pick',props[m]+'. Which solid matches?')
  else if(j%3===1)q=ask(k,'Which description matches the solid?',props[m],props,{solid})
  else q=ask(k,'Name this solid using its bases and surfaces.',solid,solids,{solid})
 }else if(k==='map'){
  const x=(j*5+set*2+Math.floor(j/6))%6+1,y=(j*2+Math.floor(j/6)*3+set+1)%6+1,scale=j<12?1:2
  const X=x*scale,Y=y*scale
  const visual={x,y,scale}
  if(j===0)q=ask('axes','Tap the origin, where both axes start.',pair(0,0),null,{x:0,y:0,scale},'map')
  else if(j===1||j===9)q=ask('axes','Which axis runs '+((set+j)%3?'across':'up')+' the map?',(set+j)%3?'x':'y',['x','y'],visual)
  else if(j%3===2)q=ask('context',j%2?'How far east is the marked well?':'How far north is the marked well?',j%2?X:Y,[X,Y,0,X+scale,Y+scale,X+2*scale],{...visual,point:true,key:true})
  else if(j%3===1)q=ask('map','Which ordered pair locates the jewel?',pair(X,Y),[pair(Y,X),pair(X+scale,Y),pair(X,Y+scale),pair(0,Y),pair(X,0)],{...visual,point:true})
  else q=ask(j%2?'context':k,j%2?'Plot the well from the east and north table.':'Plot the point '+pair(X,Y)+'.',pair(X,Y),null,{...visual,key:j%2===1,table:j%2===1},'map',j%2?'Plot the well from the east and north table.':'Plot the ordered pair. Read the first number, then the second.')
 }
 // Retain the visual evidence for printed question review as well as the spoken prompt.
 const v=q.visual
 q.reference=v.pictures?'Tiles in order • '+q.options.join(', '):
  v.form?[v.form,v.open?'open':v.curved?'curved edge':'',v.line&&v.line+' fold',v.marks&&'marked by '+v.marks].filter(Boolean).join(' · '):
  v.path||v.solid||v.clue||(v.scale?('Grid step '+v.scale+(v.point||v.table?' · '+pair(v.x*v.scale,v.y*v.scale):'')):
  v.b?(v.part?'Whole '+v.a+'° · First '+v.b+'°':'Parts '+v.b+'° and '+(v.a-v.b)+'°'):v.a+'°')
 if(!q.prompt)throw Error(k)
 return q
}
export function course(g,set,skill){
 const list=Object.keys(choices(g)).slice(1)
 return Array.from({length:24},(_,i)=>{
  const mix=skill==='mix',k=mix?list[i%list.length]:skill,j=mix?Math.floor(i/list.length):i
  return {...task(g,k,j,set),stage:titles[Math.floor(i/6)],id:[g,set,skill,i].join('-')}
 })
}
