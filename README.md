# Summit Sight

An independent AI research and development portfolio, with Vestaryn as the flagship project and retained creative studies. Next.js 16.2, React 19, TypeScript and Tailwind CSS 4. Nineteen content routes, structured local content and reusable client components. The existing Vercel connection and Git remote are retained. No database, CRM, accounts, analytics or new runtime dependencies.

The current release is [WEB012: Vestaryn identity and Studios](docs/web-012-release/README.md), including the production environment architecture, Crown of Ashes and the local music catalogue.

## Local preview

```powershell
npm.cmd install
npm.cmd run dev -- --port 3100
```

Open http://localhost:3100. Use `npm` on systems without PowerShell's script restriction. For a production preview:

```powershell
npm.cmd run build
npm.cmd run start -- --port 3100
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Independent research positioning, Vestaryn, project previews and selected visual studies |
| `/vestaryn` | Orchestration architecture, scoped demonstrations, evidence and limitations |
| `/crown-of-ashes` | Floating Academy, matched visual comparisons and development context |
| `/studios` | Music catalogue, shared player, artist profiles and releases |
| `/projects` | Vestaryn, Cinema Lab, Silen and Crown of Ashes with project status |
| `/services` | Four service details with applications, inputs and deliverables |
| `/work` | Image lightbox, before/after, environment tabs, image-sequence viewer, videos |
| `/how-it-works` | Five proposed production stages and briefing guidance |
| `/about` | Independent research positioning and principles |
| `/contact` | Validated inquiry draft, copy and text-download options |

Obsolete product, book, software and arcade routes have been removed. History remains recoverable from the original commit. The separate `oddloop-mobile/` directory remains untouched and is excluded from this web app's checks.

## Content and media

- Services and workflow: `app/lib/content.ts`.
- Selected work, transformation sets, image sequence: `app/lib/work.ts`.
- Reusable interactive viewers: `app/components/showcases.tsx`; the turnaround player is in `app/components/sequence-viewer.tsx`.
- Optimized local media: `public/media/`.
- Asset origin and prompts: [docs/media-prompts.md](docs/media-prompts.md).

Add a service to the services array to update both home previews and the detail page. Add entries to selectedWork to update home previews and the Work gallery. Add media to `public/media/` and point the metadata at it. Replace the image-sequence array with actual product views when supplied. Add videos through VideoCard; use a local poster and H.264 MP4 for broad browser support.

The Reference image → Interactive result showcase has two choices in `turnaroundStudies` in `app/lib/work.ts`: **Milk carton** (the unchanged default `multiAngleStudy`) and **Soap bottle** (`soapStudy`). Each has eight generated views. Milk uses `public/media/milk-turnaround/`; soap uses `public/media/soap-turnaround/`. `TurnaroundStudies` renders accessible tabs and only mounts the active study, resetting its viewer to the front when switching. Milk's front, nutrition, sunrise back and storage panels are preserved. Good Hands soap adds an opaque oxblood pump bottle with botanical front artwork and a dense back label. The fifth frame (180°) is the back in both sets.

To replace or add a study, configure `{ id, label, description, study }` in `turnaroundStudies`. Replace each study's `original.image` and `result.frames` together; frames have `{ src, alt, angle }`, with angles in degrees ordered around the product. Update captions, `result.studyLabel` and disclosure for the actual assets. A null source still displays the placeholder. No viewer changes are required for another customer-approved sequence.

The player supports pointer/touch dragging, wrapping arrows, a native angle slider, keyboard arrows and Home/End. Adjacent responsive images are prepared only as the viewer approaches the viewport or is used; image changes wait for decoding and respect reduced motion. All imagery is fictional concept material. Generated unseen surfaces and viewing angles are approximate. The older twelve illustrated SVGs are retained as unused legacy assets. Motion studies animate still images. No client affiliations, commercial results or 3D reconstruction accuracy are implied.

See the [milk contact sheet](docs/ss-002/milk-accepted-views.jpg), [four-face artwork](docs/ss-002/milk-packaging-artwork.webp), [visual review and verification](docs/verification.md), and [milk generation prompts](docs/ss-002/milk-generation-prompts.json). To regenerate WebP derivatives and the contact sheet from the original PNGs, set `SUMMIT_TURNAROUND_SOURCE_DIR` as recorded in [media-prompts.md](docs/media-prompts.md), then run `node scripts/prepare-milk-turnaround.mjs`. No generation backend or API key is needed to run the site. The earlier amber trial remains preserved as unused assets; `prepare-turnaround.mjs` rebuilds that historical trial.

The [soap contact sheet](docs/ss-002/soap-accepted-views.jpg), [front/back label artwork](docs/ss-002/soap-label-artwork.webp) and [soap prompts](docs/ss-002/soap-generation-prompts.json) document the second study. Run `node scripts/prepare-soap-turnaround.mjs` with the same source-directory environment variable to rebuild its derivatives. Product, formula and label copy are fictional; fine print and illustration details may vary across generated views.

## Inquiry behavior and configuration

The prior website's public mailbox, `summit-sight@hotmail.com`, is retained in `studioEmail`. No verified web submission endpoint was found; mailbox deliverability has not been independently verified. The form validates five fields and prepares a draft link. The visitor opens an email app, then reviews and sends there. It never reports delivery. Copy and download alternatives support visitors without an email app. Long briefs avoid truncated mailto links and instruct visitors to paste or attach the full text.

`SITE_URL` can override the canonical origin; the default is `https://summit-sight.com`. Public metadata permits indexing and `/sitemap.xml` lists the public content routes. This setting contains no secret. No environment files were changed or added.

If direct delivery is required later, connect a verified endpoint and implement server validation, abuse handling and genuine response/error states before changing delivery copy. No backend is needed for the current email-draft flow.

## Checks

The Work page's Virtual Stage showcase follows the existing cinematic studies at `/work#virtual-stage`. It uses the real WEB-MOTION-002 clips, a shared play/pause control and three world selections. Desktop pairs the original clay interval with the selected result; mobile features the result with a **Compare original** toggle. Playback starts only on request, loops both clips together, and pauses offscreen, when the tab is hidden or when reduced motion is requested. Only clay and the selected world are loaded after Play. See [WEB-005 delivery and exact source paths](docs/web-005/README.md) and the [media manifest](docs/web-005/media-manifest.json).

Additional checks for this showcase:

```powershell
node --test scripts/comparison-player.test.mjs
$env:PREVIEW_URL='http://localhost:3101'
node scripts/verify-virtual-stage.mjs
node scripts/verify-cinematic-studies.mjs
```

`scripts/prepare-virtual-stage.mjs` reads the delivered B files and receipts without changing them. It copies the existing world web clips, creates an optimized clay copy and converts the supplied frame-60 posters to WebP. All four website clips retain 121 frames at 24 fps. New media is owned by the website under `public/media/virtual-stage/`. The preparation script refuses to overwrite different existing media.

```powershell
npm.cmd run lint
npm.cmd run build
node --test scripts/turnaround-controls.test.mjs
npm.cmd run verify
```

The control tests use Node 24's built-in TypeScript support. Run the last check against a production preview on port 3100, or set `PREVIEW_URL`. It verifies page responses, navigation links, metadata, local media, removed-route 404s, media budgets, native control markup, reference/frame order, configuration, full image decoding, matching dimensions and responsive image optimization. It does not substitute for browser interaction or visual inspection.

See [docs/verification.md](docs/verification.md) for this delivery's verification and remaining browser QA.

## Deployment

Production deploys from `main` through the existing GitHub/Vercel connection. The user explicitly authorized publishing WEB012 on 13 December 2026, with the final LENA portrait direction on 14 December. The prior WEB-006 authorization remains recorded in its release notes. See [the release notes](docs/web-006/README.md). The existing domain, Vercel connection, environment configuration and remote are retained. Browser checks, build checks and HTTP/media delivery checks are recorded separately.
