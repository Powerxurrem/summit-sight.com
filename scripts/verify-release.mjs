import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import ts from "typescript";

const origin = new URL(process.env.PREVIEW_URL || "http://127.0.0.1:3117");
assert.ok(["127.0.0.1", "localhost", "summit-sight.com", "www.summit-sight.com"].includes(origin.hostname), "Approved local or production origin");
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const manifest = JSON.parse(await readFile("docs/web-014-release/media-manifest.json", "utf8"));
const marker = await readFile("public/release.json");
const code = ts.transpileModule(await readFile("app/lib/studios.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { artists, releases } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
const routes = ["/", "/research", "/vestaryn", "/crown-of-ashes", "/crown-of-ashes/hall-inspection", "/projects", "/work", "/services", "/how-it-works", "/about", "/contact", "/studios", "/studios/soundtracks", "/studios/experimental", ...artists.map(a => `/studios/artists/${a.slug}`), ...releases.map(r => `/studios/releases/${r.slug}`)];
const privateCopy = /Resource Desk|Executive Assistant|Human HQ|specialist departments|Department [A-Q]|Scene Foundry|Vesty\s*\/\s*Director|120 video frames|\.operational|[A-Z]:\\(?:Users|projects)/i;
const result = { release: "WEB014-20261224", checkedAt: new Date().toISOString(), origin: origin.origin, routes: [], scripts: [], media: [], byteRanges: [], internalLinks: 0, limits: "HTTP and source checks; real browser review recorded separately." };
const request = path => fetch(new URL(path, origin), { signal: AbortSignal.timeout(30000) });
const sitemap = await (await request("/sitemap.xml")).text();
const catalogueRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname).filter(path => path === "/catalogue" || path.startsWith("/catalogue/"));
for (const path of ["/catalogue", "/catalogue/assets", "/catalogue/tools", "/catalogue/games", "/catalogue/studios"]) assert.ok(catalogueRoutes.includes(path), path);
routes.push(...new Set(catalogueRoutes));
const pages = new Map(), scripts = new Set();
for (const route of routes) {
  const response = await request(route);
  assert.equal(response.status, 200, route);
  assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag") || ""), `${route} no staging header`);
  const html = await response.text();
  if (route.endsWith("/hall-inspection")) assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  else assert.match(html, /<meta name="robots" content="index, follow"/);
  assert.equal((html.match(/<main[\s>]/g) || []).length, 1, `${route} main`);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route} h1`);
  assert.equal((html.match(/<audio[\s>]/g) || []).length, 1, `${route} one shared audio owner`);
  assert.match(html, /<audio[^>]*preload="none"/);
  assert.ok(!/<audio[^>]*(?:src=|autoplay)/i.test(html), `${route} silent first visit`);
  assert.ok(!privateCopy.test(html), `${route} disclosure boundary`);
  assert.ok(!/https?:\/\/(?:127\.0\.0\.1|localhost)/.test(html), `${route} no local path disclosure`);
  if (!route.endsWith("/hall-inspection")) assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]).href, new URL(route, "https://summit-sight.com").href, `${route} canonical`);
  for (const match of html.matchAll(/<script[^>]+src="([^"]+)"/g)) scripts.add(match[1].replaceAll("&amp;", "&"));
  pages.set(route, html);
  result.routes.push({ route, status: response.status });
}
for (const path of scripts) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  const script = await response.text();
  assert.ok(!privateCopy.test(script), `${path} no confidential copy in served bundles`);
  result.scripts.push(path);
}
for (const [route, html] of [...pages]) for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
  const href = match[1].replaceAll("&amp;", "&");
  if (!href.startsWith("/") && !href.startsWith("#")) continue;
  const target = new URL(href, new URL(route, origin));
  if (target.pathname.startsWith("/media/")) { assert.equal((await fetch(new URL(target.pathname, origin), {method:"HEAD"})).status,200,href); continue; }
  let destination = pages.get(target.pathname);
  if (!destination) { const response = await request(target.pathname); assert.equal(response.status,200,href); destination = await response.text(); pages.set(target.pathname,destination); }
  if (target.hash) assert.ok(destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${route} fragment ${href}`);
  result.internalLinks++;
}
for (const [path, expected] of Object.entries(manifest)) {
  const url = `/${path.replace(/^public\//, "")}`;
  const response = await request(url);
  assert.equal(response.status,200,path);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length, expected.bytes, path);
  assert.equal(hash(bytes), expected.sha256, path);
  if (/\.(mp3|mp4)$/.test(path)) {
    const range = await fetch(new URL(url,origin),{headers:{Range:"bytes=0-63"}});
    assert.equal(range.status,206,path);
    assert.equal(range.headers.get("content-range"),`bytes 0-63/${expected.bytes}`);
    assert.deepEqual(Buffer.from(await range.arrayBuffer()),bytes.subarray(0,64));
    result.byteRanges.push(path);
  }
  result.media.push({path,...expected});
}
assert.equal(hash(Buffer.from(await (await request("/release.json")).arrayBuffer())), hash(marker));
const robots = await (await request("/robots.txt")).text();
assert.match(robots,/Allow: \/\s/);
assert.match(robots,/Disallow: \/review\/\s/);
assert.ok(!/Disallow: \/\s/.test(robots));
assert.ok(robots.includes("https://summit-sight.com/sitemap.xml"));
for (const route of routes.filter(r=>!r.endsWith("/hall-inspection"))) assert.ok(sitemap.includes(`${new URL(route,"https://summit-sight.com").href}</loc>`),route);
for (const route of ["/review/web008", "/.env", "/docs/web-013/README.md", "/studios/artists/unknown", "/studios/releases/first-light", "/studios/releases/velvet-mischief", "/catalogue/unknown", "/catalogue/assets/unknown"]) assert.equal((await request(route)).status,404,route);
assert.equal(releases.flatMap(r=>r.tracks.filter(t=>t.audio)).length,17);
assert.match(pages.get("/research"), /RESEARCH DIRECTION/);
assert.match(pages.get("/research"), /rather than a demonstration of a new geometry system/);
assert.match(pages.get("/work"), /id="character-performance"/);
assert.match(pages.get("/contact"), /does not send inquiries directly/);
if (process.env.VERIFICATION_OUTPUT) await writeFile(process.env.VERIFICATION_OUTPUT,JSON.stringify(result,null,2));
console.log(`PASS: ${result.routes.length} routes, ${scripts.size} scripts, ${result.internalLinks} links, ${result.media.length} exact public files, ${result.byteRanges.length} byte ranges, production indexing and disclosure checks.`);
