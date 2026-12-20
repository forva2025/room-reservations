# Browser-only preview · room-reservations

From the repository root use Node 26 and the dependencies pinned in package-lock.json. The reviewed build used Node 26.15.1 and esbuild 0.28.2. No other checkout, external API, database or credentials are required.

```sh
node demo/build.mjs --check
node demo/build.mjs --preview
```

The first command builds and compares all five SHA-256 digests with [the reviewed manifest](sha256.json). The second also serves the preview on an unused loopback port. Open the printed address and stop with Ctrl+C. Try the sample forms in order, change an input, reload and reset. For the full application see [local setup](../README.md#run-locally).

## Build boundary

- Only the contents of `dist/pages/` belong in the static site. Include `.nojekyll` and `notices.txt`. Keep the application bundle in the parent dist directory separate. Never publish the source tree or this preview server as the website.
- The adapter uses the React components, form catalog, domain handlers and service views. The esbuild plugin adapts the UI request calls, dispatch helpers and input validator in memory. Review the extraction boundaries when changing core/ui.jsx, core/db.js or core/access.js. The build checks dependency names and service imports.
- This synthetic admin simulation processes queued events locally. It has no authentication boundary, worker IPC, SQL constraints, durable delivery or concurrent users. Timer handling depends on foreground activity. Only enter fictitious values.
- Tab storage uses a project-specific key, a 1,000,000-byte snapshot bound and a 64-receipt window. A refresh normally restores state. Reset clears just this project. With storage disabled, reload discards changes. A duplicated tab can start with copied data. Other pages on the same origin can access browser storage. Project keys prevent accidental collisions, not disclosure.
- For intentional changes run `node demo/build.mjs` to print candidate hashes. Review the diff, notices and fixture data. Exercise desktop, touch, nested paths and cross-project reset behavior before accepting new hashes. Update sha256.json only after independent verification, then rerun --check. Keep deployment a separate approval step.
