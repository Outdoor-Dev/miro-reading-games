// A short input demonstration is retired by play, not by a timer.
export function demonstrations(hud,mobile){
 const sign=document.createElement('div'),shown=new Set()
 sign.id='demonstration';sign.hidden=true;hud.append(sign)
 let last
 function show(name){
   if(shown.has(name))name=''
   if(last===name)return
   last=name
   sign.hidden=!name
   for(const id of ['jump','use'])document.getElementById(id).classList.toggle('showKey',!!name&&id===(name==='pulse'?'use':'jump'))
   if(!name)return
   const jump=mobile()?'Jump':'Space'
   const [key,how]=name==='pulse'?[mobile()?'Pulse':'E','◉ Fire a pulse']:
     name==='float'?[jump,'↑ Float to the dial']:[jump+' ↗ '+jump,'Jump again in the air']
   sign.innerHTML='<kbd>'+key+'</kbd> '+how
 }
 return {show,done(name){shown.add(name);if(name===last)show('')},reset(){shown.clear();show('')}}
}
