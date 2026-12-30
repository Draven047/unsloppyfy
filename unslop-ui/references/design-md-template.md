# Brief + DESIGN.md template

Use the brief before generating anything. Save the chosen direction as `DESIGN.md` in the project root so later sessions and agents inherit the decisions instead of drifting back to defaults. Tell tools to read it: a `CLAUDE.md`/`AGENTS.md` line ("Read and follow DESIGN.md for all UI work"), Cursor rules, Lovable/Bolt Knowledge, `replit.md`.

Write rules that can be checked by looking: "buttons are pill-shaped with a hard 2px black shadow" works; "generous, premium feel" doesn't. If you correct the same thing twice, add it to the file.

---

## Brief (fill before designing)

```
PRODUCT:        <what it is, one sentence, with nouns>
USER & JOB:     This screen exists so that <who> can <do what> without <what pain>.
SUBJECT WORLD:  <industry, materials, places, artefacts, vocabulary this product lives in>
EXISTING ASSETS:<logo, brand colours, fonts, components, photos, real copy, real data>
REFERENCES:     <2–5 specific references, and what to take from each (structure, density, tone; not pixels)>
LEAVE OUT:      <what should not appear>
CONSTRAINTS:    <platform, frameworks, accessibility level, performance, languages>
```

## Directions (generate 3, pick 1)

```
A. <name> — <visual thesis: mood / material / energy>
   palette: <name #hex role> ×4–6
   type:    <display> + <body> — because <reason tied to subject>
   layout:  <ASCII sketch>
   signature element: <one memorable thing>
   typicality: <low / medium / high — how likely a default model would produce this>
B. …
C. …
Chosen: <letter> — because <one sentence>
```

---

## DESIGN.md

```markdown
# DESIGN.md — <Product>

## Intent
<2–3 sentences: who it's for, the feeling, what makes it this product's and not a template.>

## Colour
| Token | Value | Role / when to use |
|---|---|---|
| --surface | #… | page background |
| --surface-raised | #… | menus, dialogs, popovers |
| --text | #… | body text (≥4.5:1 on surface) |
| --text-muted | #… | secondary text (≥4.5:1) |
| --border | #… | dividers, input borders |
| --accent | #… | primary action + selection only |
| --focus | #… | focus ring, visible on all surfaces |
| --success / --warning / --danger | #… | status only; always paired with a word |
Dark theme: <surface steps, accent adjustments>
Never: <e.g. gradient text, accent on decorative elements>

## Typography
| Role | Family | Size / line-height | Weight | Tracking | Notes |
|---|---|---|---|---|---|
| Display | … | …/… | … | … | why this face |
| Heading | … | | | | |
| Body | … | 16–18 / 1.6 | | 0 | max ~70ch |
| Label | … | ≥12 | | | sentence case |
| Data | … | | | | tabular-nums |

## Space & layout
Base 8px. Roles: label-value 4–8 · in-group 12–16 · between groups 24–32 · sections 64–128.
Grid: <columns, max widths, typical spans>. Alignment: <left by default; centre only for …>.

## Shape & elevation
Radius: inline <n>px · control <n>px · surface <n>px · full (avatars, real pills). Inner = outer − padding.
Elevation: only floating elements cast shadows: <values>. Resting surfaces use <border / surface step>.

## Components
<Which components exist, which get containers and which don't, button hierarchy (one primary per view), icon set + size>

## Motion
<What moves and why; durations; easing; reduced-motion behaviour>

## Imagery
<Photography / illustration style, sources, what to avoid>

## Voice
<3–5 rules + banned phrases specific to this brand + 2 example rewrites>

## Never (project-specific)
- <e.g. eyebrow pills above headings>
- <e.g. emoji in UI>
- <e.g. fade-up on scroll>
```
