---
name: visual-audit
description: Critique and improve interface consistency, hierarchy, usability, accessibility, and visual polish using rendered evidence.
---

# Visual Audit

## Inputs
Rendered screens/routes, user goals, viewport targets, realistic content, design constraints, browser/device context, and before/after artifacts when available.

## Workflow
1. Confirm which screens, routes, states, and viewport sizes are actually available; label missing evidence.
2. Inspect hierarchy, alignment, spacing, typography, contrast, density, consistency, and content fit.
3. Check loading, empty, error, success, disabled, permission-denied, and long-content states where relevant.
4. Review keyboard order, focus visibility, labels, zoom, reduced motion, and non-color status cues.
5. Check responsive behavior, text wrapping, overflow, image crops, and touch target sizes.
6. Rank findings by user impact, severity, confidence, and scope; attach screenshot/route/state evidence.
7. Propose a coherent design direction before isolated cosmetic tweaks; explain the principle behind related fixes.
8. Compare before/after at narrow and wide widths and retest affected states.
9. Separate verified fixes from recommendations, assumptions, and untested paths.
10. Provide a prioritized action list with acceptance checks for each correction.

## Output contract
Ranked findings with evidence, severity/confidence, affected route/state/viewport, recommended fixes, and post-change verification status.

## Quality and safety gate
Do not claim to inspect screens or routes that were not actually available. A single screenshot cannot prove every interaction, state, or viewport works.
