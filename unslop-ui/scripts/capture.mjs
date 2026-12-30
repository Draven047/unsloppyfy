// capture.mjs — screenshot a URL or local file with headless Chrome.
//
// Usage: node capture.mjs <url> <out.png> <width> <height|full> [desktop|mobile] [hideCss] [--clean]
//   height "full" captures the whole page (capped at 16000px).
//   "mobile" emulates a phone (DPR 2, mobile UA, true narrow layout — unlike --window-size, which Chrome clamps to ~500px).
//   --clean removes pop-ups, backdrops, floating buttons and ads, and unlocks scrolling. Sticky headers stay.
//   hideCss is injected after load for anything --clean misses, e.g. '#popup{display:none!important}'.
//   For pages with scroll animations, append ?still to the URL if the page supports a static mode.
//   For 3D pages set GL=soft. A page that is blank without it is blank for visitors without WebGL too.
// Writes <out>.json: page height, title, fonts in use, top colours, h1/h2 text, image/link/form counts, fixed elements.
// Needs: Node 22+ and Google Chrome (override with CHROME=/path/to/chrome).
import { writeFileSync } from "node:fs";
import { launch, sleep } from "./chrome.mjs";

const CLEAN = process.argv.includes("--clean");
const [url, out, wArg, hArg, mobileArg, hideCss = ""] = process.argv.slice(2).filter(a => a !== "--clean");
if (!url || !out || !wArg || !hArg) { console.error("usage: node capture.mjs <url> <out.png> <width> <height|full> [desktop|mobile] [hideCss] [--clean]"); process.exit(1); }
const W = +wArg, MOBILE = mobileArg === "mobile";
const { send, ev: evalJs, size, close } = await launch();
const clean = () => CLEAN && evalJs(`(()=>{document.documentElement.style.overflow='visible';document.body.style.overflow='visible';document.body.style.filter='none';
  for(const e of document.querySelectorAll('body *')){
    if(/adsbygoogle|google-auto-placed/.test(e.className+'')){e.style.setProperty('display','none','important');continue}
    if(getComputedStyle(e).position!=='fixed')continue;const r=e.getBoundingClientRect();
    const header=r.top<=60&&r.height<170&&r.width>innerWidth*.7;if(!header)e.style.setProperty('display','none','important')}})()`);
if (CLEAN) { await send("Network.enable"); await send("Network.setBlockedURLs", { urls: ["*doubleclick*", "*googlesyndication*", "*adservice*"] }); }
await size(W, MOBILE ? 844 : 900, MOBILE ? 2 : 1, MOBILE);
if (MOBILE) await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
await send("Page.navigate", { url });
await sleep(9000);
if (hideCss) await evalJs(`(()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(hideCss)};document.head.appendChild(s);document.body.style.overflow='auto';document.documentElement.style.overflow='auto';})()`);
await clean();
// scroll through to trigger lazy images, then back to top
await evalJs(`(async()=>{const h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,0);})()`);
await sleep(2500);
await clean();   // some pop-ups wait for scrolling
if (hideCss) await evalJs(`(()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(hideCss)};document.head.appendChild(s);})()`);
const metrics = await evalJs(`(()=>{
  const fonts=new Map(), colors=new Map();
  for(const el of document.querySelectorAll('body *')){const cs=getComputedStyle(el); if(!el.offsetParent&&cs.position!=='fixed')continue;
    const f=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim(); fonts.set(f,(fonts.get(f)||0)+1);
    for(const c of [cs.color,cs.backgroundColor]) if(c&&c!=='rgba(0, 0, 0, 0)') colors.set(c,(colors.get(c)||0)+1);}
  const top=(m)=>[...m.entries()].sort((a,b)=>b[1]-a[1]).slice(0,14);
  return {height:document.documentElement.scrollHeight,title:document.title,fonts:top(fonts),colors:top(colors),
    h1:[...document.querySelectorAll('h1')].map(e=>e.innerText.trim()).slice(0,3),
    h2:[...document.querySelectorAll('h2')].map(e=>e.innerText.trim()).slice(0,40),
    imgs:document.images.length, links:document.links.length, forms:document.forms.length,
    fixed:[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).position==='fixed'&&e.offsetHeight>0).map(e=>(e.id||e.className||e.tagName).toString().slice(0,60)).slice(0,15)};
})()`);
const full = hArg === "full";
const H = full ? Math.min(metrics.height, 16000) : +hArg;
if (full) await size(W, H, MOBILE ? 2 : 1, MOBILE);
await sleep(800);
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full, clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
writeFileSync(out, Buffer.from(shot.result.data, "base64"));
writeFileSync(out + ".json", JSON.stringify(metrics, null, 2));
console.log(JSON.stringify({ out, height: metrics.height, captured: H }));
await close();
process.exit(0);
