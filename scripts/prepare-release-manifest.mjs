import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const files = async root => (await readdir(root, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile())
  .map(entry => `${entry.parentPath}/${entry.name}`.replaceAll("\\", "/"));
const paths = [...await files("app"), ...await files("public"), "next.config.ts", "package.json", "package-lock.json"]
  .filter(path => path !== "public/release.json").sort();
const sources = {};
for (const path of paths) sources[path] = hash(await readFile(path));
const marker = { release: "WEB014-20261224", sourceDigest: hash(JSON.stringify(sources)) };
await writeFile("public/release.json", `${JSON.stringify(marker)}\n`);
const media = {};
for (const path of (await files("public")).sort()) {
  const bytes = await readFile(path);
  media[path] = { sha256: hash(bytes), bytes: bytes.length };
}
await writeFile("docs/web-014-release/media-manifest.json", `${JSON.stringify(media, null, 2)}\n`);
console.log(`Prepared ${marker.release}, ${Object.keys(media).length} public files, source ${marker.sourceDigest}.`);
