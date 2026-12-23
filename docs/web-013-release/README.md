# WEB013 — The Next Chapter

Release presentation approved on 23 December 2026.

Summit Sight evolves its existing identity into an independent creative technology studio. The homepage curates the Floating Academy, character performance and original recordings. Beyond the Frame introduces conceptual studio research. Vestaryn retains its purpose and development boundaries with a reduced public disclosure scope.

Existing commercial capabilities, artist profiles, recordings, player behavior, world galleries and product studies are retained. The 165 existing public files are unchanged; the release marker is new. No new industrial release, price or availability is announced.

Validation: candidate lint/build, 47 existing control/lifecycle tests, desktop/mobile browser layout and interactions; the production successor is checked for all routes, scripts, links, exact media hashes and byte ranges. Audible listening and a dedicated assistive technology audit remain separate from browser playback checks.

```powershell
npm.cmd ci
node scripts/prepare-release-manifest.mjs
npm.cmd run lint
npm.cmd run build
node --test scripts/turnaround-controls.test.mjs scripts/watch-comparison.test.mjs scripts/comparison-player.test.mjs scripts/cinematic-playback.test.mjs scripts/studios-audio.test.mjs
npm.cmd run start -- --hostname 127.0.0.1 --port 3115
```

Run `npm.cmd run verify` from another terminal against the local production preview. Set `PREVIEW_URL=https://summit-sight.com` to verify the exact deployed release after its commit-specific Vercel success. The verifier checks the release marker and media manifest, so an older healthy deployment cannot satisfy this release check.

Production pages permit indexing. The historical Hall inspection page remains noindex and outside the sitemap. Private review dossiers, production archives and unpublished industrial previews are excluded.

Deployment uses the existing main branch and Vercel connection. Roll back with a normal revert through that same workflow, preserving history, then verify the restored release marker and media against the prior manifest.
