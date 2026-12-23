# Summit Sight

Independent creative technology studio: original worlds, cinematic stories, characters, digital assets, sound, music and experimental creative production technology. Built with Next.js 16.2, React 19 and TypeScript.

The current presentation is documented in [WEB013](docs/web-013-release/README.md). [WEB012](docs/web-012-release/README.md) retains the predecessor release record.

Read AGENTS.md and the relevant installed guides in node_modules/next/dist/docs before application changes.

## Develop and verify

```powershell
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1 --port 3100
npm.cmd run lint
npm.cmd run build
```

Production preview: `npm.cmd run start -- --hostname 127.0.0.1 --port 3115`. Run `npm.cmd run verify` separately. The verifier checks routes, links, indexing, the exact release marker, all public media and audio/video byte ranges.

Routes include the main portfolio, Beyond the Frame at /research, Vestaryn, Crown of Ashes, creative capabilities, visual studies and the Studios listening room. The shared music player persists through ordinary client navigation. First visits and refreshes stay silent.

The contact form prepares a draft for visitors to review and send in their own email app; it does not send directly. Generated product and performance studies retain their disclosures. Development projects are classified separately from recordings and available work.

Use the existing GitHub main/Vercel workflow for authorized releases. Generate and verify a release manifest before publication; verify the deployed marker afterward. Keep private review documents, credentials and native production files out of public assets.
