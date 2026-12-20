# Room reservations

Start with the [repository README](../README.md).

Book suite 1, join the queue as Lee, release slot 1 and confirm the new hold within five minutes. Use ISO timestamps with a zone. Calendar serializes half-open intervals. Inventory publishes names and Queue offers released slots in insertion order. Maintenance uses the same exclusion rule.

## Service commands

- **inventory** · `rename` — Rename room room, name
- **calendar** · `book` — Book or block room, start, end, member, kind
- **queue** · `join` — Join waitlist slot, member
- **calendar** · `cancel` — Release slot id
- **calendar** · `confirm` — Accept offer id, member

## Verification

Run `npm test` from this repository.


## Extended workflow

Set daily UTC hours before previewing a series. The preview is advisory. Each preview replaces the previous results and operators see their own rows. All mode rechecks each occurrence in the same transaction and aborts on any conflict. Available mode skips conflicts. Existing bookings survive hours changes. A week is seven UTC days, so local wall time can shift across daylight saving boundaries.

### Preview or reserve weekly

POST /v1/calendar/weekly

    {"room":"1","start":"2027-05-03T09:00Z","end":"2027-05-03T10:00Z","member":"Lee","weeks":"4","mode":"preview"}

### Set daily UTC hours

POST /v1/calendar/hours

    {"room":"1","opens":"8","closes":"18"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Book a middle week, preview the series and verify all mode rolls back every other week. After expiry inspect the next queue candidate. Concurrent releases for overlapping queues still require fairness tests.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Weekly schedules use UTC. Add timezone-aware recurrence, accessible multi-week planning and a database-level range constraint.
