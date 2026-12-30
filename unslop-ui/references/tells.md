# Slop tells catalogue

Each tell lists what it looks like, **when it's legitimate**, and the fix. One tell alone is a weak signal. Look for clusters of unchosen defaults (roughly 3+ on one surface), or single tells that actively harm (contrast, false status, fake proof, hidden content).

## Contents
1. Colour & surface
2. Typography
3. Layout & composition
4. Components, icons & imagery
5. Motion
6. Copy & content (details in copy.md)
7. Behaviour, states & function
8. Second-order slop ("pseudo-slop")
9. Weak signals: not slop by themselves
10. Example clusters

---

## 1. Colour & surface

**Purple/indigo/violet primary, purple→blue or →pink gradients**
- Looks like: Tailwind `indigo-500/600` (#6366f1, #4f46e5), `violet-500` (#8b5cf6), `purple-500` (#a855f7), `from-indigo-500 to-purple-600`, gradient hero headings and buttons.
- Legitimate: a brand that owns the hue with a full palette and roles (Slack, Twitch, Figma, Stripe live in this range). Gradients that encode something: progression, heat scale, time direction, image legibility.
- Fix: derive the hue from the product. Give the palette roles (primary with a reason, a ramp with enough steps, a danger colour that isn't a tint of primary, a focus colour that works in both themes). Don't just recolour violet → emerald.

**Gradient everything**: gradient text, gradient buttons, glowing borders, radial halos/spotlights, decorative orbs/blobs
- Legitimate: one deliberate atmospheric moment that fits the direction.
- Fix: solid text colour (gradient text fails contrast at one end; measure the worst point). At most one gradient element per page, with a reason.

**Dark mode + neon glow**: near-black background, cyan/lime/magenta accents, big glow shadows
- Legitimate: music, games, hardware, media, luminous brands. Glow as *emission state* (live, recording, charging), usually on one element.
- Fix: remove glow that has no state or identity job. Build dark themes from 3–4 surface steps tinted toward the brand hue. Desaturate accents on dark. Check contrast in the dark theme separately.

**Permanent dark mode with mid-grey body text**: e.g. `text-zinc-400` on `bg-zinc-900` ≈ 3.8:1
- Fix: body text ≥ 4.5:1. Offer a light mode where the audience expects one.

**Glassmorphism everywhere**: `backdrop-blur` nav, cards and panels
- Legitimate: one overlay that sits over real imagery or content.
- Fix: one glass surface at most, and only over something worth seeing through.

**Soft uniform grey shadows** (`shadow-lg` on everything) or a 1px hairline + wide soft shadow
- Fix: elevation that means something (only floating things float). Tight two-layer shadows, or borders tinted toward the background hue, or no shadow at all. Test: does it still look good with every shadow removed?

**Decorative accent stripes**: a thick coloured left/top border on cards, alerts or hover states
- Legitimate: a documented role (blue = rule, amber = warning, red = destructive; staging vs production). Pair the colour with a word or icon for colour-blind and forced-colours users.
- Fix: give it a job with a legend, or remove it. For hover, use a neutral surface + visible focus outline.

**Default chart-library colours**: rainbow categorical series straight from the library
- Fix: chart colours from the product palette; one highlight colour for the series that matters.

**Multicolour status pills on every row**
- Fix: status as column text with severity carried by text colour. Containers only for rare exceptions.

## 2. Typography

**Inter / Roboto / Arial / system-ui as the only face, default tracking**
- Legitimate: a constraint chose it: multi-script coverage, tabular figures and distinct 1/l/I/0/O for dense data, performance budgets, an existing brand font.
- Fix: choose a face for this subject; pair a display face with a readable body face, or use one variable font with real weight contrast. Write down why.

**Flat hierarchy**: heading, subheading and body nearly the same size; emphasis only by 400 vs 600
- Fix: a modular scale with real jumps (display ≥ ~3× body); extreme weight contrast where wanted (200 vs 800).

**All-caps tracked eyebrows above headings** ("WHAT WE DO", "01 / OVERVIEW", "TRUSTED BY TEAMS AT")
- Legitimate: navigation group labels (e.g. "OPERATIONS" over Alerts, Logs, Billing); real position markers (step 2 of 4, chapter numbers).
- Fix: ask whether it adds information the heading lacks. If not, delete it. If it stays, sentence case, same size as body, no extra tracking.

**Numbered section labels with no real sequence** ("01 Discover · 02 Build · 03 Ship")
- Fix: numbers only for real order (steps the user follows).

**Announcement pill/chip above the H1** ("✨ Introducing…", "( NEW ) …", often with a chevron and no link)
- Legitimate: a real, dated announcement with a link, removed when stale.
- Fix: subtraction test first; usually delete it. Never make a decorative pill clickable.

**Italic serif accent word inside a sans hero**; oversized H1; extreme negative tracking; headlines wrapping 5+ lines
- Fix: one type idea, executed cleanly. Display headlines 2–3 lines on desktop.

**Tiny UI text** (<12px), long all-caps passages, justified text, tight leading on body, lines > ~75–80 characters, skipped heading levels.

## 3. Layout & composition

**Centred hero + three identical icon-topped feature cards** (then CTA band, FAQ accordion, footer)
- Why it's slop: a template's sales argument. The three-column grid forces an invented third feature, and two equal CTAs leave the decision to the visitor.
- Legitimate: a single-message campaign or event page; exactly three real features of equal weight.
- Fix: start from the user's task. A dev tool shows the command and its output. A bakery shows the bread and the pickup time. Let the content set the count; use asymmetry (7/5, 8/4, 60/40), a single large + smaller items, or a comparison table.

**Everything centred; empty-space theatre** (large *uniform* gaps for a "premium" feel)
- Legitimate: short singular content (sign-in, confirmation, empty state, dialog).
- Fix: left-align body copy. Give spacing steps roles: the gap inside a group should be visibly smaller than the gap between groups (blur test).

**Cardification**: every feature, setting or metric in its own container; card inside card
- Why: a card claims separate, equal standing. Eleven settings cards claim eleven equal groups.
- Legitimate: objects with identity or state (project, invoice, ticket, plan, media), and reorderable or dismissible items.
- Fix: typography, spacing, dividers, table rows, section headings, or one shared container. Strip all the cards, then restore only where grouping becomes ambiguous.

**Monotonous spacing / one radius everywhere / same card height everywhere**: nothing leads the eye
- Fix: make the main element bigger, heavier or closer; let the rest recede. Scale padding with importance.

**Two equal-weight hero CTAs** (solid + outline side by side)
- Fix: one primary; the secondary becomes a text link.

**Stat banners, count-up numbers, round numbers ("10,000+ teams", "99.9% uptime")**
- Legitimate: real, sourced, exact numbers that matter to the decision.
- Fix: exact figures with a source, or remove them.

**Logo walls that can't be checked**: placeholder brands set in your own font, never linking anywhere
- Fix: real customers with permission, at least one linking to a case study; otherwise remove.

**Everything visible at once**: every tool and panel on screen regardless of the task
- Fix: map the journey; reveal controls at the step where they matter.

**Layout-quality slop**: near-aligned edges (1180 vs 1200 containers, 23px vs 24px), clipping at realistic lengths, text behind decorative layers, content stuck at opacity 0 until scrolled, mobile collapsing the hierarchy
- Fix: one container width and spacing scale; remove one-off values; test with worst-case content.

## 4. Components, icons & imagery

**Untouched shadcn/Tailwind defaults** (`rounded-lg border bg-card shadow-sm` on everything, stock Button/Badge/Card, default CSS variables)
- Legitimate: using the library is fine. Keep its behaviour (focus, ARIA, keyboard, dismiss).
- Fix: theme what the eye measures, in this order: colours → density/spacing → radius → borders/elevation → typography → which components deserve containers. Test: hide the logo on two unrelated screens; do they read as one product?

**Emoji as icons, bullets or heading decoration** (🚀 ✨ ✅ 🔒 💡 ⚡)
- Why: screen readers read every emoji name aloud; the sparkle has become shorthand for AI.
- Legitimate: emoji as content (user messages, reactions); a status glyph *next to* its word.
- Fix: remove it when the text already says it; use one icon set if an icon is needed.

**Generic icons** (sparkles, zap, rocket, shield-check, bot, wand, lightbulb) **in coloured rounded tiles** above every heading
- Why: an icon tile signals a click target that goes nowhere, and these metaphors fit any product.
- Fix: delete decorative icons. Keep icons with interaction or recognition roles (toolbars, tab bars, dense tables, status). No container unless it shows hit area, category or state. Hide decorative glyphs from assistive tech (`aria-hidden`).

**Rounded everything**: pill buttons, huge radii on small cards, mismatched nested corners
- Legitimate: soft product language (health, family, education, games); touch targets; platform conventions.
- Fix: 3–4 radius values, each mapped to a job; inner radius = outer radius − padding.

**Plastic AI imagery**: 3D blobs, warped text, floating diverse-figure illustrations, stock Lottie, crude hand-coded SVG mascots, shape-assembled "illustrations"
- Fix: real in-situ photography, real product screenshots, commissioned illustration, or no image. Users trust a page less once they spot AI imagery.

**No organic/textured shapes anywhere**: everything is a perfect rectangle with a soft shadow
- Fix (when it fits the direction): real photography, texture, hand-made marks. AI handles "digital" styles more easily than "organic" ones, so organic ones need real assets.

**Pulsing dot / "Live" badge on something that never changes**; blinking cursors; marquees
- Why: an indicator that always looks the same isn't an indicator.
- Fix: show status only when someone must act on it or wait for it.

## 5. Motion

**Fade-up on every section** (`opacity:0, y:20 → 1, 0` on scroll, ~300ms, `whileInView`, AOS)
- Why it's slop: the *same* reveal on every block erases emphasis, and content hidden by CSS stays invisible if JS fails or for link previews.
- Legitimate: varied, purposeful scroll motion on marketing pages (hero entrance, parallax, scrubbed text, counters, stacking cards) built progressively: hidden states only under an `html.anim` gate, a safety net, and reduced-motion respected. See `motion.md`.
- Fix: vary the effects by section, gate them, and make sure the page is complete without JS.

**No motion at all on a marketing page**
- Why it matters: a static, rhythm-less landing page reads as lifeless; users in expressive genres (travel, hospitality, real estate, D2C) expect a sense of place and movement.
- Fix: add the genre-appropriate motion layer from `motion.md`.

**Hover lift/scale on non-clickable cards; rows that shift on hover**
- Fix: hover affordance only on interactive things; change colour or surface, not layout; add a visible `:focus-visible` style.

**Bounce/elastic easing, `transition: all`, 600ms routine transitions, floating background objects, shimmering gradient text**
- Fix: 100–150ms routine, 200–300ms significant; ease-out; transform/opacity only; real `prefers-reduced-motion`.

## 6. Copy & content (patterns and rewrites in copy.md)

- Slogans where facts should be: unlock, supercharge, elevate, empower, seamless, transform, "build the future of ___", "scale without limits"
- A heading restated in the next sentence; helper text or tooltips that repeat the label; explaining obvious controls
- Staged openings ("Here's what you need to know", "In this section you can")
- Artificial contrast ("Not a tool. A platform."), dramatic closers ("That changes everything."), fragments ("No setup. No limits."), forced triads
- Inflated significance ("a new era", "groundbreaking")
- Copy that repeats visible state; copy that buries the one useful fact
- Pseudo-technical labels: "SYSTEM / FOUNDATION / 0.1", fake version numbers, decorative hashes or coordinates
- Fake proof: Jane Doe testimonials, "Sarah K., CEO", invented stats, dates or program details
- Build notes leaking into the page: "as requested", "placeholder", "replace with your logo"
- Generic CTAs: Get Started, Learn More, Submit
- AI self-reference: "Powered by AI", a sparkles icon on every AI feature
- Em-dash confetti, middle-dot meta strings ("Fast · Secure · Simple"), arrows appended to every link

## 7. Behaviour, states & function

- **Only the happy path:** no loading, empty, error or partial-success states; empty states with a stock illustration and two generic lines; polite-but-useless errors.
- **Accessibility never checked:** `outline: none` with no replacement focus style; contrast failures; targets < 24px; skipped heading levels; `alt="image"`.
- **Function theatre:** forms that submit nowhere; data saved only in the visitor's own browser (`localStorage`) for something meant to be shared; buttons that lead nowhere; fake progress bars.
- **Design theatre:** the tool's explanation claims decisions the build doesn't contain. Verify every claimed decision against the rendered result.

## 8. Second-order slop ("pseudo-slop")

What models drift to after being told "no purple, no Inter":
- Warm cream/beige background + high-contrast italic serif (Fraunces, Instrument Serif, Playfair, Newsreader) + terracotta, clay or sage accent + restrained rounded cards + product mockup
- Near-black (#0B0B0B / #111) + acid green or vermilion accent + monospace micro-labels
- Broadsheet/editorial: hairline rules, dense columns, numbered sections, all-caps kickers
- "Brutalist" bold borders + hard offset shadows + sticker badges
- The "LLM font set": Space Grotesk, Instrument Serif, Geist, Fraunces, Bricolage Grotesque

A reference the user chose counts as a reason: if it is built on Instrument Serif, use it and spend the effort on artwork, spacing and motion instead.

These are all fine *when chosen for the subject*. They're slop when they're simply the next escape route. Apply the replacement test: what about *this product* made you pick it?

## 9. Weak signals: not slop by themselves

Purple, gradients, cards, rounded corners, pills, dark mode, serif type, Inter, Geist, monospace, glassmorphism, bento grids, large whitespace, centred layouts, glow, animation, shadcn, Tailwind, Lucide, three-column grids. Report them only as part of a cluster or when they cause concrete harm.

**Genre conventions are decisions, not slop.** Premium travel and hospitality sites use glass labels and info panels over photography, compact booking bars, bento grids, oversized words (sometimes with a gradient fill) and rich scroll motion; heritage posters use small uppercase strips and coordinates. When those are chosen for the business's genre (see `genres.md`) and carry real content, they're fine. The slop version is the same treatment applied without a genre reason, or over flat backgrounds where it does nothing. Client feedback still overrides genre: one client rejected frosted pill navs and frosted input strips as "elongated" even on a travel site.

## 10. Example clusters

- **The 2023 SaaS starter:** indigo primary + Inter + centred hero with eyebrow pill + gradient headline + two equal CTAs + three icon cards + fade-up on scroll + "Unlock seamless collaboration".
- **The dark AI-tool page:** near-black + purple/cyan glow + glass nav + gradient text + sparkles icons + "AI-powered" + pulsing "Live" dot.
- **The settings page that explains itself:** every group in a card + a paragraph under each heading restating it + helper text repeating labels + a status badge on every row.
- **The anti-slop page:** cream background + italic serif headline + terracotta accent + "01 / 02 / 03" all-caps kickers + hairline rules, on a product with no editorial angle.
