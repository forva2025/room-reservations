# Local verification · Room reservations

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

An initial sandbox browser timeout and a later profile cleanup failure were resolved. The final browser run used a fresh profile and asynchronous cleanup.

## npm.cmd run build

Exit 0 · 2026-12-20T08:47:15.290Z

    Done in 229ms

## npm.cmd test

Exit 0 · 2026-12-20T08:45:13.524Z

    ✔ one winner in 30 attempts and adjacent range accepted (10.068ms)
    ✔ waitlist expiration advances to second member (1.8478ms)
    ✔ series preview, atomic rejection and partial reservation (86.0661ms)
    ✔ workers require IPC and relay routes are private (425.9395ms)
    ✔ external database settings cannot start a demo (3.7669ms)
    ✔ service connection scopes reject shared databases (4.319ms)
    ✔ command limits reset and isolate principals (0.5634ms)
    ✔ room-reservations contract maps public commands to actual handlers (76.9163ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (12288.69ms)
    ✔ malformed event and changed rows roll back together (5103.7449ms)
    ✔ token expiry, audience, revocation and private child environment (9.7131ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6472.9874ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (13567.7043ms)
    ✔ React dashboard room-reservations (1047.0887ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 46677.613

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:45:40.682Z

    PASS room_reservations 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:50:30.932Z

    PASS Room reservations weekly

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:47:48.474Z

    UI book Saved
    UI join Saved
    UI weekly 1 conflicts
    PASS browser Room reservations desktop + mobile

## Captured screenshots

- dashboard.png · 69201 bytes · SHA-256 7a88d81f3a5f03cfadf4dd66cad02139e6679bf05bc3c7201718a561f372710d
- mobile.png · 47768 bytes · SHA-256 7cf93ca2acc1bb79910e4003cd01100d9564b3ca56b0ff25078a915fcd1c6921

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
