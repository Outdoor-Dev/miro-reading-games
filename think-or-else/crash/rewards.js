import {points} from './motion.js'
export function tally(player,route,get,save,display){
 const key='best.v1.'+JSON.stringify([player.trim().normalize('NFKC').toLowerCase(),...route])
 let score=0,stars=0,best=Math.max(0,Number(get(key))||0)
 const paid=new Set()
 const show=()=>display({score,stars,best})
 show()
 return (kind,id,first=false)=>{
   const event=kind+'/'+id
   if(paid.has(event))return
   paid.add(event)
   if(kind==='star')stars++
   score+=points[kind]+(kind==='answer'&&first?points.first:0)
   if(score>best){best=score;save(key,String(best))}
   show()
 }
}
