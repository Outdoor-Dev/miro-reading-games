// Local rewards are based on distinct finds, never on an equipment flag.
// Old global wear/fins settings have no player identity and cannot grant gear.
const kit=[['fins','Solar fins'],['boots','Ion boots'],['orbit','Star orbit'],['phones','Nova cans'],['comet','Comet pal'],['crown','Sun crown']]
const locations=['desert','base0','base1','lab','crater','ship']
export function wardrobe(player,get,save){
 // Avoid storing the name itself. Identical registration names share a local
 // locker on this browser. This is a lookup key, not an account credential.
 let id=2166136261
 for(const ch of player.trim().normalize('NFKC').toLowerCase())id=Math.imul(id^ch.codePointAt(0),16777619)
 const key='locker.v1.'+(id>>>0).toString(36)
 let data
 try{data=JSON.parse(get(key))}catch{}
 const stars=new Set(locations.filter(x=>Array.isArray(data?.stars)&&data.stars.includes(x)))
 const on=new Set(kit.slice(0,stars.size).map(([k])=>k).filter(k=>Array.isArray(data?.on)&&data.on.includes(k)))
 const store=()=>save(key,JSON.stringify({stars:[...stars],on:[...on]}))
 function items(){
   return kit.map(([key,title],n)=>({key,title,owned:stars.size>n,on:on.has(key),required:n+1}))
 }
 return {items,
   toggle(k){
     if(!items().some(item=>item.key===k&&item.owned))return false
     if(on.has(k))on.delete(k);else on.add(k)
     store();return true
   },
   find(location){
     if(!locations.includes(location)||stars.has(location))return null
     stars.add(location)
     const award=items()[stars.size-1]
     if(award)on.add(award.key)
     store();return award
   }
 }
}
