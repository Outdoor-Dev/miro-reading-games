const story={8:'Check your backpack for the portal code.'}
const tracks={
2:{mix:'Mixed addition & subtraction',add:'Addition within 100',sub:'Subtraction within 100'},
3:{mix:'Mixed facts',mul:'Multiplication',div:'Division',...Object.fromEntries(Array.from({length:11},(_,n)=>['x'+n,'Multiply by '+n]))},
4:{mix:'Mixed operations',mul:'Multi-digit multiplication',div:'Division by one digit'},
5:{mix:'Mixed operations',mul:'Multi-digit multiplication',div:'Two-digit divisors',order:'Order of operations'}}
const validTrack=(g,k)=>Object.keys(tracks[g]||{}).includes(k)?k:'mix'
let focus31=validTrack(+new URLSearchParams(location.search).get('grade'),new URLSearchParams(location.search).get('focus'))
const read31={}
function locks(g,s,k){
 const out=[]
 for(let i=0;i<20;i++){
 let n=g===3?(i*7+s*20)%60:i*3+s,a,b,z,p,h,spoken,op=k==='mix'?(g===2?['add','sub']:g===5?['mul','div','order']:['mul','div'])[i%(g===5?3:2)]:k
 if(g===2){
 a=12+(n*13)%47;b=3+(n*7)%35
 if(op==='sub'){a+=b;z=a-b;p=a+' − '+b;h=['Try adding up from the smaller number.', 'Start at '+b+'. How far to the next ten?', 'Jump to '+(b+10-b%10)+', then to '+a+'. Add the sizes of both jumps.']}
 else{z=a+b;p=a+' + '+b;h=['You can split the second number into tens and ones.',b>=10?'First add '+(b-b%10)+' to '+a+'.':'Count up '+b+' steps from '+a+'.',b>=10?'Now start at '+(a+b-b%10)+' and add '+(b%10)+'.':'Try smaller jumps. Add '+(b-2)+', then add 2.']}
 }else if(op==='order'){
 a=3+n%8;b=2+Math.floor(n/8);let c=2+n%6
 let grouped=i%2===0
 p=grouped?'('+a+' + '+b+') × '+c:a+' + '+b+' × '+c
 z=grouped?(a+b)*c:a+b*c
 spoken=grouped?'First add '+a+' and '+b+'. Multiply that sum by '+c+'.':'What is '+a+' plus '+b+' times '+c+'?'
 h=grouped?['Start with the part inside the parentheses.','Add '+a+' and '+b+' first.','Your new expression is '+(a+b)+' × '+c+'.']:['Multiply or divide before you add or subtract.','Find '+b+' × '+c+' first.','Now add '+a+' to '+b*c+'.']
 }else{
 a=g===3?2+n%9:g===4?12+(n*13)%83:102+(n*17)%234
 b=g===3?2+Math.floor(n/9):g===4?2+n%8:11+n%15
 if(k[0]==='x'){a=+k.slice(1);b=(i+4*s)%11}
 if(op==='div'){
 z=a;p=a*b+' ÷ '+b
 let tens=Math.floor(a/10)*10
 h=['Try the matching multiplication fact.',b+' × ? = '+a*b+'. Find how many groups of '+b+' fit.',tens?'Start with '+tens+' groups. How many more groups of '+b+' fit in '+(a*b-tens*b)+'?':'Count by '+b+'s to '+a*b+'. Count your jumps.']
 }else{
 z=a*b;p=a+' × '+b
 if(k[0]==='x'&&i>=11){p=b+' × '+a;if(a===b)p=a+' groups of '+b}
 let f=Math.floor(a/10)*10||Math.floor(a/2)
 h=['Think of equal groups. Try counting by one factor at a time.',a<2?'Draw '+a+' groups of '+b+' dots.':'Split '+a+' into '+f+' and '+(a-f)+'.',a<2?'Count only the dots inside your groups.':'Add the two products. '+f+' × '+b+' plus '+(a-f)+' × '+b+'.']
 }}
 p+=' = ?'
 read31[p]=spoken||'What is '+p.slice(0,-4).replace('+','plus').replace('×','times').replace('÷','divided by').replace('−','minus')+'?'
 let off=z>120?10:z>20?3:1,c=(i*7+s+Math.floor(i/4)+g)%3,choices=[z>=off?z-off:z+2*off,z+off];choices.splice(c,0,z)
 out.push([p,choices,c,h])
 }
 return out
}
