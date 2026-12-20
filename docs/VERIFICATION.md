# Local verification · Room reservations

## Latest local verification

The application code at `a8a027371d89` passed 18 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:20:00.999Z |
| `npm.cmd test` | 0 | 2026-12-20T09:20:34.824Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:20:57.874Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:09:50.089Z

    Done in 124ms

## npm.cmd test

Exit 0 · 2026-12-20T09:10:27.171Z

    ✔ one winner in 30 attempts and adjacent range accepted (7.2766ms)
    ✔ waitlist expiration advances to second member (2.363ms)
    ✔ series preview, atomic rejection and partial reservation (7.6279ms)
    ✔ workers require IPC and relay routes are private (151.5002ms)
    ✔ external database settings cannot start a demo (1.0852ms)
    ✔ service connection scopes reject shared databases (4.7373ms)
    ✔ command limits reset and isolate principals (0.5073ms)
    ✔ room-reservations contract maps public commands to actual handlers (4.3217ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (5724.7874ms)
    ✔ malformed event and changed rows roll back together (4397.5147ms)
    ✔ stable key survives changed business state but not a different payload or caller (5663.7488ms)
    ✔ each protected retry authenticates again including revocation (10.6471ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (1.1208ms)
    ✔ room release replays after changing state, while a downgraded admin loses access (5046.4487ms)
    ✔ token expiry, audience, revocation and private child environment (6.4197ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6576.169ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (4614.3616ms)
    ✔ React dashboard room-reservations (323.7296ms)
    ℹ tests 18
    ℹ suites 0
    ℹ pass 18
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 35762.0871

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:10:54.125Z

    PASS Room reservations weekly

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:11:38.997Z

    UI book Saved
    UI join Saved
    UI weekly 1 conflicts
    PASS browser Room reservations desktop + mobile

## Captured screenshots

- dashboard.png · 69201 bytes · SHA-256 7a88d81f3a5f03cfadf4dd66cad02139e6679bf05bc3c7201718a561f372710d
- mobile.png · 47768 bytes · SHA-256 7cf93ca2acc1bb79910e4003cd01100d9564b3ca56b0ff25078a915fcd1c6921

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
