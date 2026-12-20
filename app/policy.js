import {requireValue} from '../core/access.js'
const owners={cancel:['slots','member'],confirm:['slots','member']}
export function bind(cmd,user){
 if(user.demo)return
 for(const field of ['member'])if(Object.hasOwn(cmd.args,field))cmd.args[field]=user.name
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 if(!user||user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule)return
 const [collection,field]=rule
 const record=state[collection].find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='calendar'){data.slots=data.slots.map(x=>x.member===user.name?x:{id:x.id,room:x.room,start:x.start,end:x.end,status:x.status});data.preview=data.preview.filter(x=>x.member===user.name)}
 if(service==='queue')own('entries','member')
 return data
}
