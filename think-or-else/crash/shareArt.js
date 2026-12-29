// Keep equal areas and line distances exact. The unfair divider shifts a
// single boundary. Other divisions retain their original positions.
export function picture({parts:d,lit:a,shape,unequal},labels=false){
 const pos=i=>(i+(unequal&&i===1?.45:0))/d
 const xy=i=>[50+47*Math.sin(2*Math.PI*pos(i)),50-47*Math.cos(2*Math.PI*pos(i))]
 const title=shape==='line'?'Number line with '+d+' spaces per unit and '+a+' jumps':
   shape+', '+a+' blue out of '+d+(unequal?', different sizes':'')
 let body=''
 if(shape==='line'){
   const x=i=>7+i*43/d
   for(let i=0;i<=2*d;i++)body+='<path d="M'+x(i)+' 44v12"/>'
   body+='<path d="M7 50H93"/><path fill="#ffc450" d="M'+x(a)+' 38l6 9 -6 9 -6 -9Z"/>'
   for(let i=0;i<3;i++)body+='<text x="'+x(d*i)+'" y="76" text-anchor="middle" stroke="none" fill="white" font-size="13">'+i+'</text>'
 }else for(let i=0;i<d;i++){
   const path=shape==='circle'?'M50 50L'+xy(i)+'A47 47 0 '+Number(pos(i+1)-pos(i)>.5)+' 1 '+xy(i+1)+'Z':
     shape==='kite'?'M50 50L3 3H97Z':'M'+(3+94*pos(i))+' 3H'+(3+94*pos(i+1))+'V97H'+(3+94*pos(i))+'Z'
   body+='<path transform="rotate('+(shape==='kite'?90*i:shape==='vertical'?90:0)+' 50 50)" fill="'+(i<a?'#2ebcff':'#192244')+'" d="'+path+'"/>'
 }
 return '<svg role="img" aria-label="'+title+'" viewBox="0 0 100 100" stroke="#c4dcff" stroke-width="1.4">'+body+'</svg>'+
  (labels?'<b>'+a+'/'+d+'</b>':'')
}
