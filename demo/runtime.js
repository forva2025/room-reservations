import app from 'demo:app'
import {apply,check} from 'demo:db'
import {command} from 'demo:validator'
const services=Object.entries(app.services)
const forms=[...app.forms,...app.tools]
const identity={name:'demo',role:'admin',demo:true}
const key='project-lab:pages:v1:'+PROJECT_SLUG
const empty=()=>({state:Object.fromEntries(services.map(([name,s])=>[name,structuredClone(s.seed)])),receipts:[]})
const indicator=document.getElementById('persistence')
let data=empty(),memory=false
function fallback(){
 memory=true
 indicator.textContent='Temporary memory only · reload clears changes'
}
try{
 const stored=sessionStorage.getItem(key)
 if(stored){
  const saved=JSON.parse(stored)
  if(!services.every(([name])=>saved.state[name])||!Array.isArray(saved.receipts))throw Error()
  data=saved
 }
 sessionStorage.setItem(key,JSON.stringify(data))
}catch{fallback()}
function commit(next){
 const body=JSON.stringify(next)
 check(new TextEncoder().encode(body).length<=1000000,'Demo storage full. Reset the demo to continue.')
 if(!memory)try{sessionStorage.setItem(key,body)}catch{
  try{sessionStorage.removeItem(key)}catch{}
  fallback()
 }
 data=next
}
document.getElementById('reset').onclick=()=>{
 try{sessionStorage.removeItem(key)}catch{}
 location.reload()
}
function view(){
 return {title:app.title,forms,user:identity,services:Object.fromEntries(services.map(([name,s])=>{
  const state=data.state[name]
  return [name,s.view?s.view(state):state]
 }))}
}
// Local, serial copy-on-write simulation. No network, worker processes or SQL.
async function drive(next,queue,now){
 let count=0,result
 for(const cmd of queue){
  check(++count<=200,'Demo event limit reached')
  const spec=app.services[cmd.to]
  check(spec&&Object.hasOwn(spec.actions,cmd.op))
  const change=await apply(spec,next.state[cmd.to],cmd,now)
  if(count===1)result=change.result
  queue.push(...change.out)
 }
 return result
}
let lastTick=0
async function execute(options){
 const now=Date.now()
 if(now-lastTick>=2000){
  const timers=services.filter(([,s])=>s.actions.tick).map(([to])=>({to,op:'tick'}))
  if(timers.length){
   const next=structuredClone(data)
   await drive(next,timers,now)
   if(JSON.stringify(next.state)!==JSON.stringify(data.state))commit(next)
  }
  lastTick=now
 }
 if(options.method!=='POST')return view()
 const cmd=command(app,identity,JSON.parse(options.body),options.headers['idempotency-key'])
 const prior=data.receipts.find(r=>r.id===cmd.id&&r.to===cmd.to)
 const input=JSON.stringify(cmd.args)
 if(prior){
  check(input===prior.input,'Key already used with different input')
  return prior.answer
 }
 const next=structuredClone(data)
 const answer=await drive(next,[cmd],now)
 next.receipts.push({to:cmd.to,id:cmd.id,input,answer})
 next.receipts=next.receipts.slice(-64)
 commit(next)
 return answer
}
let tail=Promise.resolve()
export function localRequest(options){
 const task=tail.then(()=>execute(options))
 tail=task.catch(()=>{})
 return task.then(r=>Response.json(r),e=>Response.json({error:e.status?e.message:'Unable to apply this action. Reset if the saved data is incompatible.'},{status:e.status||400}))
}
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{
 const nav=document.querySelector('header nav button')
 nav?.click()
 requestAnimationFrame(()=>{
  const form=document.querySelector('form[data-op="'+button.dataset.open+'"]')
  form?.scrollIntoView({block:'center'})
  form?.querySelector('input,select')?.focus({preventScroll:true})
 })
}))
