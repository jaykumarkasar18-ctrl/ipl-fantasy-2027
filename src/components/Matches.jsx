import {useState} from 'react'
import TeamBuilder from './TeamBuilder'
import {when} from './ui'
import {FEE} from '../utils/scoring'
export default function Matches({db,setDb}){
  const [id,setId]=useState(null),m=db.matches.find(x=>x.id===id)
  if(m)return <TeamBuilder match={m} db={db} setDb={setDb} close={()=>setId(null)}/>
  return db.matches.map((m,i)=>{const n=db.entries.filter(e=>e.matchId===m.id).length
    return <div key={m.id} className="card">
      <div className="flex justify-between text-sm text-slate-500"><span>Match {i+1}, {when(m.date)}</span><span className="bg-gold text-night font-semibold rounded-full px-2">₹{FEE} / Entry</span></div>
      <h2 className="text-2xl font-extrabold my-2">{m.a} vs {m.b}</h2>
      <div className="flex justify-between items-center"><span>{n} entries, prize pool <b>₹{n*FEE}</b></span>
      <button className="btn" disabled={m.locked} onClick={()=>setId(m.id)}>{m.locked?'Entries locked':'Join / Create Team'}</button></div></div>})
}
