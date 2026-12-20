import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "inventory.rename": "admin",
 "calendar.book": "operator",
 "queue.join": "operator",
 "calendar.cancel": "operator",
 "calendar.confirm": "operator",
 "calendar.weekly": "operator",
 "calendar.hours": "admin"
}
const cols={
 "inventory": [
  "rooms"
 ],
 "calendar": [
  "slots",
  "names",
  "hours",
  "preview"
 ],
 "queue": [
  "entries",
  "eligible"
 ]
}
import {requireValue} from '../core/access.js'
const owners={cancel:['slots','member'],confirm:['slots','member']}
export function bind(cmd,user){
 if(user.demo)return
 for(const field of ['member'])if(Object.hasOwn(cmd.args,field))cmd.args[field]=user.name
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 if(cmd.op==='join'){
  const row=state.eligible?.find(x=>x.id===cmd.args.slot)
  requireValue(row?.open&&row.kind==='booking'&&row.member&&row.member!==user.name,403,'Not eligible for this queue')
 }
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='calendar'){data.slots=data.slots.map(x=>x.member===user.name?x:{id:x.id,room:x.room,start:x.start,end:x.end,status:x.status});data.preview=data.preview.filter(x=>x.member===user.name)}
 if(service==='queue'){own('entries','member');data.eligible=data.eligible.filter(r=>r.open&&r.kind==='booking').map(r=>({id:r.id}))}
 return data
}

const sharedOperations=new Set([
 "calendar.weekly",
 "calendar.book",
 "queue.join"
])
