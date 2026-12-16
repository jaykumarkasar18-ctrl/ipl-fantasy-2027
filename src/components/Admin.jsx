import {useState} from 'react'
import P from '../data/ipl2027Squads.json'
import {FIELDS,points} from '../utils/scoring'
import {uid} from '../utils/store'
import {MatchPick,Paid} from './ui'
import Sync from './Sync'
const PASS='2027'
const TEAMS=[...new Set(P.map(p=>p.team))]
export default function Admin({db,setDb}){
  const [auth,setAuth]=useState(false),[code,setCode]=useState(''),[id,setId]=useState(db.matches[0]?.id)
  const [nm,setNm]=useState({a:'CSK',b:'MI',date:''})
  if(!auth)return <div className="card space-y-2"><input className="inp" type="password" inputMode="numeric" placeholder="Admin passcode" value={code} onChange={e=>setCode(e.target.value)}/>
    <button className="btn" onClick={()=>code===PASS?setAuth(true):alert('Wrong passcode')}>Unlock admin</button></div>
  const m=db.matches.find(x=>x.id===id)||db.matches[0]
  const patch=f=>setDb(d=>({...d,matches:d.matches.map(x=>x.id===m.id?{...x,...f(x)}:x)}))
  const stat=(pid,k,v)=>patch(x=>({stats:{...x.stats,[pid]:{...x.stats?.[pid],[k]:v}}}))
  const entry=(eid,f)=>setDb(d=>({...d,entries:f?d.entries.map(e=>e.id===eid?{...e,...f}:e):d.entries.filter(e=>e.id!==eid)}))
  const add=()=>{if(nm.a===nm.b||!nm.date)return alert('Pick two different teams and a date.')
    const nid=uid();setDb(d=>({...d,matches:[...d.matches,{...nm,id:nid,locked:false,final:false,stats:{},override:{}}]}));setId(nid)}
  return <>
    <div className="card space-y-2"><h3 className="font-bold">Add a match</h3><div className="grid grid-cols-2 gap-2">
      {['a','b'].map(k=><select key={k} className="inp" value={nm[k]} onChange={e=>setNm({...nm,[k]:e.target.value})}>{TEAMS.map(t=><option key={t}>{t}</option>)}</select>)}</div>
      <input type="datetime-local" className="inp" value={nm.date} onChange={e=>setNm({...nm,date:e.target.value})}/><button className="btn" onClick={add}>Add match</button></div>
    {m&&<><MatchPick db={db} value={m.id} onChange={setId}/>
    <div className="flex gap-2"><button className="btn" onClick={()=>patch(x=>({locked:!x.locked}))}>{m.locked?'Unlock entries':'Lock entries (toss done)'}</button>
      <button className="alt" onClick={()=>patch(x=>({final:!x.final,locked:true}))}>{m.final?'Reopen result':'Mark result final'}</button></div>
    <div className="card space-y-2"><h3 className="font-bold">Entry payments</h3>{db.entries.filter(e=>e.matchId===m.id).map(e=><div key={e.id} className="flex justify-between items-center">
      <span>{e.team}</span><span><button onClick={()=>entry(e.id,{paid:!e.paid})}><Paid on={e.paid}/></button>
      <button className="ml-2 text-red-700 text-sm" onClick={()=>confirm(`Delete ${e.team}?`)&&entry(e.id)}>Delete</button></span></div>)}</div>
    <h3 className="font-bold">Player points</h3><p className="text-sm">Tap a player to enter stats. A direct points value overrides the stats. C and VC multipliers apply automatically.</p>
    {P.filter(p=>p.team===m.a||p.team===m.b).map(p=>{const s=m.stats?.[p.id]||{}
      return <details key={m.id+p.id} className="card"><summary className="flex justify-between"><span>{p.name} <small>{p.team} {p.role}</small></span><b>{points(m,p.id)} pts</b></summary>
        <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
          {Object.entries(FIELDS).map(([k,l])=><label key={k}>{l}<input type="number" min="0" className="inp" value={s[k]??''} onChange={e=>stat(p.id,k,e.target.value)}/></label>)}
          {[['xi','Playing XI'],['duck','Duck']].map(([k,l])=><label key={k}><input type="checkbox" checked={!!s[k]} onChange={e=>stat(p.id,k,e.target.checked)}/> {l}</label>)}
          <label className="col-span-3">Direct points override<input type="number" step="0.5" className="inp" value={m.override?.[p.id]??''} onChange={e=>patch(x=>{const o={...x.override};e.target.value===''?delete o[p.id]:o[p.id]=e.target.value;return{override:o}})}/></label>
        </div></details>})}</>}
    <Sync db={db} setDb={setDb}/></>
}
