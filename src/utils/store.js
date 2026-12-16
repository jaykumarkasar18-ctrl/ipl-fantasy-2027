import {useEffect,useState} from 'react'
const KEY='ipl-fantasy-2027'
const mk=(id,a,b,date)=>({id,a,b,date,locked:false,final:false,stats:{},override:{}})
const seed={matches:[mk('m1','CSK','MI','2027-03-27T19:30'),mk('m2','RCB','KKR','2027-03-28T19:30'),mk('m3','SRH','RR','2027-03-29T19:30')],entries:[]}
export const valid=d=>Array.isArray(d?.matches)&&Array.isArray(d?.entries)&&d.entries.every(e=>e.id&&e.matchId&&Array.isArray(e.players))&&d.matches.every(m=>m.id&&m.a&&m.b)
export function useStore(){
  const [db,setDb]=useState(()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return valid(d)?d:seed}catch{return seed}})
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{alert('Could not save on this device. Export a backup now.')}},[db])
  return [db,setDb]
}
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)
