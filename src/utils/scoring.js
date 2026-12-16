import P from '../data/ipl2027Squads.json'
export const FEE=21
export const BY=Object.fromEntries(P.map(p=>[p.id,p]))
export const FIELDS={runs:'Runs',fours:'4s',sixes:'6s',wkts:'Wickets',maidens:'Maidens',catches:'Catches',stumpings:'Stumpings',roDirect:'Direct run-outs',roIndirect:'Indirect run-outs'}
export function points(m,id){
  const o=m.override?.[id]; if(o!==undefined&&o!=='')return +o
  const s=m.stats?.[id]; if(!s)return 0
  const n=k=>+s[k]||0, r=n('runs'), w=n('wkts')
  return (s.xi?4:0)+r+n('fours')+2*n('sixes')+(r>=100?16:r>=50?8:r>=30?4:0)
    +(s.duck&&r===0&&BY[id]?.role!=='BOWL'?-2:0)
    +25*w+(w>=5?16:w===4?8:w===3?4:0)+12*n('maidens')+8*n('catches')+12*n('stumpings')+12*n('roDirect')+6*n('roIndirect')
}
export const mult=(e,id)=>e.c===id?2:e.vc===id?1.5:1
export const total=(m,e)=>e.players.reduce((t,id)=>t+points(m,id)*mult(e,id),0)
export const scored=m=>Object.keys(m.stats||{}).length>0||Object.keys(m.override||{}).length>0
// Ranked entries with prizes. Tied entries share the combined prize (rounded to paise).
export function board(m,entries){
  const list=entries.filter(e=>e.matchId===m.id).map(e=>({...e,pts:total(m,e)})).sort((a,b)=>b.pts-a.pts)
  const pool=list.length*FEE, split=[50,30,20].slice(0,list.length), sum=split.reduce((a,b)=>a+b,0)
  return list.map(e=>{
    const first=list.findIndex(x=>x.pts===e.pts), ties=list.filter(x=>x.pts===e.pts).length
    const share=split.slice(first,first+ties).reduce((a,b)=>a+b,0)/ties
    return {...e,rank:first+1,prize:scored(m)?Math.round(pool*share/sum*100)/100:0}
  })
}
