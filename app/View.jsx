import React,{useState} from 'react'
function Dashboard({s,submit}){
const [query,set]=useState('')
const [capacity,min]=useState(1)
return <><h2>Find a room</h2><input aria-label="Name" placeholder="Search rooms" value={query} onChange={e=>set(e.target.value)}/><label>Minimum capacity<input type="number" min="1" value={capacity} onChange={e=>min(e.target.value)}/></label>
<div className="grid">{s.inventory.rooms.filter(r=>r.capacity>=capacity&&r.name.toLowerCase().includes(query.toLowerCase())).map(r=><article key={r.id}><small>Room {r.id} · {r.capacity} people</small><h3>{r.name}</h3>
{s.calendar.slots.filter(x=>x.room===r.id&&x.status!=='released').map(x=><p key={x.id}>{x.start} – {x.end}<br/>{x.member} · {x.status} {x.status==='held'&&Math.max(0,Math.ceil((x.deadline-Date.now())/1000))+'s'}</p>)}
</article>)}</div></>
}

export default function View({s,submit}){return <><article><h2>Weekly availability · UTC</h2>{s.calendar.preview.length?s.calendar.preview.map(r=><p key={r.start}><b>{r.outcome}</b> · Room {r.room} · {new Date(r.start).toUTCString()}</p>):<p>Preview up to 52 weeks before committing all dates or only available ones.</p>}</article><Dashboard s={s} submit={submit}/></>}
