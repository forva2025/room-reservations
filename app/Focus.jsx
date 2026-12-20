import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.calendar.slots.filter(r=>r.status!=="released")
 const allowed=forms.some(f=>f[0]==="calendar"&&f[1]==="cancel")
 return <article className="focus">
  <h2>Reservation desk</h2>
  {!records.length&&<p>Choose a room and book a time to see the reservation here.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.room+" · "+r.start}</strong><div>{r.status==="held"?"Offer pending":"Reserved by "+(r.member||"another member")}</div></div>
   {allowed&&(r.member)&&<button onClick={()=>submit({to:'calendar',op:'cancel',args:{id:r.id}})}>Release slot</button>}
  </div>)}
 </article>
}
