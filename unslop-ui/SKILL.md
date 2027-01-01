---
name: unslop-ui
description: Design, redesign and audit websites and UI so they look intentional, premium and alive instead of AI-generic. Use whenever you build or rebuild any user-facing interface (landing page, marketing or business site, portfolio, dashboard, app screen, form, component, HTML artifact), and whenever someone shares a URL and asks to redesign, reimagine, modernise, "make it beautiful/premium/amazing", "make it like these references", match a Pinterest, Dribbble or Awwwards design, add animation or scroll effects, build an immersive or 3D scrolling site, or says a site looks generic, vibecoded, templated, AI-looking or lifeless. Also use it to de-slop, unslop, polish, critique or audit UI, or when someone mentions purple gradients, Inter, shadcn defaults, emoji icons or three feature cards. Covers reference research and motion study, layout patterns, project covers, GSAP and WebGL scroll motion, capture, motion and frame-rate tests, a tell detector and an audit format.
---

# Unslop UI

This skill does two jobs:

1. **Remove slop.** Slop is what you get when nobody decided: indigo gradient, Inter, centred hero, three icon cards, buzzword copy, invented proof. Models produce it because they sample the most typical answer.
2. **Design something that fits the business and feels alive.** Removing slop alone gives a clean, correct, lifeless page — and users reject that too. The goal is a page someone would screenshot: the right genre, a strong layout, real content, and purposeful motion.

Work to the standard of the best studio in the field. In practice that means the page holds up when placed beside its reference: artwork as strong, type as considered, transitions as smooth. "Clean", "correct" and "has animation" are where the work starts.

The test for every element is still **"Why is this here?"** — but the answer can be *"because this business's genre does it well"*. A booking bar docked in a travel hero, a giant gradient word behind a temple, an all-caps poster strip on a heritage page: chosen for the genre, those are decisions. The same things pasted on every site are slop. **Slop is a missing decision, not a style.**

## Start by asking

Before building anything, ask first whether they are on a free plan, a paid plan or a coding agent, and say what that changes. In the same message ask one numbered batch of questions with suggested answers: the website address, what they do and who for, what a visitor should do, likes, dislikes and references, the format wanted (single HTML file, project files, React, Next.js, WordPress), and what tools and plan they are on. Skip what is already answered, ask follow-ups until the business is clear, then name the kind of site (portfolio, travel, clinic, appointments, shop, food, software, local service, other), confirm it and ask what that kind needs. If the user says to decide, decide and say what you chose.

For a scroll-driven hero, start from `assets/motion-kit.html`: one set of cards that moves through an arc, two stacks, a drum and a tunnel, with reveals and photo wipes, no libraries. It is a toolbox, not a template: the layout, signature animation and transitions must come from what is special about this product and from current references, so that no other business could use the page unchanged.

## Pick the mode

| The user wants… | Mode |
|---|---|
| A brand-new page, screen, component or artifact | **Create** |
| An existing site/page redesigned, reimagined, made beautiful, "like these references", or given animation | **Reimagine** |
| An opinion on existing UI (code, URL, screenshot) | **Audit** |
| Existing UI cleaned up while keeping its layout | **Audit → Fix** |

The user's own brand, design system and **reference images outrank everything in this skill**. If they say a font works, keep it. If they share references, follow them closely — layout, rhythm, component styles and motion — and fill them with this business's real content.

## Principles (all modes)

1. **Business first.** Identify the business type, audience and the one job of the page before touching visuals. Read `references/genres.md` for that type.
2. **Let references lead.** Search Pinterest for the *business type* with several queries, name the styles you find, and let the user choose one before you build. Then study the chosen reference closely, its motion as much as its look. `references/reference-study.md` has the method. Two quick searches and an improvised palette is how the weakest version of a real project happened. Use the browser tools; if none are available, use the genre notes and ask the user for references.
3. **Decide, don't default.** Every colour, font, radius, layout choice and animation needs a reason tied to this business or its genre.
4. **Real content only.** Never invent prices, stats, testimonials, logos, ratings, dates or features. Reuse the business's facts and photos; mark gaps in chat, not on the page.
5. **Alive, not decorated.** Marketing and landing pages should move: an intro, hero entrance, parallax, scroll-driven reveals, interactive carousels. Motion must be varied, purposeful, progressive (content visible without JS) and respect reduced motion. See `references/motion.md`.
6. **Artwork is half the design.** Cards need designed covers made from real photos, not shrunken screenshots (`references/covers.md`).
7. **Keep the user's language.** Write the page in the language the user works in; no decorative words in other scripts unless asked.
8. **Verify by looking.** Render desktop and phone, test the animated version for errors, run the detector and judge its flags against the genre. Never hand over something you haven't seen.

---

## Reimagine mode (existing site → a better design)

Use this when a URL or existing page should become something new. Don't keep the old layout out of habit; keep the old *facts*.

### 1. Capture the current site
- Full-page screenshots at desktop and phone width, with pop-ups dismissed:
  ```bash
  node <skill-dir>/scripts/capture.mjs <url> before-desktop.png 1440 full desktop --clean
  node <skill-dir>/scripts/capture.mjs <url> before-phone.png 390 844 mobile --clean
  ```
  The script also writes `<out>.json` with page height, fonts in use, top colours, headings, image/link/form counts and fixed elements. `--clean` removes pop-ups, ads and floating buttons; pass extra CSS for anything left. If the page comes out blank, retry with `GL=soft` and note that visitors without WebGL see nothing.
- Save the HTML (`curl`) and extract the visible text so you have **every fact**: prices, durations, inclusions, distances, hours, contact, address, registrations, ratings, FAQ answers.
- List every image URL on the page (img tags *and* CSS/data attributes). Often the best photos aren't on the homepage at all.
- For single-page apps the HTML is empty: read the text from the rendered page and the data from the script bundle.
- **Check claims against reality.** Open the links, client sites and profiles the page cites. Dead projects, wrong descriptions, social links to a homepage and stock-photo testimonials are common. Use what you can confirm, leave out the rest, and list it for the user.
- If you notice something risky in passing (an open data endpoint, exposed keys), don't open it; tell the user.
- Run the detector on the saved HTML.

### 2. Audit briefly
Use the Audit-mode report format. Separate **what to keep** (brand, real facts, genuinely good content like an honest "not included" list) from slop, contradictions between sections, interruptions (pop-ups, floating buttons covering content), and fake or unverifiable proof.

### 3. Identify the business type and research it
- Classify the business (see `references/genres.md`) and its audience.
- Follow `references/reference-study.md`: four to six searches, open the strong pins, group them into three to five named styles, recommend one with reasons, and let the user pick. Open the searches in their browser if you can.
- If the user shared references, or named a style, that is the choice; go straight to studying it.
- Study the chosen reference at full size, and its motion frame by frame if it moves. Write a beat sheet before coding.

### 4. Harvest and judge the assets
- `node <skill-dir>/scripts/harvest_images.mjs <out-dir> <url> [url…]` downloads the large photos from the business's (or its clients') sites and builds a contact sheet for each.
- If the page shows work, products or places as cards, design covers: `references/covers.md`.
- Reject: text baked into images, watermarks (crop if possible), AI-generated images, photos of the wrong place, low resolution for hero use.
- Pick a hero image that supports a signature effect. For "giant word behind the subject", use `scripts/cutout.py` (works best when subject and sky contrast strongly, e.g. a lit building at night) and preview it before committing.
- If every available photo is weak, say so: a better hero photo is often the single biggest improvement.

### 5. Re-plan the layout
Map the business's content onto proven section patterns from `references/reimagine.md` (cinematic hero + compact booking bar, statement inside the hero scroll, expanding photo cards, scroll-reading intro with facts, horizontal journey, filter tabs + product cards, coverflow, bento, dark stacking-card band, photo band with panel, team section, closing CTA band with form). Decide per section whether it is **full-bleed or contained** — that is a choice, not a default; don't box the hero or footer unless it helps. Merge thin sections instead of adding more.

When the hero is a photo, leave it most of the screen: a slim transparent header, a compact solid booking bar of at most 3 fields, proof as plain text. No frosted pill navs or frosted input strips (clients called them elongated and cheap). Details in `references/reimagine.md` → *Hero and header rules*.

### 6. Type, colour, imagery
- Type from the genre and brand (pairings in `references/genres.md`); a display face with character, a readable text face, optionally an accent italic. If the user chose a reference, match its type first.
- Colour from the brand and subject; one action colour; real photography carries most of the colour.

### 7. Build with motion
Follow `references/motion.md`: pre-paint `html.anim` gate, `?still` static mode, GSAP + ScrollTrigger + Lenis pinned from CDNs, hero intro timeline, a pinned camera push-in hero, masked word reveals, photo wipe reveals, a horizontal journey with colour shift, edge-expanding dark bands, sticky header with reading progress, velocity marquee, counters, stacking cards, magnetic CTAs and a media cursor, safety net. Pick what the content needs; one big scroll moment per screenful is plenty. Plan how each section becomes the next, not only how each one enters.

When the reference or brief calls for one continuous immersive scene, build a scroll film: `references/film.md`. Everything must still render fully without JS. On phones, drop pinning in ordinary sections; a film keeps its story with its own simpler formations.

### 8. Verify
1. Static renders: `capture.mjs "<file>?still"` at desktop (full) and phone (full). Look at every section; check text collisions, spacing, overflow, and the phone first screen.
2. Motion test: `node <skill-dir>/scripts/motion_check.mjs <file-url> <out-prefix>` — reports script errors, whether libraries loaded, elements left hidden after scrolling, and saves frames from the intro and each section.
3. Frame rate and mid-motion frames, on the real GPU: `node <skill-dir>/scripts/perf_check.mjs <url> <out-prefix> 1440 900 "1|2.5|4"`. Settled screenshots hide stutter, blur and awkward overlaps.
4. Pinned and horizontal sections: `node <skill-dir>/scripts/scroll_frames.mjs <file-url> <out-prefix> 1440 900 "0|pin('.hero',0.6)|pin('.day',0.5)"` captures exact mid-scroll frames. Look at them: alignment of layered images, colour changes, text wrapping, nothing stuck hidden.
5. Detector: `python3 <skill-dir>/scripts/detect_tells.py index.html --genre <genre>`. Flags that match deliberate genre choices are fine; explain them.
6. Put your frames next to the reference's at matching moments. Fix the largest gap in quality first, then look again.
7. Fix and re-render. Common bugs are listed at the end of `references/reimagine.md`.

### 9. Present and iterate
- Show desktop, phone and motion frames; open the page in the user's browser (the in-app pane may have no network, and can run WebGL at a few frames a second on a fast machine).
- Keep earlier versions (`v1-….html`, `v2-….html`) so the user can compare. A scroll-story contact sheet (frames from scroll_frames.mjs) shows motion in a single image.
- Mid-task feedback ("the header feels too big") applies immediately: fix it, re-verify, show the result.
- Iterate on feedback until the user approves. Pages using a real company's name and branding stay as local files unless the user asks to publish.

---

## Create mode (new UI)

1. **Brief:** who uses it, the one job, what the product really is (in nouns), what assets exist, what to leave out. Ask up to three questions only if they matter; otherwise state assumptions.
2. **Genre:** classify the business, read `references/genres.md`, and if it's a marketing/landing page, do the reference research and let the user choose a style (`references/reference-study.md`).
3. **Diverge:** sketch three genuinely different directions (name, thesis, palette with roles, type pairing with reason, ASCII layout, signature element). Drop ones that are just the next default (purple SaaS, cream + serif + terracotta, near-black + acid green) unless the genre and brand call for them. Pick one and say why.
4. **Write decisions down:** tokens with intent (DESIGN.md if the project uses files; template in `references/design-md-template.md`).
5. **Build:** patterns from `references/reimagine.md`, values from `references/craft.md`, copy rules from `references/copy.md`, motion from `references/motion.md` (rich for marketing pages, restrained for app/dashboard UI).
6. **Design the parts AI skips:** loading/empty/error/partial states, accessibility (focus, contrast ≥ 4.5:1, targets ≥ 24px), forms that go somewhere real.
7. **Verify** as in Reimagine step 8, then hand over naming the direction and the decisions that make it this product's.

---

## Audit mode

1. **Establish intent and genre** from DESIGN.md, brand guide, or the business type. A pattern that fits the documented brand or genre is a decision.
2. **Collect evidence:** detector on code/HTML; render URLs (capture script); for screenshots, use `references/tells.md` by eye.
3. **Judgment pass across four layers:** default slop, pseudo-slop (escaped one default into another), content slop (slogans, restated headings, fake proof), interaction slop (missing states, dead buttons, forms to nowhere, pop-ups). Also check *liveliness*: a marketing page with no motion, no rhythm and no signature moment fails users too.
4. **Judge clusters, not single tells.** One tell is a weak signal; a cluster or a harmful single tell (contrast failure, fake proof, hidden content) is a finding.
5. **Quick tests:** subtraction, product-specificity, brand (hide the logo), semantic, say-it-aloud, squint/blur, worst-content.
6. **Report:**

```markdown
## Unslop audit: <surface>
**Verdict:** <one line>
**Intent & genre assumed:** <brand/DESIGN.md found, or what you inferred>
### Findings (most impactful first)
1. **<short name>** — <layer>
   - Evidence: <element, location, what it looks like>
   - Why it's slop here: <which test it fails, for this business>
   - Fix: <smallest project-specific change>
### Keep
- <deliberate, working things>
### Detector summary
<score, top rule ids, dismissed flags and why>
```

## Fix mode

Work from the audit, highest impact first (first screen, copy, structure, then motion and polish). **The replacement test applies to your own fixes:** violet → emerald with no reason, Inter → a trendy serif "because premium", glass → brutalist "because it's trending" are failed fixes. For component-library UIs re-theme in this order: brand/semantic colours → spacing/density → radius → borders/elevation → typography → which components deserve containers. Keep library behaviour (focus, ARIA, keyboard). Re-run the detector and quick tests afterwards.

---

## Reference files

- `references/reference-study.md` — how to search, present styles for the user to choose, study a reference's type, layout and motion, and write a beat sheet. Read before designing any marketing page, portfolio or redesign.
- `references/covers.md` — posters for cards made from real client photos, and how cards open into the real thing.
- `references/film.md` — one continuous WebGL scene driven by scroll: architecture, formations, type with motion blur, hand-off, fallbacks, performance.
- `references/genres.md` — business type → Pinterest queries, layout conventions, type/colour cues, motion level, signature ideas, pitfalls. Read first for any marketing or business site.
- `references/reimagine.md` — section pattern library with build notes, full-bleed vs contained guidance, and the bug checklist from real redesigns.
- `references/motion.md` — motion principles and copy-paste recipes (GSAP, ScrollTrigger, Lenis, vanilla coverflow, CSS marquee), progressive enhancement, reduced motion, testing.
- `references/tells.md` — slop catalogue with when each tell is legitimate.
- `references/craft.md` — concrete values for type, colour, spacing, radius, states, accessibility.
- `references/copy.md` — copy slop patterns with rewrites.
- `references/design-md-template.md` — brief + DESIGN.md template.
- `references/evidence.md` — research behind the skill.

## Scripts

- `scripts/detect_tells.py` — static tell detector (stdlib Python). `--genre travel|hospitality|editorial|heritage|luxury` marks genre-appropriate tells as advisory; `--allow rule1,rule2` does the same for specific rules; `--json`, `--fail-over N`.
- `scripts/capture.mjs` — Node 22+ (built-in WebSocket) + Google Chrome: screenshot any URL or file at any width, full page, phone emulation, `--clean` to remove pop-ups and ads; writes page metrics JSON.
- `scripts/motion_check.mjs` — loads a page with motion on, records JS errors, saves intro and per-section frames, and lists any content that never becomes visible.
- `scripts/perf_check.mjs` — frame rate and worst frame on the real GPU at rest and through a full scroll, plus frames caught mid-motion.
- `scripts/harvest_images.mjs` — large images from one or more sites, with contact sheets.
- `scripts/chrome.mjs` — shared launcher for the above. For 3D pages set `GL=soft` (correct frames, slow); `perf_check` uses the real GPU itself.
- `scripts/scroll_frames.mjs` — frames at exact scroll positions (JS expressions, with a `pin(selector, fraction)` helper) for pinned and horizontal sections.
- `scripts/cutout.py` — (Python + Pillow) builds a subject cutout for the "giant word behind the subject" hero effect and a preview.
