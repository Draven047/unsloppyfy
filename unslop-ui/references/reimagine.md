# Reimagine: section patterns and build notes

A library of section patterns that work for business and marketing pages, distilled from client-approved reference designs (travel, real estate, energy) and a real redesign that went through four client-reviewed versions. Use them to re-plan a page around its content; don't copy a reference's text or images.

## Contents
1. Layout rules
2. Section patterns
3. Signature effects
4. Bug checklist from real redesigns

---

## 1. Layout rules
- **Re-plan, don't re-skin.** List the content (facts, offers, proof, contact), then pick patterns for it. The old page's order is not a constraint.
- **Full-bleed vs contained is a choice per section.** Heroes, photo bands and footers usually look best full-bleed; product grids and text sit in a container (~1200–1240px). Inset rounded heroes are fine when the references use them, not by default.
- **Rhythm:** alternate light and dark/photo sections; vary section shapes (centred statement → split → grid → band → carousel). Generous vertical padding (80–128px desktop).
- **First screen:** brand, the promise, the price or main fact, the primary action, and a strong image. On phones too.
- **One primary action** (book / WhatsApp / buy) repeated in context; secondary actions quieter.
- **Real content only**: every number, name and claim from the business.
- **Transitions are part of the layout.** Decide how each section becomes the next (shared object, colour growing in, overlap, hand-off), not just how each one enters. A strong hero followed by ordinary stacked sections feels unfinished.
- **Merge before you add.** Fold thin sections into neighbours (trust points + numbers into the intro; inclusions under the product cards; a statement into the hero's scroll moment). Ten strong sections beat fourteen thin ones.

### Hero and header rules (client feedback, approved)
- **The photo gets the screen.** Menu and booking controls together should take well under a third of the first screen. Everything else in the hero is optional.
- **Header:** a slim transparent row over the photo: small logo + name (no tagline) on the left, plain text links centred with an underline on hover, one compact CTA on the right (~40px tall). No floating full-width pill, no frosted container around the menu.
- **Sticky header after the hero:** solid full-width bar (paper colour, hairline bottom border, no blur), the same links, phone number + CTA, and a thin reading-progress line.
- **Booking bar:** a solid, compact panel (cream on dark photos), 3 fields max (label over value) + one accent button, about 660px wide, under the headline, not a full-width strip. No frosted glass on input panels: it reads cheap and lowers contrast. Move extra fields (pickup city, notes) to the enquiry form.
- **Proof in the hero** (rating, starting price) as plain text with a hairline divider, not glass cards.
- **Shapes:** soft rectangles (10–14px radius) for buttons, tabs and chips. Avoid pill-shaped everything, and drop arrow-in-a-circle badges; a plain arrow that nudges on hover is cleaner.

## 2. Section patterns

**A. Cinematic hero + compact booking bar** (travel, hotels, any booking business)
- Full-bleed photo (100svh, min ~660px, max ~1000px), dark gradient top and bottom for legibility.
- Slim transparent header row (see the hero and header rules above).
- Oversized word (destination/brand) behind the subject, or a short headline.
- Bottom-left: headline, then the compact solid booking bar under it. Bottom-right: rating and starting price as plain text.
- The bar must actually do something: set the product filter below, prefill the enquiry form, and scroll there.
- Desktop scroll moment: pin the hero, push the camera into the subject, fade the UI, and reveal a one-line statement (motion.md, "Pinned camera push-in hero").
- Phone: 3 fields in one row + full-width button; hide the proof text; no pinning.

**B. Trust row + centred statement**
- 3 icon points separated by thin dividers (real differentiators).
- Huge centred statement (2–5 words + italic accent); optional route slider (two places, distance, animated dot).

**C. "Never just a checklist" expanding photo cards**
- Left: short heading with an italic accent word, one sentence, dark CTA.
- Right: 3 tall photo cards with bottom labels; hovered card widens (`flex` transition) and reveals a caption line. Phone: stacked cards with captions visible.

**D. Scroll-reading paragraph** (who we are)
- One big paragraph (26–46px, semibold); words darken from grey to ink as you scroll (scrubbed). Small image stack beside it; a CTA + rating line; 2×2 feature tiles.

**E. Filter tabs + product cards** (tours, properties, rooms, courses)
- Big heading ("Pick your …") + short note; one row of segmented tabs on the most useful dimension (length, type, area) with a sliding indicator; live filtering and an empty state. Prefer tabs to a 4-dropdown filter bar unless the catalogue is large.
- Card: image first (duration chip on a dark translucent badge, icon meta along the bottom), then a serif title + region, then price in a display face with its basis on its own line, primary + WhatsApp buttons. One featured card can be dark.
- Put "what the price covers / paid separately" directly under the cards.

**F. Coverflow carousel** (places, popular items)
- Centre card large, neighbours scaled down and dimmed, far ones hidden; arrows, dots, drag/swipe, keyboard, autoplay paused on hover; CTA appears only on the centre card.

**G. Bento trio + number row**
- Dark card with an icon, a sentence with muted words, a *working* toggle (e.g. "senior-friendly" swaps the text), and a button.
- Photo card with a small glass label.
- Stat card: big number, title, dot-bar breakdown from real data.
- Then a 4-column row of big numbers (count up) with labels.

**H. Dark band with stacking cards** (how it works, services)
- Rounded-top dark section; sticky left column (heading, text, CTA, note); right column of sticky cards (number, title, text, small image) that stack as you scroll, earlier cards easing back. Numbering only for a real sequence.

**I. Photo band with glass panel** (getting there, location)
- Full-bleed photo with a side gradient; heading + text + a to-scale distance bar that draws in; glass panel listing modes/details.

**J. Team / founder**
- Thumbnail column + large portrait (parallax) + text column with a person card (avatar, name, role, contact facts).

**K. Full-bleed footer with form**
- Photo background darkened; big closing headline + WhatsApp/call buttons; enquiry form card; link columns; a giant wordmark rising into view; legal line.

**M. Horizontal journey** (a day in the place, a route, a process told in time)
- Pinned on desktop: an intro panel (heading, note, CTA) then 4–6 panels of large photo + time label in the poster face, place name, town, one real sentence, one tag. The section background moves through the times of day (dawn sand → gold → dusk maroon → night) and text flips light on the dark panels; a progress line with labels sits at the bottom.
- Phones and static renders: a native swipe row with scroll-snap.
- Say the order is a typical plan, not a fixed itinerary, unless the business publishes one.

**N. Statement inside the hero scroll**
- Instead of a separate statement section, reveal the 2–5 word promise over the darkened, zoomed hero while it's pinned (desktop). On phones it can simply be dropped.

**L. Marquee band**
- Place or category names in a poster face, alternating filled/outlined, plus a reversed second row. Pause on hover; stop under reduced motion.

## 3. Signature effects
- **Word behind the subject:** stack three layers inside one transform container: photo, giant word, cutout of the subject (`scripts/cutout.py`). Because they share size and `object-fit`, the cutout always occludes correctly. Raise/shrink the word so mainly the spire/peak cuts through it; move the word slightly faster than the photo on scroll for depth.
- **Glass sparingly, on photography only:** small labels or an info panel over a photo can be frosted; on flat backgrounds it's just a grey box, and on input panels and navigation it reads cheap (use solid surfaces there).
- **Pinned camera push-in:** photo + cutout zoom together (never at different rates, or the cutout ghosts), the word drifts and dims, the promise appears. One per page.
- **Time-of-day colour shift:** let the background carry the story while panels scroll sideways.
- **One language:** keep the page in the language the user works in. Display words in a local script looked like a nice touch and a client asked for them to be removed, so offer them, don't add them.

## 4. Bug checklist from real redesigns
- **Class collisions:** a card's `.foot` picked up the site footer's styles; namespace component parts (`.card .cf`) and avoid generic names shared across components.
- **Inherited label styles:** count-up numbers wrapped in `<span>` inherited `.numbers span` label styles; give labels their own class.
- **Shorthand resets:** `.inner{padding:0 …}` killed section vertical padding; use `padding-left/right`.
- **Global element selectors leak:** a `form{}` rule meant for the quote form restyled the hero booking bar; scope by id/class.
- **Invalid shorthand:** `font: 700 17px/1.2 inherit` is invalid and silently dropped; set properties separately.
- **Images with width/height attributes** need `height:auto` (or explicit aspect-ratio + object-fit) or they render at their intrinsic height.
- **`100svh` heroes in full-page captures** grow to the page height; cap with `max-height`.
- **Floating mobile bars** cover the first screen's CTA; show them only after the hero's booking bar scrolls away.
- **Headless "phone" screenshots** below ~500px are clipped by Chrome's minimum window width; use device-metrics emulation (`capture.mjs`) or an iframe.
- **Scroll tweens fighting intro tweens:** the same element and property animated by the intro timeline and a scrubbed scroll timeline gets stuck invisible; animate a wrapper in one of them.
- **CSS `%` transforms read back as px:** start states for GSAP `yPercent` tweens must be set with `gsap.set`, not CSS `translateY(%)`.
- **clip-path tweens** need the same shape and number of values at both ends; `none` can't be tweened.
- **Scrubbed lag:** with `scrub:1`, `onUpdate` runs before the transform catches up; derive state (active panel, colours) from `self.progress`.
- **Measuring pinned elements:** `getBoundingClientRect()` on a pinned section is 0 while pinned; read `ScrollTrigger` `start`/`end` instead (scroll_frames.mjs `pin()` helper).
- **Parallax gaps:** horizontal/vertical drift larger than the scale's spare margin shows the frame's edge.
- **Reversed infinite loops:** a negative `timeScale` on a `repeat:-1` tween stops at time 0; keep it positive.
- **Word wraps:** widow words in huge serif headings ("…plan / it"); widen the column or lower the max size. Big numbers with units need `white-space:nowrap`.
- **Light badges on light photos** vanish; put chips on a dark translucent background.
- **In-app browser panes may have no network**: CDN libraries won't load there; test motion with `motion_check.mjs` or the user's browser.
- **WebGL pages in headless Chrome** render blank by default. Run the scripts with `GL=soft`. If a *live* site is blank without it, that is also a finding: visitors without WebGL see nothing.
- **Scripts of a language have tall marks**: if a page does use Devanagari or similar, clipped marks change the word. Give the line box extra room and look closely.
