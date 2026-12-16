import {valid} from '../utils/store'
export default function Sync({db,setDb}){
  const exp=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));a.download='ipl-contest-data.json';a.click()}
  const imp=replace=>async ev=>{
    const file=ev.target.files[0];ev.target.value='';if(!file)return
    try{const d=JSON.parse(await file.text());if(!valid(d))throw 0
      if(replace){if(confirm('Replace ALL data on this device with this file?'))setDb(d);return}
      const add=(a,b)=>[...a,...b.filter(x=>!a.some(y=>y.id===x.id))]
      const next={matches:add(db.matches,d.matches),entries:add(db.entries,d.entries)}
      setDb(next);alert(`Added ${next.entries.length-db.entries.length} new entries.`)
    }catch{alert('That is not a valid contest data file.')}
  }
  return <div className="card space-y-2"><h3 className="font-bold">Share data between phones</h3>
    <button className="btn" onClick={exp}>Export Contest Data (JSON)</button>
    <label className="block">Import Contest Data: add new entries (for admin)<input type="file" accept=".json" onChange={imp(false)} className="inp"/></label>
    <label className="block">Import Contest Data: replace with admin's latest (for friends)<input type="file" accept=".json" onChange={imp(true)} className="inp"/></label></div>
}
