// perf_check.mjs — frame rate on the real GPU, and frames caught in mid-motion.
// Settled screenshots never show motion blur, overlap or a stutter. This does.
//
// Usage: node perf_check.mjs <url> <out-prefix> [width=1440] [height=900] [at="1|2.5|4"]
//   at: scroll positions in screens. At each one the page is scrolled on by 0.4 screens and caught twice while moving.
// Output: JSON with fps and worst frame at rest and while scrolling the whole page (pixel ratio 2), script errors,
//         and <out-prefix>-intro1..4.jpg, <out-prefix>-move<position>a/b.jpg
// Read it as: 60fps and no frame over ~33 ms is good. One long frame on the first scroll usually means
// textures are uploaded on first use. Run it two or three times: a lone spike that doesn't repeat is the machine. Results come from this machine; a cheap phone will be slower.
// Needs: Node 22+ and Google Chrome.
import { writeFileSync } from "node:fs";
import { launch, sleep } from "./chrome.mjs";
const [url, out, w = "1440", h = "900", at = ""] = process.argv.slice(2);
if (!url || !out) { console.error('usage: node perf_check.mjs <url> <out-prefix> [width] [height] ["1|2.5|4"]'); process.exit(1); }
const W = +w, H = +h, { send, ev, size, errors, close } = await launch({ gl: "gpu" });
const shot = async n => writeFileSync(`${out}-${n}.jpg`, Buffer.from((await send("Page.captureScreenshot", { format: "jpeg", quality: 80 })).result.data, "base64"));
await size(W, H); await send("Page.navigate", { url });
await sleep(900); for (let i = 1; i <= 4; i++) { await shot("intro" + i); await sleep(350); }
await sleep(3000);
const renderer = await ev(`(()=>{const g=document.createElement('canvas').getContext('webgl2');if(!g)return 'no WebGL';const x=g.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'unknown'})()`);
await ev(`window.__fps=ms=>new Promise(r=>{let n=0,w=0;const t0=performance.now();let l=t0;const f=()=>{const x=performance.now();w=Math.max(w,x-l);l=x;n++;x-t0<ms?requestAnimationFrame(f):r({fps:Math.round(n/ms*1000),worstFrameMs:Math.round(w)})};requestAnimationFrame(f)});true`);
const frames = [];
for (const p of at.split("|").map(parseFloat).filter(n => !Number.isNaN(n))) {
  await ev(`scrollTo(0,innerHeight*${p})`); await sleep(1500);
  await ev(`scrollTo(0,innerHeight*${p + .4})`); await sleep(80); await shot(`move${p}a`); await sleep(80); await shot(`move${p}b`); frames.push(p);
}
await ev("scrollTo(0,0)"); await size(W, H, W < 760 ? 3 : 2); await sleep(1800);
const rest = await ev("__fps(2000)");
const screens = await ev("(document.documentElement.scrollHeight-innerHeight)/innerHeight"), ms = Math.round(Math.min(20000, Math.max(2500, screens * 650)));
const scrolling = await ev(`(async()=>{const d=(document.documentElement.scrollHeight-innerHeight)/${ms}*16;const s=setInterval(()=>scrollBy(0,d),16);const r=await __fps(${ms});clearInterval(s);return r})()`);
console.log(JSON.stringify({ renderer, screens: +screens.toFixed(1), rest, scrolling, movingFramesAt: frames, errors }, null, 1));
await close(); process.exit(0);
