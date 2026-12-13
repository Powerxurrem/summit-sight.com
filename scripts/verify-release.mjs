import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import ts from "typescript";

const origin = new URL(process.env.PREVIEW_URL || "http://127.0.0.1:3113");
assert.ok(["127.0.0.1", "localhost", "summit-sight.com", "www.summit-sight.com"].includes(origin.hostname));
const canonical = "https://summit-sight.com";
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const marker = await readFile("public/release.json");
const media = JSON.parse(await readFile("docs/web-012-release/media-manifest.json", "utf8"));
const code = ts.transpileModule(await readFile("app/lib/studios.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { artists, releases } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
const routes = ["/", "/vestaryn", "/crown-of-ashes", "/crown-of-ashes/hall-inspection", "/projects", "/work", "/services", "/how-it-works", "/about", "/contact", "/studios", "/studios/soundtracks", "/studios/experimental", ...artists.map(a => `/studios/artists/${a.slug}`), ...releases.map(r => `/studios/releases/${r.slug}`)];
const result = { origin: origin.origin, checkedAt: new Date().toISOString(), release: JSON.parse(marker), routes: [], media: [], byteRanges: [] };
const fetchSite = path => fetch(new URL(path, origin), { signal: AbortSignal.timeout(60000) });
const liveMarker = await fetchSite("/release.json");
assert.equal(liveMarker.status, 200, "Release marker available");
assert.equal(hash(Buffer.from(await liveMarker.arrayBuffer())), hash(marker), "Exact release marker");
const pages = new Map(), scripts = new Set();
for (const route of routes) {
  const response = await fetchSite(route);
  assert.equal(response.status, 200, route);
  assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag") || ""), `${route} no global preview header`);
  const html = await response.text();
  pages.set(route, html);
  assert.equal((html.match(/<main[\s>]/g) || []).length, 1, `${route} main`);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route} h1`);
  assert.equal((html.match(/<audio[\s>]/g) || []).length, 1, `${route} shared audio owner`);
  assert.match(html, /<audio[^>]*preload="none"/);
  assert.ok(!/<audio[^>]*(?:src=|autoplay)/i.test(html), `${route} silent first visit`);
  if (route.endsWith("/hall-inspection")) assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  else assert.match(html, /<meta name="robots" content="index, follow"/);
  if (!route.endsWith("/hall-inspection")) {
    const href = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(href, `${route} canonical present`);
    assert.equal(new URL(href).href, new URL(route, canonical).href, `${route} production canonical`);
  }
  assert.ok(!/127\.0\.0\.1|localhost|[A-Z]:\\(?:Users|projects)|\.operational|href="\/review\//.test(html), `${route} no local/private references`);
  assert.ok(!/DEVELOPMENT PREVIEW|DEVELOPMENT ARTWORK/.test(html), `${route} presentation cleanup`);
  for (const match of html.matchAll(/<script[^>]+src="([^"]+)"/g)) scripts.add(match[1].replaceAll("&amp;", "&"));
  result.routes.push({ route, status: response.status });
}
for (const script of scripts) assert.equal((await fetchSite(script)).status, 200, script);
for (const [route, html] of [...pages]) for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
  const href = match[1].replaceAll("&amp;", "&");
  if (!href.startsWith("/") && !href.startsWith("#")) continue;
  const target = new URL(href, new URL(route, origin));
  if (target.pathname.startsWith("/media/")) { assert.equal((await fetch(new URL(target.pathname, origin), { method: "HEAD" })).status, 200, href); continue; }
  let destination = pages.get(target.pathname);
  if (!destination) { const response = await fetchSite(target.pathname); assert.equal(response.status, 200, href); destination = await response.text(); pages.set(target.pathname, destination); }
  if (target.hash) assert.ok(destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${route} fragment ${href}`);
}
const robots = await (await fetchSite("/robots.txt")).text();
assert.match(robots, /Allow: \/\s/);
assert.ok(!/Disallow: \/\s/.test(robots));
assert.ok(robots.includes(`${canonical}/sitemap.xml`));
const sitemap = await (await fetchSite("/sitemap.xml")).text();
assert.ok(!/127\.0\.0\.1|localhost|\/review\//.test(sitemap));
for (const route of routes.filter(r => !r.endsWith("/hall-inspection"))) assert.ok(sitemap.includes(`${canonical}${route}</loc>`), route);
for (const route of ["/review/web008", "/review/web007/vestaryn", "/review/web007/projects", "/studios/artists/unknown", "/studios/releases/unknown", "/studios/releases/first-light", "/studios/releases/velvet-mischief"]) assert.equal((await fetchSite(route)).status, 404, route);
for (const [path, expected] of Object.entries(media)) {
  const urlPath = `/${path.replace(/^public\//, "")}`;
  const response = await fetchSite(urlPath);
  assert.equal(response.status, 200, path);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length, expected.bytes, path);
  assert.equal(hash(bytes), expected.sha256, path);
  if (path.endsWith(".mp3") || path.endsWith(".mp4")) {
    const range = await fetch(new URL(urlPath, origin), { headers: { Range: "bytes=0-63" }, signal: AbortSignal.timeout(30000) });
    assert.equal(range.status, 206, path);
    assert.equal(range.headers.get("content-range"), `bytes 0-63/${expected.bytes}`, path);
    assert.deepEqual(Buffer.from(await range.arrayBuffer()), bytes.subarray(0, 64), path);
    result.byteRanges.push(path);
  }
  result.media.push({ path, ...expected });
}
const cover = "/media/studios/artwork/crown-of-ashes-sapphire.webp";
for (const route of ["/studios", "/studios/soundtracks", "/studios/artists/lena", "/studios/releases/crown-of-ashes"]) assert.ok(pages.get(route).includes(cover), route);
for (const route of ["/", "/studios", "/studios/artists/lena"]) {
  assert.ok(pages.get(route).includes("/media/studios/artwork/lena-archmage.webp"), `${route} archmage portrait`);
  assert.ok(!pages.get(route).includes("/media/studios/artwork/lena-profile.png"), `${route} replaced portrait`);
}
assert.equal(artists.find(artist => artist.slug === "lena").category, "R&B / deep house / after hours");
assert.match(pages.get("/vestaryn"), /The infrastructure/);
assert.match(pages.get("/vestaryn"), /Q reports directly to HQ/);
assert.match(pages.get("/crown-of-ashes"), /F008 \/ THE ART OF NATURE/);
assert.equal(releases.flatMap(r => r.tracks.filter(t => t.audio)).length, 17);
if (process.env.VERIFICATION_OUTPUT) await writeFile(process.env.VERIFICATION_OUTPUT, JSON.stringify(result, null, 2));
console.log(`PASS: exact release marker, ${result.routes.length} content routes, ${scripts.size} scripts, ${result.media.length} media hashes and ${result.byteRanges.length} byte ranges. Browser/audible review is separate.`);
