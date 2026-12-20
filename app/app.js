import inventory from './inventory.js'
import calendar from './calendar.js'
import queue from './queue.js'
export default {title:"Room reservations",services:{inventory,calendar,queue},tools:[
  [
    "calendar",
    "weekly",
    "Preview or reserve weekly",
    {
      "room": "1",
      "start": "2027-05-03T09:00Z",
      "end": "2027-05-03T10:00Z",
      "member": "Lee",
      "weeks": "4",
      "mode": [
        "preview",
        "available",
        "all"
      ]
    }
  ],
  [
    "calendar",
    "hours",
    "Set daily UTC hours",
    {
      "room": "1",
      "opens": "8",
      "closes": "18"
    }
  ]
],forms:[
  [
    "inventory",
    "rename",
    "Rename room",
    {
      "room": "1",
      "name": "Studio"
    }
  ],
  [
    "calendar",
    "book",
    "Book or block",
    {
      "room": "1",
      "start": "2027-05-03T09:00Z",
      "end": "2027-05-03T10:00Z",
      "member": "Ari",
      "kind": [
        "booking",
        "maintenance"
      ]
    }
  ],
  [
    "queue",
    "join",
    "Join waitlist",
    {
      "slot": "1",
      "member": "Lee"
    }
  ],
  [
    "calendar",
    "cancel",
    "Release slot",
    {
      "id": "1"
    }
  ],
  [
    "calendar",
    "confirm",
    "Accept offer",
    {
      "id": "2",
      "member": "Lee"
    }
  ]
]}
