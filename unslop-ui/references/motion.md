# Motion

A static marketing page feels lifeless; motion done badly feels like a template. The difference is purpose, variety and robustness.

## Contents
1. Principles
2. Bootstrap (progressive enhancement)
3. Recipes
4. Testing

---

## 1. Principles
- **One movement, not a list of effects:** the pages people remember carry an object, a colour or a direction from one section into the next. For a full continuous scene see `film.md`.
- **Purpose:** each effect explains, guides or delights: an entrance establishes the place, parallax adds depth, scrubbed text paces reading, counters land a real number, a carousel invites exploration, stacking cards show sequence.
- **Variety:** different effects for different sections. Identical fade-up on every block is the slop version.
- **Progressive:** the page is complete without JS. Hidden-before-reveal states apply only when an `html.anim` class is set *and* the libraries loaded; a safety net reveals anything still hidden.
- **Respect reduced motion:** no `anim` class under `prefers-reduced-motion: reduce`; CSS loops (marquee, sliders) stop.
- **Performance:** animate `transform`, `opacity`, `scale/translate`; avoid animating layout, filters on large areas, or blur over big regions.
- **Restraint by genre:** marketing pages rich; product/app UI restrained (state changes and feedback only).
- **Timing:** intros 0.6–1.2s with `power3/power4.out`; hover 0.3–0.5s; scrubbed effects tied to scroll, no duration.

## 2. Bootstrap
In `<head>`, decide before first paint:
```html
<script>
(function(){var still=/[?&]still/.test(location.search)||matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!still) document.documentElement.classList.add("anim");})();
</script>
```
CSS initial states only under `.anim`:
```css
.anim [data-r]{opacity:0;transform:translateY(46px)}
html:not(.anim) #pre{display:none}
```
Libraries at the end of `<body>` (pinned versions):
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"></script>
```
Gate in your script:
```js
const MOTION=document.documentElement.classList.contains("anim")&&!!window.gsap&&!!window.ScrollTrigger;
if(!MOTION) document.documentElement.classList.remove("anim");   // libraries failed → show everything
else{
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){const lenis=new Lenis({duration:1.15,smoothWheel:true});
    lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
  /* recipes… */
  addEventListener("load",()=>ScrollTrigger.refresh());
  setTimeout(()=>document.querySelectorAll("[data-r]").forEach(el=>{   // safety net
    if(getComputedStyle(el).opacity==="0"&&el.getBoundingClientRect().top<innerHeight*1.2)gsap.to(el,{opacity:1,y:0});}),6000);
}
```
`?still` gives a static render for screenshots.

## 3. Recipes

**Preloader (short, brand-appropriate)**
```js
gsap.timeline()
 .to("#pre span",{opacity:1,y:0,duration:.6,ease:"power3.out"})
 .to("#pre span",{opacity:0,y:-12,duration:.4},"+=.35")
 .to("#pre",{yPercent:-100,duration:.8,ease:"power4.inOut"},"-=.1")
 .add(()=>pre.remove())
 /* then the hero intro */
```
Keep it under ~1.5s and skip it under reduced motion.

**Preloader progress line:** a thin gold line under the greeting filled via a CSS variable (`transform:scaleX(var(--p))`, tween `{"--p":0}→{"--p":1}`); exit with `clipPath:"inset(0% 0% 0% 0%)"→"inset(0% 0% 100% 0%)"` (give both ends in the same format, or GSAP can't interpolate).

**Hero intro:** slow zoom-in settle on the photo, letters of the big word rising with stagger, then nav, headline, stat cards and booking bar.
```js
.fromTo("#media",{scale:1.14},{scale:1,duration:2.2,ease:"power3.out"},"-=.7")
.to(".word span",{y:0,opacity:1,duration:1.1,stagger:.06,ease:"power4.out"},"<.15")
.from(".nav",{y:-30,opacity:0,duration:.8},"<.3")
.from(".hero h1, .hero .sub",{y:40,opacity:0,duration:.9,stagger:.1},"<.1")
.from(".bar",{y:60,opacity:0,duration:.9},"<.1");
```

**Hero parallax with depth**
```js
gsap.to("#media",{yPercent:14,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
gsap.to(".word",{yPercent:-40,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
```

**Pinned camera push-in hero (desktop ≥900px only):** pin the hero and scrub one timeline: UI fades out early, the photo+cutout zoom together, the big word drifts up and dims, a scrim darkens, then a centred statement rises in. Animate *wrappers* (`.zoom` around `#media`, `.hui` around nav + bottom) so scroll tweens never fight the intro tweens on the same element/property.
```js
const mm=gsap.matchMedia();
mm.add("(min-width: 900px)",()=>{
  gsap.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"+=130%",pin:true,scrub:1}})
   .to(".hui",{autoAlpha:0,y:-70,duration:.28,ease:"power2.in"},0)        // autoAlpha so hidden UI can't be clicked
   .to(".zoom",{scale:1.28,duration:1,ease:"none"},0)                       // transform-origin on the subject
   .to(".word",{yPercent:-34,scale:.88,opacity:.35,duration:1,ease:"none"},0)
   .to(".scrim",{opacity:1,duration:.45},.4)
   .to(".hero-st .wi",{yPercent:0,stagger:.05,duration:.32},.55)
   .to(".hero-st p",{opacity:1,y:0,duration:.25},.78).to({},{duration:.2}); // hold
});
mm.add("(max-width: 899px)",()=>{/* plain depth parallax instead of pinning */});
```
The statement layer is `display:none` unless `.anim` and ≥900px, so static and phone renders never show an empty overlay.

**Masked word reveal for headlines:** wrap every word (walking text nodes so `<em>` survives) in `<span class="wm"><span class="wi">`; `.wm{display:inline-block;overflow:hidden;vertical-align:top;padding:.1em .05em .16em;margin:-.1em -.05em -.16em}` (the padding keeps italic descenders from clipping). Split only when motion is on, then `gsap.set(".wi",{yPercent:115})` and reveal with `yPercent:0, stagger:.05, ease:"power4.out"` at `top 88%`. Set the start with GSAP, not CSS `translateY(%)`: GSAP reads CSS percentages back as pixels.

**Photo wipe reveal:** on `[data-img]` frames read the radius, `gsap.set(f,{clipPath:`inset(100% 0% 0% 0% round ${r})`})`, then tween to `inset(0% 0% 0% 0% round ${r})` (1.4s, `power4.inOut`) while the image scales 1.35 → 1. Use on a few hero-adjacent photos and portraits, not every image.

**Horizontal journey with colour shift (desktop):** pin the section and translate a flex track by `-(track.scrollWidth - innerWidth)`; recolour the section as each panel reaches the middle; drive per-panel parallax with `containerAnimation`.
```js
mm.add("(min-width: 900px)",()=>{
  day.classList.add("hz");                                   // CSS switches from swipe row to pinned track
  const dist=()=>Math.max(0,track.scrollWidth-innerWidth);let cur=-1;
  const paint=i=>{if(i===cur)return;cur=i;gsap.to(day,{backgroundColor:items[i].dataset.bg,color:items[i].dataset.fg,duration:.9,overwrite:"auto"});};
  const tween=gsap.to(track,{x:()=>-dist(),ease:"none",scrollTrigger:{trigger:day,start:"top top",end:()=>"+="+dist(),
    pin:true,scrub:1,invalidateOnRefresh:true,
    onUpdate:s=>{const mid=dist()*s.progress+innerWidth*.55;let i=0;items.forEach((el,k)=>{if(el.offsetLeft<=mid)i=k;});
      if(s.progress>.94)i=items.length-1;paint(i);progressBar.style.transform=`scaleX(${s.progress})`;}}});
  panels.forEach(p=>gsap.fromTo(p.querySelector("img"),{scale:1.3,xPercent:-8},{scale:1.15,xPercent:4,ease:"none",
    scrollTrigger:{trigger:p,containerAnimation:tween,start:"left right",end:"right left",scrub:true}}));
  return ()=>{day.classList.remove("hz");gsap.set(day,{clearProps:"backgroundColor,color"});};
});
```
Compute the active panel from `s.progress`, not from the track's current `x` (with `scrub:1` the transform lags behind). Keep image drift (`xPercent`) smaller than the spare margin the scale gives (scale 1.15 → 7.5% per side). Phones and static renders get a native `overflow-x:auto` + `scroll-snap` row. A good fit for a day-in-the-life, a route, or a process told in time.

**Edge-expanding band:** dark or photo sections start inset with rounded top corners and open to full bleed as they arrive.
```js
gsap.fromTo(".how",{clipPath:"inset(0% 3% 0% 3% round 48px 48px 0px 0px)"},
  {clipPath:"inset(0% 0% 0% 0% round 0px 0px 0px 0px)",ease:"none",scrollTrigger:{trigger:".how",start:"top bottom",end:"top 15%",scrub:true}});
```
Same number of values at both ends. `clip-path` doesn't break `position:sticky` inside.

**Sticky header + reading progress:** a solid full-width bar (no blur) hidden above the viewport, shown once the hero has passed (`intro.getBoundingClientRect().top < 120`, works with or without pinning), with a 2px saffron `scaleX(scrollY/(scrollHeight-innerHeight))` line on its bottom edge. Same scroll handler can show the phone contact bar.

**Batch reveals**
```js
ScrollTrigger.batch("[data-r]",{start:"top 88%",once:true,
  onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1,stagger:.1,ease:"power3.out",overwrite:true})});
```

**Scroll-reading paragraph:** split into word spans, start grey under `.anim`, scrub to ink.
```js
el.innerHTML=el.textContent.split(/(\s+)/).map(w=>/\s+/.test(w)?w:`<span class="w">${esc(w)}</span>`).join("");
gsap.to("#readText .w",{color:"#1c1612",stagger:.08,ease:"none",scrollTrigger:{trigger:"#readText",start:"top 82%",end:"bottom 42%",scrub:true}});
```

**Image parallax inside frames:** give images ~110–120% height and offset; move `yPercent` −5 → 5 scrubbed.

**Count-up (real numbers only)**
```js
const o={v:from};ScrollTrigger.create({trigger:el,start:"top 92%",once:true,
  onEnter:()=>gsap.to(o,{v:to,duration:1.8,ease:"power3.out",onUpdate:()=>el.textContent=o.v.toFixed(dec)})});
```

**Draw a bar / line:** `gsap.from(".track span",{scaleX:0,transformOrigin:"left",duration:1.4,stagger:.3,scrollTrigger:{trigger:".scale",start:"top 85%"}})`.

**Stacking cards:** CSS `position:sticky` with increasing `top` per card; scrub each earlier card to `scale:.93, opacity:.5` as the next arrives.

**Coverflow (vanilla, works without GSAP):** absolute slides; for offset `o` from the active index set `translateX(o*76%) translateY(|o|*6%) scale(1/.84/.7)`, `z-index:10-|o|`, hide `|o|>2`; arrows, dots, pointer swipe (>40px), arrow keys, autoplay every ~4.8s only when motion is on, paused on hover.

**Velocity marquee:** with motion on, replace the CSS loop with GSAP loops (`xPercent 0→-50`, `repeat:-1`) and on scroll set `timeScale` to `1+min(|velocity|/350,5)` and `skewX` to `clamp(-9,9,v/-260)` via `gsap.quickTo`; ease both back after ~140ms idle. Keep `timeScale` positive: a reversed infinite tween stops at time 0.

**Magnetic CTAs and a media cursor (fine pointers only):** `quickTo` the button's x/y toward the pointer (×0.28 / ×0.4) and back on leave, and remove `transform` from the button's CSS transition. A 96px saffron circle follows the pointer and scales in with a one-word label ("Explore", "View itinerary") over `[data-cursor]` media. Never hide the system cursor.

**Film grain:** a fixed `body::after` with an SVG `feTurbulence` data-URI at ~6% opacity, static (animated grain costs frames).

**Marquee (CSS):** duplicate the item list once, `animation: mq 38s linear infinite` to `translateX(-50%)`; second row reversed; pause on hover; disabled under reduced motion.

**Hover-expanding cards (CSS):** flex row; `.fc:hover{flex:1.9}` with `transition: flex .7s cubic-bezier(.2,.7,.2,1)`; caption `max-height` 0 → 60px.

**Filtered grid re-entry:** when filters change, fade matching cards in with a small stagger and call `ScrollTrigger.refresh()`.

**Mobile contact pill:** show a floating Call/WhatsApp pill only after the hero booking bar leaves the viewport (IntersectionObserver).

## 4. Testing
- `node scripts/motion_check.mjs <file-or-url> <out-prefix>`: reports JS errors, whether GSAP/ScrollTrigger/Lenis loaded, elements still hidden after scrolling, and final counter values; saves frames from the preloader, intro, settled hero and each section.
- `node scripts/scroll_frames.mjs <file-or-url> <out-prefix> <width> <height> "<expr>|<expr>…"`: frames at exact scroll positions, for pinned and horizontal sections that section-by-section visits skip. Positions can use the pin's own range, e.g. `pin('.day',0.45)` = 45% through the pin on `.day`.
- Static checks with `?still`.
- Try reduced motion (System Settings → Accessibility → Display → Reduce motion): everything visible, no loops.
- Phone: tap targets, swipe the carousel, floating bar not covering the first-screen CTA.
