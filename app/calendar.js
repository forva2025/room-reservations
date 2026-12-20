import {check,find,qty} from '../core/db.js'
function within(s,a){
 const hours=s.hours.find(r=>r.room===a.room)
 if(!hours)return true
 const day=Math.floor(Date.parse(a.start)/86400000)*86400000
 return Date.parse(a.start)>=day+hours.opens*3600000&&Date.parse(a.end)<=day+hours.closes*3600000
}
function free(s,a){
 return !s.slots.some(r=>r.room===a.room&&r.status!=='released'&&Date.parse(r.start)<Date.parse(a.end)&&Date.parse(a.start)<Date.parse(r.end))
}
function release(r,e){r.status='released';e('queue','released',{slot:r.original||r.id})}
export default {seed:{slots:[],names:[],hours:[],preview:[]},actions:{
 named(s,a){s.names=s.names.filter(r=>r.room!==a.room).concat(a)},
 hours(s,a){
  check(/^[1-6]$/.test(a.room)&&/^\d+$/.test(a.opens)&&+a.opens<qty(a.closes)&&+a.closes<=24)
  s.hours=s.hours.filter(r=>r.room!==a.room).concat(a)
 },
 weekly(s,a,e){
  check(qty(a.weeks)<=52&&/^[1-6]$/.test(a.room)&&Date.parse(a.end)>Date.parse(a.start)&&Date.parse(a.end)-Date.parse(a.start)<=86400000,'Choose 1–52 weeks and a slot up to one day')
  const results=[]
  for(let week=0;week<+a.weeks;week++){
   const shift=x=>new Date(Date.parse(x)+week*604800000).toISOString()
   const r={room:a.room,member:a.member,kind:'booking',start:shift(a.start),end:shift(a.end)}
   const available=within(s,r)&&free(s,r)
   results.push({...r,outcome:available?'available':'conflict'})
   if(a.mode==='all')check(available,'Conflict on '+r.start)
   if(available&&a.mode!=='preview'){
    const slot={...r,id:String(s.slots.length+1),status:'booked'}
    s.slots.push(slot);e('queue','opened',slot);results.at(-1).outcome='reserved'
   }
  }
  s.preview=results
  return results.filter(r=>r.outcome==='conflict').length+' conflicts'
 },
 book(s,a,e){
  check(/^[1-6]$/.test(a.room)&&Date.parse(a.start)<Date.parse(a.end),'Invalid room or dates')
  check(within(s,a),'Outside opening hours')
  check(free(s,a),'Room occupied')
  const row={...a,id:String(s.slots.length+1),status:'booked'}
  s.slots.push(row);e('queue','opened',row)
 },
 cancel(s,a,e){const r=find(s.slots,a.id);check(r.status!=='released');release(r,e)},
 offer(s,a,e,t){
  const r=find(s.slots,a.slot)
  if(!within(s,r)||!free(s,r))return e('queue','failed',a)
  s.slots.push({...r,id:String(s.slots.length+1),member:a.member,original:r.id,status:'held',deadline:t+300000})
 },
 confirm(s,a,e,t){const r=find(s.slots,a.id);check(r.member===a.member&&r.status==='held'&&r.deadline>t,'Offer unavailable');r.status='booked'},
 tick(s,a,e,t){for(const r of s.slots)if(r.status==='held'&&r.deadline<=t)release(r,e)}
}}
