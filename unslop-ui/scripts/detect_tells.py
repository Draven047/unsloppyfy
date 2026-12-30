#!/usr/bin/env python3
"""
detect_tells.py — static detector for AI-slop UI tells.

Scans HTML, CSS, JSX/TSX, Vue, Svelte, Astro (and Markdown copy) for surface
patterns that commonly appear when UI defaults go unchosen: indigo/violet
Tailwind colours, purple gradients, default fonts, emoji-as-icons, eyebrow
labels, fade-up-on-scroll wrappers, buzzword copy, missing focus styles, etc.

These are heuristics, not proof of AI authorship and not automatic failures.
A tell that was chosen on purpose can stay. What matters is clusters.

Usage:
  python3 detect_tells.py PATH [PATH ...]      # files or folders
  python3 detect_tells.py - < page.html        # stdin
  python3 detect_tells.py src/ --json          # machine-readable
  python3 detect_tells.py src/ --fail-over 30  # exit 2 if score > 30 (CI)
  python3 detect_tells.py src/ --ignore default-font,llm-fonts
  python3 detect_tells.py index.html --genre travel   # genre conventions → advisory
  python3 detect_tells.py index.html --allow glassmorphism,gradient-text

Stdlib only. Python 3.8+.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from dataclasses import dataclass, field
from typing import Callable, Dict, List, Optional, Tuple

EXTS = {
    ".html", ".htm", ".css", ".scss", ".sass", ".less", ".jsx", ".tsx", ".js",
    ".ts", ".mjs", ".vue", ".svelte", ".astro", ".md", ".mdx", ".erb", ".njk",
    ".hbs", ".liquid", ".php", ".twig",
}
SKIP_DIRS = {"node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit",
             "out", "coverage", "vendor", ".turbo", ".cache", "__pycache__"}
MAX_BYTES = 2_000_000

EMOJI = (
    "\U0001F300-\U0001F5FF\U0001F600-\U0001F64F\U0001F680-\U0001F6FF"
    "\U0001F900-\U0001F9FF\U0001FA70-\U0001FAFF\u2600-\u26FF\u2700-\u27BF\u2B50\u2B55"
)
EMOJI_RE = f"[{EMOJI}]"


@dataclass
class Rule:
    id: str
    family: str
    weight: int
    pattern: Optional[re.Pattern]
    message: str
    fix: str
    # optional whole-file predicate; returns list of (line, snippet) hits
    check: Optional[Callable[[str], List[Tuple[int, str]]]] = None
    min_hits: int = 1
    advisory: bool = False


def rx(p: str, flags: int = re.IGNORECASE) -> re.Pattern:
    return re.compile(p, flags)


def line_of(text: str, idx: int) -> int:
    return text.count("\n", 0, idx) + 1


def snippet(text: str, start: int, end: int, width: int = 90) -> str:
    s = text[max(0, start - 20): min(len(text), end + 40)]
    s = re.sub(r"\s+", " ", s).strip()
    return s[:width] + ("…" if len(s) > width else "")


def finditer_hits(pattern: re.Pattern, text: str) -> List[Tuple[int, str]]:
    return [(line_of(text, m.start()), snippet(text, m.start(), m.end())) for m in pattern.finditer(text)]


# ---------- combo / whole-file checks ----------

def check_low_contrast_dark(text: str) -> List[Tuple[int, str]]:
    fg = rx(r"\btext-(zinc|gray|slate|neutral|stone)-(400|500|600)\b")
    bg = rx(r"\bbg-(zinc|gray|slate|neutral|stone|black)-(900|950)\b|\bbg-black\b")
    if bg.search(text):
        return finditer_hits(fg, text)[:5]
    return []


def check_second_order(text: str) -> List[Tuple[int, str]]:
    cream = rx(r"#(f5f0e8|faf7f2|f7f3ec|fdf8f0|f4efe6|fbf7f0|f5f1ea|faf6ef|f3ede2|efe9dd)\b|\bbg-(amber|stone|orange)-50\b|\b(cream|beige|parchment|ivory)\b")
    serif = rx(r"Fraunces|Instrument\s*Serif|Playfair|Newsreader|Cormorant|EB\s*Garamond|DM\s*Serif|font-serif\b[^\"'\n]*italic|italic[^\"'\n]*font-serif")
    accent = rx(r"#(c2410c|b45309|c75b39|cc5a3a|b5653b|a0522d|9a3412|e2725b|bc6c25|7c9a6d|87a878|6b8f71|5f7a61)\b|\b(terracotta|clay|sage|rust)\b|\b(bg|text)-(orange|amber)-(600|700|800)\b")
    if cream.search(text) and serif.search(text) and accent.search(text):
        m = serif.search(text)
        return [(line_of(text, m.start()), "cream surface + editorial serif + terracotta/sage accent")]
    return []


def check_missing_focus(text: str) -> List[Tuple[int, str]]:
    kill = rx(r"outline-none\b|outline:\s*(none|0)\b")
    # a real replacement focus style, not the rule that removes the outline
    has_focus = rx(r"focus-visible|focus:ring|focus:outline-(?!none)|focus:border|focus:shadow|focus-within|ring-offset"
                   r"|:focus[^{]*\{[^}]*(?:outline:\s*(?:\d|solid|auto|var)|box-shadow|border-color)")
    if kill.search(text) and not has_focus.search(text):
        return finditer_hits(kill, text)[:3]
    return []


def check_form_nowhere(text: str) -> List[Tuple[int, str]]:
    forms = list(rx(r"<form\b(?![^>]*\baction\s*=)[^>]*>").finditer(text))
    if not forms:
        return []
    # anything that hands the submission to a person or system counts: APIs, form services,
    # and messaging hand-offs (WhatsApp, mailto, SMS) common for small businesses
    sends = rx(r"\bfetch\(|axios|XMLHttpRequest|supabase|firebase|\$\.ajax|formspree|netlify|hx-post|use:enhance|server\s*action|\"use server\"|'use server'|action=\{"
               r"|wa\.me/|api\.whatsapp\.com|mailto:|sms:|navigator\.sendBeacon|window\.open\(|location\.(?:href|assign)\s*[=(]")
    if sends.search(text):
        return []
    return [(line_of(text, f.start()), snippet(text, f.start(), f.end())) for f in forms[:3]]


def check_local_storage(text: str) -> List[Tuple[int, str]]:
    ls = rx(r"localStorage\.setItem")
    hits = finditer_hits(ls, text)
    return hits[:3]


def check_many_shadows(text: str) -> List[Tuple[int, str]]:
    sh = rx(r"\bshadow-(md|lg|xl|2xl)\b|box-shadow:\s*0\s+\d+px\s+\d{2,}px")
    hits = finditer_hits(sh, text)
    return hits if len(hits) >= 4 else []


def check_em_dash(text: str) -> List[Tuple[int, str]]:
    # count em dashes in visible-ish text (outside of tags is hard; approximate)
    n = text.count("—")
    words = max(1, len(re.findall(r"[A-Za-z]{2,}", text)))
    if n >= 6 and n / words > 0.004:
        idx = text.find("—")
        return [(line_of(text, idx), f"{n} em dashes in ~{words} words")]
    return []


def check_buzzwords(text: str) -> List[Tuple[int, str]]:
    p = rx(r"\b(unlock(?:s|ing)?|supercharg\w*|elevat(?:e|es|ing) your|empower\w*|seamless(?:ly)?|revolutioni[sz]\w*|cutting[- ]edge|next[- ]gen(?:eration)?|world[- ]class|best[- ]in[- ]class|enterprise[- ]grade|game[- ]?chang\w*|effortless(?:ly)?|robust|leverag\w*|streamlin\w*|harness the power|to the next level|build the future|future of (?:work|productivity)|transform(?:s|ing)? (?:the way|your)|reimagin\w*|unleash\w*|skyrocket\w*|10x your|at scale)\b")
    hits = finditer_hits(p, text)
    return hits if len(hits) >= 2 else []


RULES: List[Rule] = [
    # ---------------- colour ----------------
    Rule("indigo-violet-default", "colour", 9,
         rx(r"\b(?:bg|text|from|to|via|border|ring|fill|stroke|outline|decoration|shadow)-(?:indigo|violet|purple)-\d{2,3}\b|#(?:6366f1|4f46e5|4338ca|818cf8|8b5cf6|7c3aed|6d28d9|a855f7|9333ea|a78bfa|c084fc)\b"),
         "Tailwind indigo/violet/purple: the default 'AI' accent.",
         "Derive the accent from the product; define colour roles as tokens. Don't just swap to emerald."),
    Rule("purple-blue-gradient", "colour", 7,
         rx(r"\bfrom-(?:indigo|violet|purple|fuchsia)-\d+\b[^\"'`\n]{0,60}\bto-(?:blue|pink|cyan|sky|indigo|purple|violet|fuchsia)-\d+\b|linear-gradient\([^)]*(?:#6366f1|#8b5cf6|#a855f7|#7c3aed|#4f46e5|purple|violet|indigo)[^)]*\)"),
         "Purple→blue/pink gradient.",
         "Solid brand colour, or a gradient that encodes something (progress, scale, image legibility)."),
    Rule("gradient-text", "colour", 5,
         rx(r"\bbg-clip-text\b|background-clip:\s*text|-webkit-background-clip:\s*text"),
         "Gradient-filled text.",
         "Solid text colour; gradient text fails contrast at one end."),
    Rule("glow", "colour", 4,
         rx(r"\bshadow-(?:indigo|violet|purple|blue|cyan|fuchsia|pink|emerald|lime)-\d{3}(?:/\d+)?\b|box-shadow:[^;]*\b0\s+0\s+(?:[2-9]\d|\d{3})px|drop-shadow-\[0_0_\d+px|text-shadow:[^;]*0\s+0\s+\d{2,}px"),
         "Coloured glow shadows.",
         "Remove glow unless it marks an emitting state (live, recording) on one element."),
    Rule("glassmorphism", "colour", 2,
         rx(r"\bbackdrop-blur(?:-\w+)?\b|backdrop-filter:\s*blur"),
         "Backdrop-blur / glass surfaces.",
         "At most one glass surface, over content worth seeing through."),
    Rule("decorative-blobs", "colour", 4,
         rx(r"\bblur-(?:2xl|3xl)\b|\bblur-\[\d{2,}px\]|filter:\s*blur\(\s*(?:[4-9]\d|\d{3})px"),
         "Large blurred orbs/blobs behind content.",
         "Delete, or replace with real imagery or texture that belongs to the subject."),
    Rule("low-contrast-dark", "colour", 4, None,
         "Mid-grey text on near-black (often ~3.8:1).",
         "Body text ≥ 4.5:1; build dark themes from 3–4 tinted surface steps.",
         check=check_low_contrast_dark),
    Rule("side-stripe", "colour", 4,
         rx(r"\bborder-[lt]-(?:4|8|\[\d+px\])\b|border-left:\s*[3-9]px\s+solid|border-top:\s*[3-9]px\s+solid"),
         "Thick coloured left/top accent stripe on cards or alerts.",
         "Give the stripe a documented meaning (with a legend and a word) or remove it."),
    Rule("second-order-palette", "colour", 5, None,
         "Cream + editorial serif + terracotta/sage — the 'tasteful' AI default.",
         "Keep only ingredients chosen for this subject; justify each.",
         check=check_second_order),

    # ---------------- typography ----------------
    Rule("default-font", "type", 8,
         rx(r"font-family:[^;{}]*\b(?:Inter|Roboto|Arial|Open Sans|Lato|Helvetica Neue)\b|fonts\.googleapis\.com/css2?\?family=(?:Inter|Roboto|Open\+Sans|Lato)\b|import\s*\{[^}]*\b(?:Inter|Roboto)\b[^}]*\}\s*from\s*['\"]next/font/google['\"]|['\"]Inter['\"]\s*,\s*(?:sans-serif|system-ui|ui-sans-serif)|\bfont-\[?['\"]?Inter"),
         "Inter/Roboto/Arial as the typeface.",
         "Choose a face for this subject and write down why (or keep Inter if a real constraint chose it)."),
    Rule("llm-fonts", "type", 2,
         rx(r"Space\+?\s*Grotesk|Instrument\+?\s*Serif|\bGeist\b|Bricolage\+?\s*Grotesque"),
         "Second-order 'LLM fonts' (Space Grotesk, Instrument Serif, Geist, Bricolage).",
         "Fine if chosen for a reason — check it isn't just the next default.",
         advisory=True),
    Rule("eyebrow-caps", "type", 5,
         rx(r"\buppercase\b[^\"'`\n]{0,80}\btracking-(?:wide|wider|widest|\[0?\.\d+em\])|\btracking-(?:wider|widest|\[0?\.\d+em\])[^\"'`\n]{0,80}\buppercase\b|text-transform:\s*uppercase;[^}]{0,120}letter-spacing:\s*0?\.\d+em|letter-spacing:\s*0?\.\d+em;[^}]{0,120}text-transform:\s*uppercase"),
         "All-caps tracked micro-label / eyebrow.",
         "Delete if it repeats the heading; otherwise sentence case at body size."),
    Rule("numbered-labels", "type", 3,
         # number must be separated from the word (so IDs like "09PSSPS…" don't match)
         rx(r">\s*(?:0[1-9]|\[0[1-9]\])(?:\s*(?:/|·|—|–|\.|:)\s*|\s+)(?:<[^>]+>\s*)?[A-Za-z]{3,}"),
         "'01 / 02 / 03' section numbering.",
         "Number only real sequences the user follows."),
    Rule("hero-pill", "type", 5,
         rx(r"rounded-full[^>]*>\s*(?:<(?!/)[^>]+>\s*){0,2}(?:✨|🚀|🎉|⚡|New\b|NEW\b|Beta\b|Introducing|Announcing|Now available)", re.IGNORECASE),
         "Announcement pill/chip above the headline.",
         "Delete unless it's a real dated announcement with a link."),
    Rule("tiny-text", "type", 3,
         rx(r"\btext-\[(?:[5-9]|1[01])px\]|font-size:\s*(?:[5-9]|1[01])px\b|\btext-\[0?\.(?:[5-6]\d?)rem\]"),
         "UI text under 12px.",
         "12px floor for labels; 16–18px body."),

    # ---------------- layout ----------------
    Rule("three-card-grid", "layout", 3,
         rx(r"\b(?:sm:|md:|lg:|xl:)?grid-cols-3\b|grid-template-columns:\s*repeat\(\s*3\s*,"),
         "Three-column feature grid.",
         "Let the content set the count; try asymmetric spans, 1 large + smaller, or a table.",
         advisory=True),
    Rule("centered-hero", "layout", 3,
         rx(r"\btext-center\b[^\"'`\n]{0,100}\bmax-w-(?:xl|2xl|3xl|4xl)\b|\bmax-w-(?:xl|2xl|3xl|4xl)\b[^\"'`\n]{0,100}\btext-center\b"),
         "Centred narrow hero block.",
         "Left-align or split (60/40) unless it's a single short message.",
         advisory=True),
    Rule("over-rounded", "layout", 3,
         rx(r"\brounded-(?:2xl|3xl)\b|border-radius:\s*(?:1[6-9]|[2-9]\d)px"),
         "Large radii (2xl/3xl / ≥16px).",
         "3–4 radius values mapped to component jobs; inner = outer − padding."),
    Rule("shadow-everywhere", "layout", 3, None,
         "Many medium/large soft shadows.",
         "Only floating elements cast shadows; resting surfaces use borders or surface steps.",
         check=check_many_shadows),
    Rule("round-stats", "layout", 3,
         rx(r">\s*(?:\d{1,3}(?:,\d{3})+\+|\d+(?:\.\d)?[kKmMbB]\+|99\.9+%|10[xX]\b|\d{2,3}%\s*(?:faster|more|less))"),
         "Round, unsourced stats ('10,000+', '99.9%', '10x').",
         "Exact sourced figures, or remove."),

    # ---------------- components / icons ----------------
    Rule("emoji-ui", "icons", 8,
         rx(rf"<(?:h[1-6]|button|li|a|span|p|div|dt|th|label)\b[^>]*>\s*(?:<[^>]+>\s*)?{EMOJI_RE}|^\s*[-*]\s*{EMOJI_RE}|['\"`]\s*{EMOJI_RE}\s*[A-Z][a-z]", re.MULTILINE),
         "Emoji used as icons, bullets or heading decoration.",
         "Remove when the text already says it; use one icon set where an icon is needed."),
    Rule("generic-ai-icons", "icons", 4,
         rx(r"\b(?:Sparkles|Zap|Rocket|ShieldCheck|Bot|Wand2?|WandSparkles|Lightbulb|BrainCircuit|Stars)\b\s*(?:,|\}|\s*/>|\s+className)|lucide-(?:sparkles|zap|rocket|shield-check|bot|wand)", 0),
         "Generic 'AI' icon metaphors (sparkles, zap, rocket, bot…).",
         "Delete decorative icons; keep icons with interaction/recognition roles."),
    Rule("icon-tile", "icons", 4,
         rx(r"\b(?:h|w|size)-(?:10|11|12|14)\b[^\"'`\n]{0,80}\brounded-(?:lg|xl|2xl|full)\b[^\"'`\n]{0,80}\bbg-[a-z]+-(?:50|100|500/10|500/20|600/10)\b|\brounded-(?:lg|xl|2xl)\b[^\"'`\n]{0,80}\bbg-[a-z]+-(?:50|100|500/10|500/20)\b[^\"'`\n]{0,80}\b(?:h|w|size)-(?:10|11|12|14)\b"),
         "Icon inside a tinted rounded tile.",
         "No container unless it shows hit area, category or state."),
    Rule("pulsing-indicator", "icons", 4,
         rx(r"\banimate-(?:pulse|ping)\b|animation:[^;]*\b(?:pulse|ping|blink)\b"),
         "Pulsing/pinging dot or element.",
         "Show status only when someone must act or wait (skeleton shimmer is fine).",
         advisory=False),
    Rule("ai-self-reference", "icons", 2,
         rx(r"\b(?:AI[- ]powered|Powered by AI|AI[- ]driven|with the power of AI)\b"),
         "'AI-powered' self-reference.",
         "Name the outcome instead of the technology."),

    # ---------------- motion ----------------
    Rule("fade-up-everywhere", "motion", 6,
         rx(r"\bwhileInView\b|initial=\{\{\s*opacity:\s*0\s*,\s*y:\s*\d+|data-aos=|\banimate-fade-(?:in|up)\w*\b|@keyframes\s+fade-?(?:in)?-?up\b|IntersectionObserver[\s\S]{0,300}(?:opacity|translateY|classList\.add)"),
         "Scroll-triggered fade-up reveal.",
         "Content visible at rest; at most one orchestrated moment; respect reduced motion."),
    Rule("hover-lift", "motion", 3,
         rx(r"\bhover:-translate-y-\S+|\bhover:scale-(?:10[2-9]|11\d)\b|:hover\s*\{[^}]*translateY\(-\d"),
         "Hover lift/scale on cards.",
         "Hover feedback only on interactive elements, via colour/surface rather than movement."),
    Rule("bouncy-easing", "motion", 2,
         rx(r"cubic-bezier\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*1\.[2-9]|type:\s*['\"]spring['\"][^}]*bounce|\bease-(?:bounce|elastic)\b|animate-bounce"),
         "Bounce/elastic easing.",
         "Ease-out for entrances; bounce only for genuinely playful brands."),
    Rule("transition-all", "motion", 2,
         rx(r"\btransition-all\b|transition:\s*all\b"),
         "transition: all.",
         "Transition specific properties (transform, opacity, colours)."),
    Rule("no-reduced-motion", "motion", 3, None,
         "Animations without a prefers-reduced-motion path.",
         "Add @media (prefers-reduced-motion: reduce) or motion-safe:/useReducedMotion.",
         check=lambda t: ([(line_of(t, m.start()), snippet(t, m.start(), m.end()))
                           for m in list(rx(r"@keyframes|\banimate-\w+|\bwhileInView\b|<motion\.").finditer(t))[:1]]
                          if rx(r"@keyframes|\banimate-(?!none)\w+|\bwhileInView\b|<motion\.").search(t)
                          and not rx(r"prefers-reduced-motion|motion-safe|motion-reduce|useReducedMotion|reducedMotion").search(t)
                          else [])),

    # ---------------- copy ----------------
    Rule("buzzwords", "copy", 8, None,
         "Slogan/buzzword copy (unlock, seamless, supercharge, empower, robust…).",
         "Replace with the mechanism: what it does, for whom, with what result.",
         check=check_buzzwords),
    Rule("staged-hype", "copy", 4,
         rx(r"\b(?:in today'?s fast[- ]paced|here'?s what you need to know|let'?s dive in|let'?s break (?:it )?down|that changes everything|a new era|say goodbye to|say hello to|look no further|whether you'?re a)\b"),
         "Staged openings / hype phrasing.",
         "Start with the information."),
    Rule("artificial-contrast", "copy", 3,
         rx(r"\bNot (?:just )?an? [\w -]{2,25}\.\s+An? [\w -]{2,25}\.|\bNo [\w-]+\.\s+No [\w-]+\.(?:\s+No [\w-]+\.)?|\bgoes beyond (?:simple|just)\b"),
         "Artificial contrast / emphatic fragments ('Not a tool. A platform.' 'No setup. No limits.').",
         "One plain, checkable sentence."),
    Rule("generic-cta", "copy", 3,
         rx(r">\s*(?:Get Started|Get started|Learn More|Learn more|Submit|Click here|Try it now|Sign up now)\s*(?:→|->|&rarr;)?\s*<"),
         "Generic CTA label.",
         "Say what happens: 'Start a 14-day trial', 'Book a table'."),
    Rule("fake-proof", "copy", 6,
         rx(r"\blorem ipsum\b|\b(?:John|Jane) Doe\b|\bAcme(?: Inc| Corp|, Inc\.)?\b|\b(?:Northwind|Globex|Initech|Umbrella Corp|Hooli|Soylent|Tyrell)\b|>\s*[A-Z][a-z]+ [A-Z]\.\s*(?:,|<)"),
         "Placeholder people/companies or first-name-plus-initial testimonials.",
         "Real, permitted proof — or none."),
    Rule("build-leak", "copy", 6,
         rx(r"\bas requested\b|\bplaceholder (?:text|copy|image)\b|\breplace (?:this|with your)\b|\byour (?:logo|company|brand) here\b|\bthis (?:page|section) (?:was|is) (?:built|generated|created)\b|\bTODO:|\bFIXME\b|\binsert (?:your|copy|text)\b"),
         "Build notes or placeholders left in the UI.",
         "Remove; raise gaps with the user in chat, not on the page."),
    Rule("em-dash-confetti", "copy", 2, None,
         "Dense em-dash usage.",
         "Use full stops and commas; keep the em dash for real asides.",
         check=check_em_dash),
    Rule("middot-meta", "copy", 2,
         rx(r">\s*[A-Z][\w-]+\s*·\s*[A-Z][\w-]+\s*·\s*[A-Z][\w-]+\s*<"),
         "Middle-dot slogan strings ('Fast · Secure · Simple').",
         "State one concrete fact instead."),

    # ---------------- quality / function ----------------
    Rule("missing-focus", "quality", 7, None,
         "outline removed with no focus-visible replacement.",
         "Visible :focus-visible styles on every interactive element.",
         check=check_missing_focus),
    Rule("vague-alt", "quality", 3,
         rx(r"\balt=[\"'](?:image|img|photo|picture|icon|logo|banner|hero|thumbnail|placeholder)[\"']"),
         "Meaningless alt text (alt=\"image\"). Empty alt=\"\" is fine for decoration and isn't flagged.",
         "Describe the image, or alt=\"\" if purely decorative."),
    Rule("form-nowhere", "quality", 4, None,
         "Form with no action and no visible submit handler sending data.",
         "Make sure submissions reach a person/system — or tell the user it's not wired.",
         check=check_form_nowhere),
    Rule("local-storage-data", "quality", 2, None,
         "Data stored only in the visitor's browser (localStorage).",
         "Fine for preferences; wrong for shared data like bookings or sign-ups.",
         check=check_local_storage, advisory=True),
]

FAMILY_ORDER = ["colour", "type", "layout", "icons", "motion", "copy", "quality"]


@dataclass
class Finding:
    rule: Rule
    hits: List[Tuple[str, int, str]] = field(default_factory=list)  # (file, line, snippet)


def iter_files(paths: List[str]):
    for p in paths:
        if p == "-":
            yield "<stdin>", sys.stdin.read()
            continue
        if os.path.isdir(p):
            for root, dirs, files in os.walk(p):
                dirs[:] = [d for d in dirs if d not in SKIP_DIRS and not d.startswith(".")]
                for f in sorted(files):
                    fp = os.path.join(root, f)
                    if os.path.splitext(f)[1].lower() in EXTS:
                        yield from read_file(fp)
        elif os.path.isfile(p):
            yield from read_file(p)
        else:
            print(f"warning: not found: {p}", file=sys.stderr)


def read_file(fp: str):
    try:
        if os.path.getsize(fp) > MAX_BYTES:
            print(f"warning: skipping large file {fp}", file=sys.stderr)
            return
        with open(fp, "r", encoding="utf-8", errors="replace") as fh:
            yield fp, fh.read()
    except OSError as e:
        print(f"warning: cannot read {fp}: {e}", file=sys.stderr)


def scan(paths: List[str], ignore: set) -> Tuple[Dict[str, Finding], int]:
    findings: Dict[str, Finding] = {}
    nfiles = 0
    for fp, text in iter_files(paths):
        nfiles += 1
        for rule in RULES:
            if rule.id in ignore:
                continue
            if rule.check:
                hits = rule.check(text)
            else:
                hits = finditer_hits(rule.pattern, text)
            if len(hits) >= rule.min_hits:
                f = findings.setdefault(rule.id, Finding(rule))
                f.hits.extend((fp, ln, sn) for ln, sn in hits)
    return findings, nfiles


# Genre presets: tells that are deliberate conventions in these genres (see references/genres.md).
# They are still reported, but as advisory, and don't count toward the score or verdict.
EXPRESSIVE = {"glassmorphism", "gradient-text", "eyebrow-caps", "over-rounded", "fade-up-everywhere",
              "hover-lift", "three-card-grid", "centered-hero", "numbered-labels", "decorative-blobs"}
GENRES = {
    "travel": EXPRESSIVE, "hospitality": EXPRESSIVE, "heritage": EXPRESSIVE, "luxury": EXPRESSIVE,
    "realestate": EXPRESSIVE, "editorial": {"eyebrow-caps", "numbered-labels", "llm-fonts", "gradient-text"},
    "portfolio": EXPRESSIVE | {"llm-fonts"},
    "saas": set(), "app": set(), "dashboard": set(),
}


def score(findings: Dict[str, Finding], ignore: set, allowed: set = frozenset()) -> int:
    total = sum(r.weight for r in RULES if r.id not in ignore and r.id not in allowed)
    fired = sum(f.rule.weight for f in findings.values() if f.rule.id not in allowed)
    return round(100 * fired / total) if total else 0


def verdict(findings: Dict[str, Finding]) -> str:
    primary = [f for f in findings.values() if not f.rule.advisory]
    fams = {f.rule.family for f in primary}
    n = len(primary)
    if n <= 2:
        return "low — isolated signals; judge each in context"
    if n <= 5:
        return f"cluster — {n} tells across {len(fams)} families; review for unchosen defaults"
    return f"high — {n} tells across {len(fams)} families; reads like an untouched default"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Detect AI-slop UI tells (heuristic).")
    ap.add_argument("paths", nargs="*", help="files, folders, or - for stdin")
    ap.add_argument("--json", action="store_true", help="JSON output")
    ap.add_argument("--ignore", default="", help="comma-separated rule ids to skip entirely")
    ap.add_argument("--allow", default="", help="comma-separated rule ids that are deliberate here: reported as advisory, not scored")
    ap.add_argument("--genre", default="", help="genre preset for --allow: " + ", ".join(sorted(GENRES)))
    ap.add_argument("--max-hits", type=int, default=3, help="hits to show per rule (text mode)")
    ap.add_argument("--fail-over", type=int, default=None, help="exit 2 if score exceeds this")
    ap.add_argument("--list-rules", action="store_true", help="print rules and exit")
    args = ap.parse_args(argv)

    if args.list_rules:
        for r in RULES:
            print(f"{r.id:24} {r.family:8} w{r.weight:<2} {'(advisory) ' if r.advisory else ''}{r.message}")
        return 0
    if not args.paths:
        ap.error("give at least one file, folder, or - for stdin")

    ignore = {s.strip() for s in args.ignore.split(",") if s.strip()}
    if args.genre and args.genre not in GENRES:
        ap.error(f"unknown genre {args.genre!r}; choose from {', '.join(sorted(GENRES))}")
    allowed = {s.strip() for s in args.allow.split(",") if s.strip()} | set(GENRES.get(args.genre, set()))
    for r in RULES:
        if r.id in allowed:
            r.advisory = True
    findings, nfiles = scan(args.paths, ignore)
    sc = score(findings, ignore, allowed)
    vd = verdict(findings)

    if args.json:
        out = {
            "files_scanned": nfiles,
            "score": sc,
            "verdict": vd,
            "findings": [
                {
                    "rule": f.rule.id, "family": f.rule.family, "weight": f.rule.weight,
                    "advisory": f.rule.advisory, "message": f.rule.message, "fix": f.rule.fix,
                    "count": len(f.hits),
                    "hits": [{"file": a, "line": b, "snippet": c} for a, b, c in f.hits[:20]],
                }
                for f in sorted(findings.values(), key=lambda x: (-x.rule.weight, x.rule.id))
            ],
            "note": "Heuristic surface signals, not proof of AI authorship. Judge clusters in context.",
        }
        print(json.dumps(out, indent=2, ensure_ascii=False))
    else:
        print(f"Unslop tell scan — {nfiles} file(s)")
        print(f"Tell score: {sc}/100 (lower is better)   Verdict: {vd}\n")
        if not findings:
            print("No surface tells found. Still do the judgment pass (copy, states, specificity).")
        for fam in FAMILY_ORDER:
            fs = sorted([f for f in findings.values() if f.rule.family == fam], key=lambda x: -x.rule.weight)
            if not fs:
                continue
            print(f"[{fam}]")
            for f in fs:
                tag = " (advisory)" if f.rule.advisory else ""
                print(f"  • {f.rule.id}{tag} ×{len(f.hits)} — {f.rule.message}")
                for fp, ln, sn in f.hits[: args.max_hits]:
                    print(f"      {fp}:{ln}  {sn}")
                print(f"      fix: {f.rule.fix}")
            print()
        print("Note: heuristics only. One tell is not slop; clusters of unchosen defaults are.")

    if args.fail_over is not None and sc > args.fail_over:
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
