import {board,FEE,scored} from '../utils/scoring'
export default function Series({db}){
  const rows={}
  db.matches.forEach(m=>board(m,db.entries).forEach(e=>{
    const r=rows[e.friend.toLowerCase()]||={name:e.friend,matches:new Set(),pts:0,paid:0,fees:0,won:0}
    if(scored(m))r.matches.add(m.id)
    r.pts+=e.pts; if(e.paid)r.paid+=FEE
    if(m.final){r.fees+=FEE;r.won+=e.prize}
  }))
  const list=Object.values(rows).sort((a,b)=>b.pts-a.pts)
  if(!list.length)return <p className="card">The series table fills up once teams are saved.</p>
  return <><div className="card overflow-x-auto"><table className="w-full text-sm text-right whitespace-nowrap">
    <thead><tr>{['Rank','Friend','Matches','Points','Paid','Net'].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead>
    <tbody>{list.map((r,i)=>{const net=Math.round((r.won-r.fees)*100)/100
      return <tr key={r.name} className="border-t"><td className="p-2">{i+1}</td><td className="p-2 font-bold">{r.name}</td><td className="p-2">{r.matches.size}</td><td className="p-2">{r.pts}</td><td className="p-2">₹{r.paid}</td><td className={`p-2 font-bold ${net<0?'text-red-700':'text-green-700'}`}>{net<0?'−':'+'}₹{Math.abs(net)}</td></tr>})}</tbody></table></div>
    <p className="text-sm text-slate-500">Net is winnings minus entry fees, for matches marked final.</p></>
}
