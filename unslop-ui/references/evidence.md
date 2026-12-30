# Evidence behind this skill

Use this when the user asks *why* a rule exists or wants sources. Many 2026 papers are preprints; say so when citing them.

## Why AI UI converges
- **Distributional convergence.** Unguided, models sample the high-probability centre of their training data: Inter, purple gradients on white, minimal motion. (Anthropic, "Improving frontend design through Skills", Nov 2025; OpenAI's GPT-5.4 frontend guide says the same.)
- **Preference tuning narrows output.** RLHF significantly reduces output diversity (Kirk et al., ICLR 2024). Only the feedback-tuned model homogenised co-written essays (Padmakumar & He, ICLR 2024). Output is far narrower than the training data, and sampling tweaks don't fix it (Wu et al., "Generative Monoculture", 2024).
- **Typicality bias.** Human raters prefer familiar outputs, which causes mode collapse (Zhang et al., "Verbalized Sampling", 2025). Raters even preferred GPT-4V re-creations over the original real web pages 64% of the time (Design2Code, NAACL 2025).
- **Models converge on each other.** LLMs' creative outputs are more alike than humans' (Wenger & Kenett, 2025). Design Creativity Bench (2026, vendor-linked): model-vs-model originality 0.59 vs human-vs-model 0.76; creative range across product domains 0.58 for models vs 0.90 for humans, while >90% of outputs still met the brief.
- **Defaults in the training data.** Tailwind UI's indigo buttons (Adam Wathan's 2025 joke-apology); v0 docs say it's trained on default shadcn. Counter-evidence: HTTP Archive Web Almanac 2025 found purple's rise tracks Tailwind adoption, not AI specifically.
- **Temperature isn't creativity.** It's weakly tied to novelty and moderately to incoherence (Peeperkorn et al., 2024).
- **Design theater.** Across 120 UIs from 5 tools, >25% of the design rationale shown to users wasn't implemented (34% for functional requirements), and outputs converged in look and layout (Imteyaz et al., "Design Theater", 2026).
- **Polish ≠ function.** Across 17 models building web apps, visual quality correlated only 0.36 with ease of use (arXiv 2609.15387, cited by AI Acumen).

## Why it matters
- First impressions form in ~50ms and drive perceived usability (Lindgaard 2006; Tractinsky 2000). Visual complexity and colourfulness explain about half the variance in appeal (Reinecke 2013).
- MAYA principle: preference peaks when typicality and novelty are *both* high (Hekkert 2003). Slop maximises typicality and gives up novelty.
- People judge images they love as human-made (Chen et al., "Beauty Is Human", 2026), so "looks AI" ≈ "don't like it".
- NN/g: trust drops when users notice AI imagery; AI prototyping tools converge on neutral sans + bright accent, with weak hierarchy even when prompts are detailed.
- WebAIM Million 2026: 95.9% of home pages have detectable WCAG failures. Accessibility doesn't happen by default.

## What works (strongest first)
1. **Diverge at the decision layer, keep the build deterministic.** Sampling 3 weighted design themes before coding took repeated runs from 1 distinct option to nearly 3; validated in a production A/B test of 3.39M tasks (Zhang et al., "Creative exploration for vibe design agents", 2026). Asking for candidates with probabilities gives 1.6–2.1× diversity in text (Verbalized Sampling).
2. **Ask before generating.** Experts preferred agents that asked clarifying questions (Sketch2Code, NAACL 2025).
3. **Scaffold the design space.** Generate dimensions first, then options (Luminate, CHI 2024). Giving people design vocabulary widens output (DesignWeaver, CHI 2025). Blend curated references (Misty, CHI 2025). "Many bold, different ideas first" prompting (Meincke et al., 2024).
4. **Ground in real artifacts.** NN/g got the best results from Figma links and mockups.
5. **Ground critique in examples and guidelines.** Few-shot + visual prompting improved AI critique +55% (UICrit), though it's still below human designers (0.48 vs 0.75), and AI feedback gets less useful each iteration (Duan et al., CHI 2024). Guideline-retrieval repair improves adherence (DesignRepair, ICSE 2025). Use AI judges to filter out the bad, not to choose the distinctive; they undervalue "interesting" (MLLM-as-UI-Judge, 2025).
6. **Personal taste beats crowd taste.** Designers agree poorly with each other (α 0.25); personalised preference models beat aggregate ones with 20× less data (DesignPref, 2025). That's why a project DESIGN.md beats generic rules.
7. **Protect human divergence.** Seeing AI images early increases fixation (Wadinambiarachchi et al., CHI 2024). AI help raises individual quality while reducing collective diversity (Doshi & Hauser, *Science Advances* 2024). AI ideas as one varied input among many can *increase* diversity (Ashkinaze et al., 2025).
8. **Profile and penalise overused patterns.** Proven for text (Antislop: some patterns >1,000× overused; ~90% reduction). The UI transfer (detector + lint) is untested but is the logic behind `scripts/detect_tells.py`.

## Practitioner sources this skill draws on
Layr's Intentionality Law (layr.design); Impeccable (impeccable.style); AI Acumen, "AI slop design signs"; Muzli/Nishkarsh Gupta, "7 signs"; UX Collective/Maya Brennan, "How to de-slopify your designs"; Anthropic `frontend-design` SKILL.md; OpenAI frontend guide; Vercel Web Interface Guidelines; Google Stitch DESIGN.md; NN/g AI prototyping studies; Adrian Krebs's Show HN scan (22% of 1,590 sites had 4+ tells); ai-design-tells; uislop; Laith's anti-slop ban list.
