// scroll_frames.mjs — capture frames at exact scroll positions, with motion ON.
// Use it for pinned heroes, horizontal tracks and other scrubbed effects that motion_check's
// section-by-section visits don't show mid-animation.
//
// Usage: node scroll_frames.mjs <url-or-file-url> <out-prefix> <width> <height> "<expr>|<expr>|…"
//   Each expr is JavaScript evaluated in the page that returns a scroll Y, e.g.
//     0 | innerHeight*0.5 | document.getElementById('yatras').offsetTop
//   Helper: pin(selector, fraction) → the Y that is <fraction> (0–1) through the pin on <selector>
//     (needs GSAP ScrollTrigger on the page), e.g. "pin('.hero',0.6)|pin('.day',0.45)".
// 3D pages: run with GL=soft.
// Widths under 760 emulate a phone. Needs Node 22+ and Chrome (override with CHROME=/path).
// Output: <out-prefix>-01.jpg, -02.jpg … and a JSON line with the positions and any JS errors.
import { writeFileSync } from "node:fs";
import { launch, sleep } from "./chrome.mjs";
const [url, out, w = "1440", h = "900", list = "0"] = process.argv.slice(2);
if (!url || !out) { console.error('usage: node scroll_frames.mjs <url> <out-prefix> <width> <height> "<expr>|<expr>"'); process.exit(1); }
const { send, ev, size, errors, close } = await launch();
await size(+w, +h);
await send("Page.navigate", { url });
await sleep(6500); // preloader + intro
await ev(`window.pin=(sel,f)=>{const el=document.querySelector(sel);const st=window.ScrollTrigger&&ScrollTrigger.getAll().find(s=>s.pin&&(s.trigger===el||s.pin===el));if(!st)throw new Error("no pin on "+sel);return st.start+(st.end-st.start)*f;};true`);
const positions = []; let n = 0;
for (const expr of list.split("|").map(s => s.trim()).filter(Boolean)) {
  n++;
  const y = await ev(`(()=>{const v=(${expr});window.scrollTo(0,v);return Math.round(v);})()`);
  positions.push({ n, expr, y });
  await sleep(1800); // let scrubbed timelines catch up
  const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  writeFileSync(`${out}-${String(n).padStart(2, "0")}.jpg`, Buffer.from(s.result.data, "base64"));
}
console.log(JSON.stringify({ positions, errors }, null, 1));
await close(); process.exit(0);
