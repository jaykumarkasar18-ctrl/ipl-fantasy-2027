import {FEE} from '../utils/scoring'
export const when=d=>new Date(d).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})
export const Paid=({on})=><span className={`text-xs font-semibold rounded-full px-2 py-1 ${on?'bg-green-100 text-green-800':'bg-amber-100 text-amber-800'}`}>₹{FEE} {on?'Paid':'Pending'}</span>
export const MatchPick=({db,value,onChange})=><select className="inp" value={value} onChange={e=>onChange(e.target.value)}>{db.matches.map(m=><option key={m.id} value={m.id}>{m.a} vs {m.b}, {when(m.date)}</option>)}</select>
