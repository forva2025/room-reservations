import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
const slot={room:'1',start:'2027-01-01T09:00Z',end:'2027-01-01T10:00Z',member:'A'}
test('one winner in 30 attempts and adjacent range accepted',()=>{
 const {act,state}=lab(app)
 act('calendar','book',slot)
 for(let i=1;i<30;i++)assert.throws(()=>act('calendar','book',slot))
 act('calendar','book',{...slot,start:slot.end,end:'2027-01-01T11:00Z'})
 assert.equal(state.calendar.slots.length,2)
})
test('waitlist expiration advances to second member',()=>{
 const {act,state,advance}=lab(app)
 act('calendar','book',slot)
 for(const member of ['B','C'])act('queue','join',{slot:'1',member})
 act('calendar','cancel',{id:'1'})
 advance(300001)
 assert.throws(()=>act('calendar','confirm',{id:'2',member:'B'}))
 act('calendar','confirm',{id:'3',member:'C'})
 assert.equal(state.calendar.slots[2].status,'booked')
})

test('series preview, atomic rejection and partial reservation',()=>{
 const {act,state}=lab(app), series={...slot,weeks:'3',mode:'preview'}
 act('calendar','book',slot)
 act('calendar','weekly',series)
 assert.equal(state.calendar.preview[0].outcome,'conflict')
 assert.throws(()=>act('calendar','weekly',{...series,mode:'all'}))
 act('calendar','weekly',{...series,mode:'available'})
 assert.equal(state.calendar.slots.length,3)
 act('calendar','hours',{room:'1',opens:'12',closes:'18'})
 assert.throws(()=>act('calendar','book',{...slot,room:'1'}))
})
