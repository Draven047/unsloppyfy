# Craft values

Concrete defaults to *start from* when the project hasn't decided. Every value here can be overridden by a reason. The point is to replace an unchosen default with a chosen one, not to install a new house style.

## Contents
1. Typography
2. Colour
3. Layout & spacing
4. Radius & elevation
5. Motion
6. Icons & imagery
7. States
8. Accessibility & polish
9. Marketing page constraints
10. App / dashboard constraints
11. Tailwind / shadcn specifics

---

## 1. Typography
- **Choose for the subject.** Ask what the product's world sounds like: workshop, ledger, kitchen, lab, newsroom, playground. Browse Google Fonts or Typewolf with that word in mind. Example pools (not a shortlist; these become defaults too if reused blindly):
  - Technical: IBM Plex Sans/Mono, JetBrains Mono, Source Sans 3
  - Editorial: Newsreader, Crimson Pro, Playfair Display, Fraunces
  - Characterful sans: Bricolage Grotesque, Satoshi, Clash Display, DM Sans
- **Pairing:** one family with real weight range, or two clearly different families (serif + sans, display + mono). Never two similar sans faces.
- **Scale:** a modular scale of 4–6 steps (ratio ~1.25–1.333 for apps, ~1.5+ for marketing). Display ≥ ~3× body on marketing heroes. Body 16–18px on web; UI labels never below 12px.
- **Weight:** make the contrast visible (e.g. 300 vs 700, or 200 vs 800 for display), not 400 vs 500.
- **Tracking:** slightly negative on large display type only (−0.01 to −0.03em). Default or slightly positive on small caps. Never wide tracking on body.
- **Measure and leading:** 45–75 characters per line; body line-height 1.5–1.7; display 1.0–1.15.
- **Numbers:** `font-variant-numeric: tabular-nums` in tables, prices and metrics.
- **Details:** sentence case for headings and buttons; curly quotes; the real "…" character; no orphaned single word on a headline's last line (`text-wrap: balance` for headings, `pretty` for paragraphs).
- Document family, weights, sizes, line heights, tracking, numerals and fallbacks next to the tokens.

## 2. Colour
- **Start from the product:** its materials, place, era, industry, existing brand assets, or a real photograph from its world. Name every colour and give it a role.
- **Roles (minimum):** `--surface`, `--surface-raised`, `--text`, `--text-muted`, `--border`, `--accent` (primary action), `--focus`, `--success`, `--warning`, `--danger`. Danger is not a tint of the accent. Focus must be visible on every surface in both themes.
- **Proportion:** mostly neutrals, one dominant hue with a reason, and an accent used rarely for the main action and key state. A timid, evenly spread palette reads as generic; so does accent colour on everything.
- **Neutrals:** tint greys slightly toward the brand hue instead of pure Tailwind grey/zinc. Tint borders and shadows toward the background.
- **Dark theme:** 3–4 surface steps (not one near-black); lightness increases with elevation; desaturate accents; re-check contrast.
- **Contrast:** body text ≥ 4.5:1 (WCAG AA); large text and UI parts ≥ 3:1. Hover/active/focus states get *more* contrast than rest.
- **Effects budget:** at most one each of glow, glass and gradient per page, each with a job.

## 3. Layout & spacing
- **Spacing scale (8px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Give the steps roles: label-to-value (4–8), inside a group (12–16), between groups (24–32), between sections (64–128). Inner gaps visibly smaller than outer gaps.
- **Hierarchy:** one focal element per screen; size, weight and proximity first; colour second; containers last.
- **Grid:** a 12-column grid with asymmetric spans (7/5, 8/4, 9/3) when content allows. A 60/40 split hero is a strong alternative to centred.
- **Hero:** full-bleed or edge-bleeding media over an inset rounded "screenshot in a box". Example asymmetric hero grid:
  `grid-template-columns: minmax(2rem,1fr) minmax(0,38rem) minmax(0,1fr); align-items: end; min-height: 80vh;`
  On mobile cap the hero at ~70–80vh, not `100vh`.
- **Containers:** one max width for prose (~65–75ch) and one for layout; no 1180-vs-1200 drift.
- **Count follows content:** two features in two columns; four in a 2×2; five in a list. Never invent an item to fill a grid.
- **Alignment:** left-align multi-line text; centre only short single-message moments.

## 4. Radius & elevation
- **Radius scale, 3–4 values with jobs**, e.g. `--r-inline: 4px` (tags, inputs), `--r-control: 6–8px` (buttons, fields), `--r-surface: 12px` (cards, dialogs), `--r-full` (avatars, pills that are actually pills). Nested: inner = outer − padding.
- Choosing sharp (0–2px) or soft (16px+) is fine; just choose it *for the product*, and apply it by component type, not uniformly.
- **Elevation:** only things that float (menus, popovers, dialogs, toasts) get shadows. Use two layers (a tight contact shadow plus a soft ambient one) at low opacity, tinted toward the background. Resting cards use a border or a surface step instead.

## 5. Motion
- **Every animation needs a job:** state change, feedback, spatial relationship (panel grows from its trigger; deleted row slides out; toast arrives from the edge it will leave by), continuity, progress, pacing, depth, or a brand moment.
- **By genre:** marketing and business landing pages should feel alive — intro, hero entrance, parallax, varied scroll reveals, an interactive carousel, counters for real numbers (recipes in `motion.md`). App and dashboard UI stays restrained: state transitions and feedback only.
- **Progressive:** content must be complete without JS; hide-before-reveal states only under an `html.anim` class set before paint and removed if the libraries fail.
- **Timings:** hover/press 100–150ms (premium hover effects up to ~500ms); state changes 200–300ms; intros 0.6–1.2s. Ease-out for entrances, ease-in for exits; bounce/elastic only for playful brands.
- **Performance:** animate `transform` and `opacity` (and `scale`/`translate`); avoid `transition: all`.
- **Loading:** skeletons that mirror the final layout; spinners only after a 150–300ms delay, then shown ≥ 300–500ms to avoid flicker.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, skip the motion layer entirely (no hidden states, no loops); keep meaning without movement.

## 6. Icons & imagery
- **One icon set, one stroke weight, one size per context.** Lucide is fine; choosing Phosphor, Tabler or a custom set is also fine; mixing sets is not.
- Icons only where they aid recognition or interaction: toolbars, tab bars, dense tables, status, file types. Not beside every heading.
- No coloured rounded "icon tiles" unless they show a hit area, category or state.
- Decorative icons get `aria-hidden="true"`; standalone icon buttons need an accessible name.
- **Imagery priority:** real product screenshots → real in-situ photography of the actual thing, place or people → commissioned illustration → open-licence photography (Unsplash) chosen for specificity → nothing. Avoid AI-generated people, 3D blobs and abstract gradient art in final designs.
- Texture or hand-made marks can add an "analog" quality when the direction is organic; use real assets for this.

## 7. States
Design and build each one that applies:
- **Interactive:** rest, hover, focus-visible, active/pressed, disabled, selected
- **Data:** loading (skeleton), empty (explains what goes here + the next action), sparse, dense, long content, error (what happened + what to do), partial success ("243 imported, 7 need review"), offline
- **Forms:** required markers, inline validation on blur, server-error mapping, submitting, success that says what happens next
- **Edge content:** longest realistic label, translated text (German ≈ +30%), no avatar, zero items, 500 rows

## 8. Accessibility & polish ("the last 10%")
- Visible `:focus-visible` on every interactive element; never `outline: none` without a replacement
- Targets ≥ 24×24 CSS px (WCAG 2.2 AA), 44×44 on touch; mobile inputs ≥ 16px font (prevents iOS zoom)
- Headings in order (h1 → h2 → h3); one h1 per page; landmarks (`header`, `nav`, `main`, `footer`)
- Descriptive `alt` text, or `alt=""` for decoration
- Colour never carries meaning alone (pair with a word or icon)
- Keyboard-only pass: everything reachable, visible and operable
- Per-page `<title>`, meta description and OG image; favicon (SVG, dark-mode aware)
- `lang` attribute; `rel="noopener"` on external `target=_blank` links

## 9. Marketing page guidelines
- One H1; each section has one job; vary section shapes and alternate light/dark/photo bands for rhythm (patterns in `reimagine.md`)
- Typefaces: usually two (display + text); a third accent (italic serif, poster face) is fine when the genre uses it
- Hero contains: brand, one headline or oversized word, one supporting sentence, the primary action, one strong real visual. Glass stat cards or a booking/search bar belong in the hero only when they carry real facts (actual rating, starting price) or a working search, as travel/hospitality genres do. No invented badges or stats.
- Cards only for real objects (tours, rooms, properties, products) or genre-standard bento tiles with real content
- Motion: genre-appropriate and varied (`motion.md`); progressive and reduced-motion safe
- If cutting ~30% of the copy makes it better, cut it
- Brand test: with the nav removed, the first screen still couldn't belong to a competitor

## 10. App / dashboard constraints
- Restraint wins: neutral surfaces, one accent for primary action and selection, semantic colours for status only
- Dense but grouped: tables with good row rhythm beat card mosaics; cards only for independent modules
- Navigation labels in plain nouns; group labels allowed (that's where small caps legitimately live)
- Numbers right-aligned and tabular; units visible; deltas with sign and colour *plus* an arrow or word
- Empty and first-run states lead to the first useful result

## 11. Tailwind / shadcn specifics
- Theme through CSS variables (`globals.css` / `@theme`), not by rewriting component code
- To make default indigo impossible, define `colors` directly in the theme instead of under `extend`, so `bg-indigo-600` fails the build
- Replace repeated `rounded-lg border bg-card shadow-sm` with semantic components or tokens (`--r-surface`, `--surface-raised`)
- Optional lint guard (eslint-plugin-tailwindcss or a regex check in CI):
  - `/\b(bg|text|from|to)-(indigo|violet|purple)-\d{3}\b/`
  - `/\brounded-(2xl|3xl)\b/` (on small components)
  - `/\bfrom-(purple|violet|indigo)-\d+ .*to-(blue|pink)-\d+/`
