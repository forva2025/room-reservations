export const portDefault=4110
export const project={
  "id": "room_reservations",
  "race": 1,
  "collection": "slots",
  "base": 0,
  "denial": [
    "calendar",
    "cancel",
    {
      "id": "1"
    }
  ],
  "services": [
    "inventory",
    "calendar",
    "queue"
  ],
  "delay": 500
}
export const edges={
  "calendar": [
    "queue.released",
    "queue.opened",
    "queue.failed"
  ],
  "inventory": [
    "calendar.named"
  ],
  "queue": [
    "calendar.offer"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
