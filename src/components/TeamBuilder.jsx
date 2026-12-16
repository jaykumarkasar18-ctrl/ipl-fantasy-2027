import {useState} from 'react'
import P from '../data/ipl2027Squads.json'
import {BY} from '../utils/scoring'
import {uid} from '../utils/store'
const LIM={WK:[1,4],BAT:[3,6],AR:[1,4],BOWL:[3,6]}
export default function TeamBuilder({match,db,setDb,close}){
  const [friend,setFriend]=useState(''),[name,setName]=useState(''),[ids,setIds]=useState([]),[step,setStep]=useState(1)
  const [c,setC]=useState(''),[vc,setVc]=useState(''),[role,setRole]=useState('WK')
  const sel=ids.map(i=>BY[i]), count=f=>sel.filter(f).length, cr=sel.reduce((t,p)=>t+p.credits,0)
  const os=count(p=>p.isOverseas)
  const blocked=p=>ids.length>=11||cr+p.credits>100||count(x=>x.team===p.team)>=7||(p.isOverseas&&os>=4)||count(x=>x.role===p.role)>=LIM[p.role][1]
  const ok=ids.length===11&&cr<=100&&os<=4&&[match.a,match.b].every(t=>count(p=>p.team===t)<=7)&&Object.entries(LIM).every(([r,[a,b]])=>{const n=count(p=>p.role===r);return n>=a&&n<=b})
  const save=()=>{
    const f=friend.trim(), n=db.entries.filter(e=>e.matchId===match.id&&e.friend.toLowerCase()===f.toLowerCase()).length+1
    setDb(d=>({...d,entries:[...d.entries,{id:uid(),matchId:match.id,friend:f,team:name.trim()||`${f} - Team ${n}`,players:ids,c,vc,paid:false}]}))
    alert('Team saved. Status: Pending ₹21');close()
  }
  const chip=(label,bad)=><span key={label} className={`rounded-full px-2 py-1 ${bad?'bg-red-100 text-red-800':'bg-slate-100'}`}>{label}</span>
  return <div className="space-y-3">
    <button className="alt" onClick={close}>Back to matches</button>
    <h2 className="text-xl font-extrabold">{match.a} vs {match.b}</h2>
    <input className="inp" placeholder="Friend's name" value={friend} onChange={e=>setFriend(e.target.value)}/>
    <input className="inp" placeholder="Team name (optional)" value={name} onChange={e=>setName(e.target.value)}/>
    <div className="card sticky top-0 z-10 flex flex-wrap gap-1 text-sm font-semibold">
      {chip(`${ids.length}/11 players`,false)}{chip(`${cr.toFixed(1)}/100 cr`,cr>100)}{chip(`Overseas ${os}/4`,os>4)}
      {[match.a,match.b].map(t=>chip(`${t} ${count(p=>p.team===t)}/7`,false))}
      {Object.entries(LIM).map(([r,[a,b]])=>chip(`${r} ${count(p=>p.role===r)} (${a}–${b})`,ids.length===11&&count(p=>p.role===r)<a))}
    </div>
    {step===1?<>
      <div className="grid grid-cols-4 gap-1">{Object.keys(LIM).map(r=><button key={r} className={r===role?'btn':'alt'} onClick={()=>setRole(r)}>{r}</button>)}</div>
      {P.filter(p=>p.role===role&&[match.a,match.b].includes(p.team)).sort((a,b)=>b.credits-a.credits).map(p=>{const on=ids.includes(p.id)
        return <button key={p.id} disabled={!on&&blocked(p)} onClick={()=>setIds(on?ids.filter(i=>i!==p.id):[...ids,p.id])} className={`card w-full flex justify-between text-left disabled:opacity-40 ${on?'!border-turf !bg-green-50':''}`}>
          <span><b>{p.name}</b> <small>{p.team}{p.isOverseas?', overseas':''}</small></span><span>{p.credits} cr {on?'✓':'+'}</span></button>})}
      <button className="btn w-full" disabled={!ok||!friend.trim()} onClick={()=>setStep(2)}>{!friend.trim()?"Enter friend's name to continue":'Choose captain and vice-captain'}</button>
    </>:<>
      <p>Captain scores 2x and vice-captain 1.5x.</p>
      {sel.map(p=><div key={p.id} className="card flex justify-between items-center"><span>{p.name} <small>{p.role}</small></span><span className="flex gap-1">
        <button className={c===p.id?'btn':'alt'} onClick={()=>{setC(p.id);if(vc===p.id)setVc('')}}>C</button>
        <button className={vc===p.id?'btn':'alt'} onClick={()=>{setVc(p.id);if(c===p.id)setC('')}}>VC</button></span></div>)}
      <button className="alt" onClick={()=>setStep(1)}>Edit players</button>{' '}
      <button className="btn" disabled={!c||!vc||match.locked} onClick={save}>Save entry</button>
    </>}
  </div>
}
