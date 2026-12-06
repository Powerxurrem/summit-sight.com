import assert from "node:assert/strict";
import {readFile, writeFile, mkdir, readdir} from "node:fs/promises";
import {createHash} from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const base=process.env.PREVIEW_URL||"http://localhost:3100";
const canonicalOrigin=new URL(process.env.SITE_URL||"https://summit-sight.com").origin;
const reportPath=process.env.VERIFICATION_OUTPUT||".local/web-006-evidence/verification.json";
const routes=["/","/vestaryn","/projects","/work","/about","/contact","/services","/how-it-works"];
const pages=new Map();
const checks=[];
function pass(message){checks.push(message);console.log(`PASS ${message}`);}
for(const route of routes){
  const res=await fetch(base+route);assert.equal(res.status,200,route);
  assert.doesNotMatch(res.headers.get("x-robots-tag")||"",/noindex|nofollow/i);
  const raw=await res.text();const html=raw.replace(/<script\b[\s\S]*?<\/script>/g,"");pages.set(route,html);
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`${route} one h1`);
  assert.match(html,/<html[^>]+lang="en"/);
  assert.match(html,/<main id="main"/);assert.match(html,/href="#main"/);
  assert.match(html,/<meta name="description" content="[^"]{35,}"/);
  assert.match(html,/<meta name="robots" content="index, follow"/);
  assert.doesNotMatch(html,/noindex|Local review candidate|Publication pending/i);
  const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];assert.ok(canonical,`${route} canonical`);assert.equal(new URL(canonical).pathname,route);assert.equal(new URL(canonical).origin,canonicalOrigin);
  assert.match(html,/<meta property="og:image" content="[^"]*opengraph-image/);
  assert.doesNotMatch(html,/[A-Z]:\\Users\\|(?:comm|commission|delivery|authority)-[a-f0-9]{12,}|exec-[a-f0-9]{8}-/i);
  const scripts=[...new Set([...raw.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]))];
  for(const src of scripts){const script=await fetch(new URL(src.replaceAll("&amp;","&"),base));assert.equal(script.status,200);assert.match(script.headers.get("content-type"),/javascript/);}
  pass(`${route}: response, semantic landmarks, title hierarchy, public metadata, indexing and client scripts`);
}
for(const [route,html] of pages){
  for(const [,href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
    const url=new URL(href.replaceAll("&amp;","&"),base+route);if(url.origin!==new URL(base).origin)continue;
    if(url.pathname.startsWith("/media/")){assert.equal((await fetch(url,{method:"HEAD"})).status,200,href);continue;}
    const destination=pages.get(url.pathname);assert.ok(destination,`${route}: known local route ${href}`);
    if(url.hash){const id=decodeURIComponent(url.hash.slice(1));assert.ok(destination.includes(`id="${id}"`),`${route}: fragment ${href}`);}
  }
}
pass("All rendered internal navigation links and fragments resolve across eight pages");
assert.match(pages.get("/vestaryn"),/120/);assert.match(pages.get("/vestaryn"),/unapproved draft/);assert.match(pages.get("/vestaryn"),/not a completed Unreal production/);assert.match(pages.get("/vestaryn"),/not existing industrial deployments/);
assert.match(pages.get("/vestaryn"),/id="how-vestaryn-works"/);
assert.match(pages.get("/vestaryn"),/HQ retains approval and the final decision/);
assert.match(pages.get("/projects"),/not presented as a released game/);
assert.match(pages.get("/work"),/id="virtual-stage"/);assert.match(pages.get("/work"),/lena-performance-v2/);
assert.match(pages.get("/contact"),/This form does not send inquiries directly/);assert.match(pages.get("/contact"),/AI systems &amp; Vestaryn/);
assert.equal((pages.get("/").match(/<video\b/g)||[]).length,0,"Homepage loads no video players");
const workVideos=pages.get("/work").match(/<video\b[^>]*>/g)||[];assert.equal(workVideos.length,5);
for(const video of workVideos){assert.match(video,/preload="none"/);assert.doesNotMatch(video,/\sautoPlay=|\sautoplay=/);}
pass("Case study boundaries, portfolio labels, contact behavior and poster-first retained media markup");
for(const rel of ["/robots.txt","/sitemap.xml","/manifest.webmanifest","/opengraph-image"]){const response=await fetch(base+rel);assert.equal(response.status,200,rel);if(rel==="/robots.txt"){const robots=await response.text();assert.match(robots,/Allow: \//);assert.doesNotMatch(robots,/Disallow: \//);assert.ok(robots.includes(canonicalOrigin+"/sitemap.xml"));}else if(rel==="/sitemap.xml"){const sitemap=await response.text();for(const route of routes)assert.ok(sitemap.includes(`<loc>${new URL(route,canonicalOrigin).href}</loc>`));}else if(rel==="/opengraph-image"){const data=Buffer.from(await response.arrayBuffer());const meta=await sharp(data).metadata();assert.equal(meta.width,1200);assert.equal(meta.height,630);}}
pass("Public robots, eight-route sitemap, web manifest and generated 1200×630 social image");
const preserved=[];
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});for(const entry of entries){const file=path.join(dir,entry.name);if(entry.isDirectory())await walk(file);else if(/\.(mp4|webp|svg)$/.test(file)){const bytes=await readFile(file);const res=await fetch(base+"/"+file.replaceAll(path.sep,"/").replace(/^public\//,""));assert.equal(res.status,200,file);const served=Buffer.from(await res.arrayBuffer());assert.equal(createHash("sha256").update(served).digest("hex"),createHash("sha256").update(bytes).digest("hex"),file);if(file.endsWith(".webp"))await sharp(bytes).raw().toBuffer();if(file.endsWith(".mp4")){const range=await fetch(base+"/"+file.replaceAll(path.sep,"/").replace(/^public\//,""),{headers:{Range:"bytes=0-1023"}});assert.equal(range.status,206,file);}preserved.push({path:file.replaceAll(path.sep,"/"),bytes:bytes.length,sha256:createHash("sha256").update(bytes).digest("hex")});}}}
await walk("public/media");pass(`${preserved.length} local media files served with matching hashes, WebP full decode and MP4 byte ranges`);
const result={date:new Date().toISOString(),base,routes,checks,media:preserved,boundaries:["HTTP/source checks do not prove browser hydration, interaction, responsive layout, continuous playback, perceptual quality or human acceptance."]};
await mkdir(path.dirname(reportPath),{recursive:true});await writeFile(reportPath,JSON.stringify(result,null,2)+"\n");
