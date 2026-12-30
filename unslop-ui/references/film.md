# The scroll film

A scroll film is one continuous scene that the reader drives: the same objects travel down the page and keep changing form, so there are no "sections with effects", only one movement with places to rest. It is the strongest thing this skill can make and the most expensive, so use it when the reference or the brief calls for it: portfolios, studios, launches, brand stories. A clinic booking page or a dashboard is better served by `motion.md`.

## Contents
1. Plan the story
2. Scene architecture
3. Formations
4. Type in the scene
5. Background and the hand-off to the page
6. Interaction
7. Phones, fallbacks, slow devices
8. Performance
9. Testing
10. Bugs already paid for

---

## 1. Plan the story

Pick the object that carries the page, and it should be the business's real material: posters of client work, products, rooms, dishes, map pins. Then choose four or five formations that say something about *this* business. A caterer's dishes could leave a tray, set a table, then become the menu. A removals firm's boxes could stack, load and unpack.

The approved example ran ribbon → two stacks → panorama → tunnel → light → work grid. Don't reuse that sequence by default, or every film becomes the same film.

Write a beat sheet (see `reference-study.md`) with positions in screens of scroll. Typical proportions: 2.5–3 screens for the opening, about 1.5 resting screens per idea, 0.6–1 per transition, 9–11 in total. Overlap beats by 0.1–0.3 so nothing stops dead, and let the first normal section start arriving before the last beat ends. An empty screen reads as a bug.

## 2. Scene architecture

```
index.html   real headings, copy, lists and forms in order; complete without JS
css/site.css static layout first, then `.reel` rules that turn the panels into one pinned scene
js/data.js   facts and running order
js/film.js   WebGL scene: formations, type, backdrop. Takes (dt, p) and draws
js/site.js   scroll, panels, navigation, viewer, forms, fallbacks
```

- A fixed canvas sits behind the content. A tall `.film` section holds a sticky panel. `p = scrollY / viewportHeight`, smoothed slightly. Everything is a function of `p`, so scrolling backwards works for free.
- Three.js is enough. Keep libraries in the project (`assets/vendor/`) so the page doesn't depend on a CDN.
- Browsers block ES modules and image textures on `file://`, so a page split this way only works from a server. Tell the user how to open it, or bundle the script and inline the textures if they will double-click the file. Check which one happens before handing over.
- Use one `ss(a,b,p)` smoothstep helper and name the beats in one object.

## 3. Formations

Give each card a small grid (about 20×1 segments) and write its vertices on the CPU each frame. With 24 cards that costs under a millisecond and lets every formation be a plain function from a point on the card to a point in space:

```js
// u across the card −.5….5, y up the card −.5….5
ribbon(card,u,y,out)  stack(card,u,y,out)  drum(card,u,y,out)  tunnel(card,u,y,out)

const m = io(clamp(0,1,(p - start - card.i*.02)/.6));       // staggered, eased, per card
a(card,u,y,v); b(card,u,y,w); v.lerp(w,m); v.z += Math.sin(m*Math.PI)*1.2;   // arc towards the lens
```

Blending vertices rather than transforms means cards bend, uncurl and fly on their own between any two shapes.

- **Ribbon:** a `CatmullRomCurve3` sampled into a lookup table of evenly spaced points. Card `i` sits at `head − i*pitch`; scroll moves `head`. Extend past both ends along the tangent so cards never pop in. Up-vector: world up with the tangent component removed. Let the path leave the frame, pass close to the lens once, and cross the headline's depth.
- **Stacks:** fixed pose per index with about 60° of turn, a slow breathing offset, a soft shadow plane underneath.
- **Drum:** cards inside a curve. For drama use `z = far + k*sin²θ` rather than a true circle, and hide cards whose angle would swing them past the lens.
- **Tunnel:** rings around the view axis, cards curved along the ring and tilted like a funnel; scroll drives `z` with an ease-in so it accelerates out.

Material: rounded corners from a signed-distance function, `alphaToCoverage` for clean edges with depth testing on, light from screen-space normals, a slight red/blue split tied to scroll speed, haze with distance. When `!gl_FrontFacing`, flip `u` so a card reads correctly from behind.

## 4. Type in the scene

Draw headline lines to canvas textures and place them in the scene. Cards can then pass in front of and behind the words, which is what makes it feel physical.

- Keep the real `<h1>` in the HTML, visually hidden while the scene runs.
- **Motion blur:** 18 texture samples along the direction of travel with a little noise, with the blur length taken from the line's actual speed. It then appears on entry, on exit and when someone scrolls fast, and is zero at rest.
- Lines leave in opposite directions. Let the exit happen in clear view, after the cards have passed.
- Rest positions must be readable. Dim cards under body text with a screen-space mask and keep it on until the text has gone.
- Body copy, lists and forms stay in HTML above the canvas. A paragraph whose words brighten with scroll suits a long statement.

## 5. Background and the hand-off

Draw the backdrop in a full-screen quad: paper (a faint dot grid is enough texture), dark, then the closing colour as a light that grows. Add a little noise against banding. Keep the canvas fixed behind the rest of the page so the next section scrolls up over the same light, with no seam. Pull that section up with a negative margin so it arrives as the light fills. Stop rendering once the scene is out of use.

The header follows the tone: a `data-tone` on the body (light, dark, deep) switches its colours, and the active link moves with the beats.

## 6. Interaction

One or two moments where the reader changes the scene: a list that pulls matching cards to the middle, a card that opens, a field that does something. Run the list by itself until someone points, so touch users and skimmers see it. Navigation links need computed positions inside the film.

After the film, keep the standard up: a grid that arrives with depth and leans with scroll speed, a viewer that grows out of the clicked card, a pinned device that scrubs through real screens, previews that follow the pointer. See `motion.md` and `covers.md`.

## 7. Phones, fallbacks, slow devices

- Phones get the same story with their own curve, card scale, line breaks and stack positions. Crop checks at 390 px catch most problems.
- **No WebGL, reduced motion or `?still`:** a designed page, not a list of leftovers. Give the hero a strip of the covers, hide panels that only make sense in the film, keep everything else.
- **Slow devices:** watch the first frames. Average over about 130 ms per frame near the top of the page: remove the scene and show the fallback. Over about 26 ms: drop the pixel ratio to 1. When removing it, call `dispose()` *and* `forceContextLoss()`.

## 8. Performance

- Cap pixel ratio at 1.75 (2 on phones).
- Upload every texture (`renderer.initTexture`) and compile before the first scroll. Skipping this causes a 100 ms hitch the first time cards appear.
- Animate transforms, opacity and clip-path in the HTML parts. Smooth scroll with Lenis and turn it off inside scrollable panels and dialogs.
- Aim for 60fps at pixel ratio 2 with no frame over 33 ms.

## 9. Testing

1. `GL=soft node scripts/scroll_frames.mjs "<url>?gl=force" out 1440 900 "0|innerHeight*1.5|…"` for frames at each beat and each transition. Software rendering is slow, so the page needs a `?gl=force` switch that bypasses the slow-device fallback.
2. `node scripts/perf_check.mjs <url>` for real-GPU frame rate and mid-motion frames, because blur and overlap never show in settled screenshots.
3. 390×844, 1024×720 and 1920×1080, plus `?still` and `?gl=off`.
4. The user's own browser. Embedded preview panes can run WebGL at a few frames a second on the same machine, so don't judge or demo it there.

## 10. Bugs already paid for

- Long cards drawn at their true mirrored side read backwards: flip by `gl_FrontFacing`.
- Letters clipped by a word mask: pad the mask and cancel it with a negative margin, and check the tallest and lowest glyphs.
- Panels positioned against the tall parent instead of the sticky one scroll away: put them inside the sticky element.
- A hover during the intro is undone when the intro finishes: let the request win.
- `offsetTop`-style positions are wrong for sticky, pinned or still-animating elements: compute from the beats.
- Two sub-lines overlapped at some widths because their spacing scaled with the headline: space small text in its own units.
- Dimming ended before the text above it faded: end them together.
- Parallel headless Chromes sharing a port or profile return each other's screenshots: use the bundled scripts, which take a fresh port and profile each time.
