// Downloads official app icons from the public App Store / Google Play listings
// into public/app-icons/<project-id>.jpg. Best effort: it never fails the build.
// If an icon can't be fetched, the site shows a branded placeholder instead.
import { readFile, writeFile, mkdir, access } from "node:fs/promises";

const stores = JSON.parse(await readFile(new URL("../src/data/stores.json", import.meta.url), "utf8"));
const outDir = new URL("../public/app-icons/", import.meta.url);
await mkdir(outDir, { recursive: true });

const UA = "Mozilla/5.0 (compatible; portfolio-icon-fetcher)";
const exists = (u) => access(u).then(() => true, () => false);

async function fromAppStore(url) {
  const id = url.match(/id(\d+)/)?.[1];
  const country = url.match(/apps\.apple\.com\/([a-z]{2})\//)?.[1] ?? "us";
  if (!id) return null;
  const res = await fetch(`https://itunes.apple.com/lookup?id=${id}&country=${country}`, { headers: { "user-agent": UA } });
  const art = (await res.json()).results?.[0]?.artworkUrl512;
  return art ? Buffer.from(await (await fetch(art)).arrayBuffer()) : null;
}

async function fromPlay(url) {
  const pkg = new URL(url).searchParams.get("id");
  const res = await fetch(`https://play.google.com/store/apps/details?id=${pkg}&hl=en`, { headers: { "user-agent": UA } });
  const html = await res.text();
  const img = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? html.match(/https:\/\/play-lh\.googleusercontent\.com\/[^"'=\s]+/)?.[0];
  if (!img) return null;
  const sized = img.replace(/=[^=]*$/, "") + "=s512-rj";
  return Buffer.from(await (await fetch(sized)).arrayBuffer());
}

for (const [id, links] of Object.entries(stores)) {
  const file = new URL(`${id}.jpg`, outDir);
  if (await exists(file)) continue;
  let buf = null;
  for (const [get, link] of [[fromAppStore, links.ios], [fromPlay, links.android]]) {
    if (!link || buf) continue;
    try { buf = await get(link); } catch (e) { console.warn(`  ${id}: ${e.message}`); }
  }
  if (buf && buf.length > 1000) {
    await writeFile(file, buf);
    console.log(`icon ok   ${id}`);
  } else {
    console.log(`icon skip ${id} (placeholder will be used)`);
  }
}
