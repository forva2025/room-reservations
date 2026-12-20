import {check,find,qty} from '../core/db.js'
export default {seed:{rooms:Array.from({length:6},(_,i)=>({id:String(i+1),name:'Suite '+(i+1),capacity:4+i}))},actions:{
 rename(s,a,e){find(s.rooms,a.room).name=a.name;e('calendar','named',a)}
}}
