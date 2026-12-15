---
name: visual-audit
description: Critique and improve interface consistency, hierarchy, usability, accessibility, and visual polish using rendered evidence.
---

# Visual Audit

## Inputs
Rendered screens/routes, user goals, viewport targets, realistic content, design constraints, and before/after artifacts when available.

## Workflow
1. Confirm which screens, routes, states, and viewport sizes are actually available; label missing evidence.
2. Inspect hierarchy, alignment, spacing, typography, contrast, density, consistency, and content fit.
3. Check loading, empty, error, success, disabled, and permission-denied states where relevant.
4. Review keyboard order, focus visibility, labels, zoom, reduced motion, and non-color status cues.
5. Rank findings by user impact, severity, confidence, and scope; attach screenshot/route evidence.
6. Propose a coherent design direction before isolated cosmetic tweaks.
7. Compare before/after at narrow and wide widths and retest affected states.
8. Separate verified fixes from recommendations and untested assumptions.

## Output contract
Ranked findings with evidence, severity/confidence, recommended fixes, and post-change verification status.

## Quality and safety gate
Do not claim to inspect screens or routes that were not actually available. A single screenshot cannot prove every interaction or viewport works.
