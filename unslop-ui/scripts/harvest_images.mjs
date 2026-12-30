// harvest_images.mjs — collect the large images from one or more sites, with a contact sheet for each.
// Use it to find real photos for covers and heroes. The images belong to the sites' owners:
// use them for work on those sites, and get permission before publishing.
//
// Usage: node harvest_images.mjs <out-dir> <url> [url…]
// Output: <out-dir>/<site>/NN.<ext>, <out-dir>/<site>/sheet.jpg (number and pixel size under each), <out-dir>/list.json
// Needs: Node 22+ and Google Chrome.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch, sleep } from "./chrome.mjs";
const [outDir, ...urls] = process.argv.slice(2);
if (!outDir || !urls.length) { console.error("usage: node harvest_images.mjs <out-dir> <url> [url…]"); process.exit(1); }
const MAX = 40, { send, ev, size, close } = await launch(), list = {};
for (const url of urls) {
  const name = new URL(url).hostname.replace(/^www\./, ""), dir = resolve(outDir, name); mkdirSync(dir, { recursive: true });
  await size(1440, 900, 2, false); const nav = await send("Page.navigate", { url });
  if (nav.result?.errorText) { console.error(`${name}: ${nav.result.errorText}`); list[name] = { error: nav.result.errorText }; continue; }
  await sleep(5500);
  await ev(`(async()=>{for(let y=0,h=Math.min(document.documentElement.scrollHeight,12000);y<h;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,150))}})()`);
  const found = JSON.parse(await ev(`JSON.stringify((()=>{const s=new Set();for(const i of document.images)if(i.naturalWidth>=480&&i.naturalHeight>=300)s.add(i.currentSrc||i.src);
    for(const e of document.querySelectorAll('*')){const m=getComputedStyle(e).backgroundImage.match(/url\\("?([^")]+)/);if(m&&!/^data:|\\.svg/.test(m[1]))s.add(new URL(m[1],location.href).href)}
    return [...s].filter(u=>/^https?:/.test(u))})())`) || "[]").slice(0, MAX);
  const saved = (await Promise.all(found.map(async (u, i) => { try {
    const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(25000) }), type = r.headers.get("content-type") || "";
    if (!r.ok || !type.startsWith("image/") || type.includes("svg")) return null;
    const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif" }[type.split(";")[0]] || "img", file = `${String(i).padStart(2, "0")}.${ext}`;
    writeFileSync(join(dir, file), Buffer.from(await r.arrayBuffer())); return { file, url: u };
  } catch { return null; } }))).filter(Boolean);
  list[name] = saved;
  if (saved.length) {
    const html = `<!doctype html><meta charset=utf-8><style>body{margin:12px;background:#999;font:13px/1.3 sans-serif;display:grid;grid-template-columns:repeat(6,1fr);gap:12px}img{width:100%;height:150px;object-fit:contain;display:block}</style>` +
      saved.map(s => `<div><img src="${s.file}" onload="this.nextSibling.textContent+=' '+naturalWidth+'×'+naturalHeight"><span>${s.file}</span></div>`).join("");
    const page = join(dir, "sheet.html"); writeFileSync(page, html);
    await size(1440, 200, 1, false); await send("Page.navigate", { url: pathToFileURL(page).href }); await sleep(1500);
    const h = Math.min(8000, await ev("document.documentElement.scrollHeight"));
    const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 80, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: h, scale: 1 } });
    writeFileSync(join(dir, "sheet.jpg"), Buffer.from(s.result.data, "base64"));
  }
  console.log(`${name}: ${saved.length} images`);
}
writeFileSync(resolve(outDir, "list.json"), JSON.stringify(list, null, 1));
await close(); process.exit(0);
