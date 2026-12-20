// A locally generated printable PDF. No student data sent to a service.
function download33(title,student,grade,set,topic,rows){
 const pages=[],can=document.createElement('canvas');can.width=1240;can.height=1754
 const c=can.getContext('2d')
 const label=(x,y,s,size=26,color='#201742',bold=false,limit=1080)=>{c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px sans-serif';c.fillText(String(s),x,y,limit)}
 const save=()=>pages.push(atob(can.toDataURL('image/jpeg',.92).split(',')[1]))
 const missed=rows.filter(a=>a.tries.length>1).length
 let y=0
 function head(){
 c.fillStyle='#fff';c.fillRect(0,0,1240,1754);c.fillStyle='#231440';c.fillRect(0,0,1240,192)
 label(70,70,'THINK OR ELSE!    /    TEACHER RECORD',27,'#d7ff52',true)
 label(70,142,title,47,'white',true)
 label(70,252,student+'    •    Grade '+grade+'    •    Set '+'ABC'[set]+'    •    '+topic,32,'#301558',true)
 label(70,308,(rows.length-missed)+' of '+rows.length+' correct on first try     /     '+missed+' needed another try',27)
 label(70,1700,'Teacher-created. Kid-inspired. Imagination-powered.',22,'#52406b')
 label(1020,1700,'Page '+(pages.length+1),22);y=350
 }
 head()
 rows.forEach((r,i)=>{
 if(y>1500){save();head()}
 let bad=r.tries.length>1
 c.fillStyle=bad?'#fff0df':'#f3f1fb';c.fillRect(66,y,1108,156)
 label(88,y+32,(i+1)+'   /   '+r.stage+'   •   '+(bad?'REVIEW':'FIRST TRY'),21,bad?'#93400a':'#15605e',true)
 label(88,y+75,r.prompt,26,'#180b31',true,1050)
 label(88,y+110,'Correct answer: '+r.correct+'      /      Hints: '+r.hints+'      /      Tries: '+r.tries.length,24)
 label(88,y+141,bad?'Incorrect answers: '+r.tries.slice(0,-1).join(', '):'Correct on first try',21,'#584469',false,1030)
 y+=168
 });save()
 const objs=['','<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>']
 pages.forEach((bytes,i)=>{
 const n=3+i*3,cmd='q 595 0 0 842 0 0 cm /Img Do Q'
 objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Img '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>','<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n'+bytes+'\nendstream','<< /Length '+cmd.length+' >>\nstream\n'+cmd+'\nendstream')
 })
 let pdf='%PDF-1.4\n',xref='xref\n0 '+objs.length+'\n0000000000 65535 f \n'
 for(let i=1;i<objs.length;i++){xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}
 pdf+=xref+'trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF'
 const url=URL.createObjectURL(new Blob([Uint8Array.from(pdf,ch=>ch.charCodeAt(0))],{type:'application/pdf'}))
 let a=document.createElement('a');a.href=url;a.download='Think-or-Else-'+title.split(':')[0].replace(/[^a-z0-9]+/gi,'-')+'-G'+grade+'-'+('ABC'[set])+'-record.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
