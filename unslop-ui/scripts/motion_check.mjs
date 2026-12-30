// motion_check.mjs — load a page with motion ON, record JS errors, check motion libraries,
// sample frames during the intro and at each section while scrolling, then walk the whole page and
// report any text, image or control that never becomes visible ("neverVisible"). A heading that is drawn
// on a canvas, with the real one hidden for screen readers, will be listed, and so will images
// that only appear on hover: check them, then ignore them.
//
// Usage: node motion_check.mjs <url-or-file-url> <out-prefix> [width=1440] [height=900]
// 3D pages: run with GL=soft (and the page's ?gl=force switch if it drops slow devices to a fallback).
// Needs: Node 22+ (built-in WebSocket) and Google Chrome (override path with CHROME=/path/to/chrome).
// Output: <out-prefix>-t1_preloader.jpg, -t2_intro.jpg, -t3_hero_done.jpg, -s<N>_<id>.jpg and a JSON report on stdout.
import { writeFileSync } from "node:fs";
import { launch, sleep } from "./chrome.mjs";
const [url, outPrefix, wArg = "1440", hArg = "900"] = process.argv.slice(2);
if (!url || !outPrefix) { console.error("usage: node motion_check.mjs <url> <out-prefix> [width] [height]"); process.exit(1); }
const { send, ev, size, errors, close } = await launch();
const shot = async (name) => { const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 }); writeFileSync(`${outPrefix}-${name}.jpg`, Buffer.from(s.result.data, "base64")); };
await size(+wArg, +hArg);
await send("Page.navigate", { url });
await sleep(1300); await shot("t1_preloader");
await sleep(1100); await shot("t2_intro");
await sleep(2600); await shot("t3_hero_done");
const state = await ev(`({animClass:document.documentElement.classList.contains('anim'),gsap:!!window.gsap,scrollTrigger:!!window.ScrollTrigger,lenis:!!window.Lenis,webglCanvas:!!document.querySelector('canvas'),preloaderStillPresent:!!document.getElementById('pre'),pageHeight:document.documentElement.scrollHeight})`);
// visit every top-level section/header/footer (max 14), in document order
const n = await ev(`(()=>{window.__secs=[...document.querySelectorAll('body > header, body > footer, main > section, main > div, body > section, body > div.marquee, .shell > header, .shell > footer, .shell main > section')].filter(e=>e.offsetHeight>120).slice(0,14);return window.__secs.length})()`);
for (let i = 1; i < n; i++) {
  const name = await ev(`(()=>{const el=window.__secs[${i}];window.scrollTo(0,el.getBoundingClientRect().top+scrollY-100);return (el.id||el.className||el.tagName).toString().split(' ')[0].replace(/[^a-z0-9-]/gi,'').slice(0,20)})()`);
  await sleep(1400); await shot(`s${String(i).padStart(2, "0")}_${name}`);
}
// Walk the page and note every piece of content that is visible at some point. Whatever never appears is reported.
await ev(`(()=>{window.__c=[...document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,figcaption,label,button,input,textarea,img,a')].filter(e=>!e.closest('[aria-hidden=true],[hidden],dialog:not([open]),noscript,template')&&!/(^|\\s)(sr|sr-only|visually-hidden|skip\\S*|er|error)(\\s|$)/.test(e.className+'')&&getComputedStyle(e).display!=='none'&&e.offsetWidth>8&&e.offsetHeight>8);window.__seen=new Set();
  window.__look=()=>{for(const e of __c){if(__seen.has(e))continue;const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;let o=1,n=e;if(getComputedStyle(e).visibility==='hidden')continue;while(n&&n!==document.body){o*=+getComputedStyle(n).opacity;n=n.parentElement}if(o>.3)__seen.add(e)}}})()`);
const H = +hArg, steps = Math.min(120, Math.ceil(await ev("document.documentElement.scrollHeight") / (H * .45)));
for (let i = 0; i <= steps; i++) { await ev(`scrollTo(0,${Math.round(i * H * .45)})`); await sleep(steps > 60 ? 420 : 600); await ev("__look()"); }
const hidden = await ev(`__c.filter(e=>!__seen.has(e)).map(e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+' '+(e.textContent||e.alt||e.placeholder||'').trim().replace(/\\s+/g,' ').slice(0,50)+(e.tagName==='IMG'?(e.currentSrc||e.src).split('/').pop():'')).slice(0,30)`);
const counts = await ev(`[...document.querySelectorAll('[data-count]')].map(e=>e.textContent)`);
console.log(JSON.stringify({ state, neverVisible: hidden, counts, errors }, null, 1));
await close(); process.exit(0);
