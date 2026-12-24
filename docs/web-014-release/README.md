# WEB014 — The Art of Commerce

Summit Sight introduces an integrated catalogue for Assets, Tools, Games and Studios, including the three published Industrial Essentials products and direct links to their marketplaces. Creative portfolio routes, studio recordings, player behavior and approved media remain available.

## Catalogue maintenance

Product entries and categories are maintained in `app/lib/catalogue-data.ts` and `app/lib/catalogue.ts`. Add public, verified product records with exact listing links, product-specific media, price and format claims supported by current evidence, and truthful availability. Optional facts, related products and bundle references are supported. Marketplace checkout and download delivery remain external. Product and custom inquiries prepare a structured email draft.

## Checks

```powershell
npm.cmd ci
node scripts/prepare-release-manifest.mjs
npm.cmd run lint
npm.cmd run build
node --test scripts/*.test.mjs
npm.cmd run start -- --hostname 127.0.0.1 --port 3117
```

Run `npm.cmd run verify` from another terminal against the local production preview. Set `PREVIEW_URL=https://summit-sight.com` to verify the exact deployed release after the commit is deployed. The verifier checks the release marker, sitemap, navigation, public indexing, media manifest and byte ranges.

Public pages permit indexing. The historical Hall inspection remains noindex and outside the sitemap. Deployment uses the existing main branch and Vercel workflow.
