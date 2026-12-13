# WEB012 - Vestaryn identity and Studios release

Publication authorized by Human HQ on 13 December 2026; final LENA portrait direction supplied on 14 December. This release promotes the locally reviewed WEB010D / WEB011D refinement through the existing GitHub main branch and Vercel connection.

## Presentation

- Vestaryn is the overarching production environment. Human HQ retains creative direction and final authority. Vesty / Director, Executive Assistant, Resource Desk, knowledge and memory, execution controller and departments A-I have distinct responsibilities.
- Quality Council Q inspects independently and reports directly to Human HQ. The department explorer preserves that separate reporting path.
- Implemented, developmental and planned capabilities remain distinguished. The website does not claim a fully autonomous studio.
- Studios retains the shared music player, two artist profiles, four releases and 17 supplied recordings. Decorative development / preview labels and redundant presentation bars are removed while substantive project maturity and music provenance remain visible.
- Crown of Ashes retains the Floating Academy and matched comparison material. Its soundtrack cover uses the academy and Sapphire Reach visual direction.
- LENA's portrait now depicts her as an archmage on a moonlit academy terrace, with a warm late-night artist mood. R&B and deep house lead her category and influence order; her releases and other influences remain intact. The original rooftop portrait is preserved as an unused asset.

## Media and generation

The optimized LENA portrait is `public/media/studios/artwork/lena-archmage.webp` (1672 x 941). It was edited with the built-in imagegen tool using the previous LENA portrait as the identity reference. The exact prompt is [saved here](lena-portrait-prompt.txt). This is website artwork, not a change to the game's character foundation or Canon.

All public media and the release marker are recorded in [media-manifest.json](media-manifest.json). The marker's source digest covers app/public files (excluding the marker itself), Next configuration and dependency manifests. Private source refresh documents, local paths, raw generation output, evidence logs and review routes are excluded from the release.

## Verification

```powershell
npm.cmd ci
node scripts/prepare-release-manifest.mjs
npm.cmd run lint
npm.cmd run build
npm.cmd run test:studios
npm.cmd run start -- --hostname 127.0.0.1 --port 3113
```

In a second terminal:

```powershell
$env:PREVIEW_URL='http://127.0.0.1:3113'
npm.cmd run verify
```

The verifier requires the exact release marker, checks 19 content routes, production canonicals and crawl settings, links and fragments, client scripts, every public media hash, audio/video byte ranges, both replacement artworks and the absence of local preview routes. Public pages permit indexing; the retained historical hall-inspection page remains noindex and is omitted from the sitemap.

The same verifier can run against `https://summit-sight.com` after the exact commit's Vercel deployment succeeds. It distinguishes a healthy older deployment from this release. HTTP and source checks do not replace browser interaction, mobile visual review or human listening; those checks have not been established in this release environment.

## Release and rollback

Deploy with a normal fast-forward push to `main`. Preserve the existing domain, Vercel project and environment configuration. Verify the pushed commit's Vercel status and the live release marker before reporting publication complete. If rollback is needed, revert this release commit and deploy the revert through the same connection; do not rewrite main history.
