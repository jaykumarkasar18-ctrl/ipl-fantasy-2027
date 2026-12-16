import {useState} from 'react'
import Sync from './Sync'
import {MatchPick,Paid,when} from './ui'
import {board,BY,FEE,mult,points} from '../utils/scoring'
export default function Contests({db,setDb}){
  const [id,setId]=useState(db.matches[0]?.id),[open,setOpen]=useState('')
  const m=db.matches.find(x=>x.id===id)||db.matches[0]; if(!m)return <p>Add a match in Admin.</p>
  const list=board(m,db.entries), pool=list.length*FEE
  const copy=()=>{const text=[`🏏 *${m.a} vs ${m.b}* (${when(m.date)})`,`Pool: ₹${pool} (${list.length} × ₹${FEE})`,
    ...list.map(e=>`${e.rank}. ${e.team} (${e.friend}): ${e.pts} pts${e.prize?`, wins ₹${e.prize}`:''} ${e.paid?'✅ Paid':'⏳ Pending'}`),
    m.final?'Result: final':'Result: provisional'].join('\n')
    navigator.clipboard.writeText(text).then(()=>alert('Copied. Paste it into WhatsApp.'),()=>prompt('Copy this summary',text))}
  return <><MatchPick db={db} value={m.id} onChange={setId}/>
    <div className="card"><b>Pool ₹{pool}</b> from {list.length} entries
      <p className="text-sm">Suggested split: 1st ₹{(pool*.5).toFixed(2)}, 2nd ₹{(pool*.3).toFixed(2)}, 3rd ₹{(pool*.2).toFixed(2)}. With fewer than 3 entries the pool is shared in the same ratio.</p>
      <button className="btn mt-2" onClick={copy}>Copy WhatsApp Summary</button></div>
    {!list.length&&<p className="card">No teams yet. Create one from the Matches tab.</p>}
    {list.map(e=><div key={e.id} className="card">
      <button className="w-full flex justify-between text-left gap-2" onClick={()=>setOpen(open===e.id?'':e.id)}>
        <span><b>#{e.rank} {e.team}</b><br/><small>{e.friend}</small></span><span className="text-right"><b>{e.pts} pts</b>{e.prize>0&&` · ₹${e.prize}`}<br/><Paid on={e.paid}/></span></button>
      {open===e.id&&<div className="mt-3 rounded-2xl bg-turf p-3 space-y-3">{['WK','BAT','AR','BOWL'].map(r=><div key={r}><p className="text-white text-center text-xs">{r}</p>
        <div className="flex flex-wrap justify-center gap-2">{e.players.filter(i=>BY[i]?.role===r).map(i=><div key={i} className="bg-white rounded-lg p-2 w-28 text-center text-xs">
          <b>{BY[i].name}</b><br/>{BY[i].team} {e.c===i&&<b className="bg-gold rounded px-1">C</b>}{e.vc===i&&<b className="bg-sky-200 rounded px-1">VC</b>}<br/>{points(m,i)*mult(e,i)} pts</div>)}</div></div>)}</div>}
    </div>)}
    <Sync db={db} setDb={setDb}/></>
}
