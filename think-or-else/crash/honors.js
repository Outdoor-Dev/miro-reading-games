// Draw the award entirely on this device. No name in the URL or file name.
export function certificate({player,mission,grade,course,edition,partner,count,stars}){
 const page=document.createElement('canvas')
 page.width=1800;page.height=1200
 const p=page.getContext('2d')
 const bg=p.createLinearGradient(0,0,1800,1200)
 bg.addColorStop(0,'#130c33');bg.addColorStop(.5,'#452362');bg.addColorStop(1,'#111637')
 p.fillStyle=bg;p.fillRect(0,0,1800,1200)
 const mint='#78fff0',gold='#ffdc50',paper='#fff9ed'
 for(let i=0;i<180;i++){
   p.fillStyle=i%3?'#7f518a':mint
   p.fillRect(i*719%1800,i*347%1200,3,3)
 }
 for(const i of [32,52]){
   p.strokeStyle=i===32?gold:mint;p.lineWidth=i===32?12:2
   p.strokeRect(i,i,1800-i*2,1200-i*2)
 }
 const write=(text,y,size,color=paper,font='Body')=>{
   p.font=size+'px '+font+', sans-serif';p.textAlign='center'
   p.fillStyle=color;p.fillText(text,900,y,1510)
 }
 write('THINK OR ELSE!',166,84,gold,'Title')
 write(mission.toUpperCase(),265,49,mint,'Mono')
 write('CERTIFICATE OF MISSION COMPLETION',403,61)
 write(player,594,129,paper,'Body')
 p.fillStyle=gold;p.fillRect(275,643,1250,5)
 write('Rescued the pilot, restored the UFO and defended the launch',761,45)
 write('with '+partner+' across eight environments.',833,45)
 write('Grade '+grade+'    /    '+course+'    /    '+edition,962,41,mint)
 write(count+' challenges completed     •     '+stars+' secret stars     •     '+new Date().toLocaleDateString(),1057,37,gold)
 const a=document.createElement('a')
 a.href=page.toDataURL('image/png');a.download='Think-or-Else-Mission-Certificate.png'
 document.body.append(a);a.click();a.remove()
}
