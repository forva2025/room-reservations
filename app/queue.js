import {check,find,qty} from '../core/db.js'
export default {seed:{entries:[],eligible:[]},actions:{
 opened(s,a){s.eligible.push({id:a.id})},
 join(s,a){find(s.eligible,a.slot);check(!s.entries.some(x=>x.slot===a.slot&&x.member===a.member));s.entries.push({...a,status:'waiting'})},
 released(s,a,e){
  const row=s.entries.find(r=>r.slot===a.slot&&r.status==='waiting')
  if(row){row.status='offered';e('calendar','offer',row)}
 },
 failed(s,a){s.entries.find(r=>r.member===a.member&&r.slot===a.slot).status='waiting'}
}}
