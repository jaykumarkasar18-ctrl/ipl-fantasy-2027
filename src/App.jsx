import {useState} from 'react'
import {useStore} from './utils/store'
import Matches from './components/Matches'
import Contests from './components/Contests'
import Series from './components/Series'
import Admin from './components/Admin'
const TABS={Matches,Contests,Series,Admin}
export default function App(){
  const [db,setDb]=useStore(),[tab,setTab]=useState('Matches'),View=TABS[tab]
  return <>
    <header className="bg-night text-white border-b-4 border-gold"><div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-extrabold">IPL Fantasy League 2027</h1>
      <nav className="grid grid-cols-4 gap-1 mt-3">{Object.keys(TABS).map(t=>
        <button key={t} onClick={()=>setTab(t)} aria-current={t===tab} className={`rounded-lg py-2 font-semibold ${t===tab?'bg-gold text-night':'bg-white/10'}`}>{t}</button>)}</nav>
    </div></header>
    <main className="max-w-3xl mx-auto p-3 space-y-3"><View db={db} setDb={setDb}/></main>
  </>
}
