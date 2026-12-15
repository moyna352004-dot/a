---
name: palette-generation
description: Create balanced, accessible color systems with semantic roles and verified contrast.
---

# Palette Generation

## Inputs
Brand direction, audience, product content, supported scripts, cultural context, theme modes, and accessibility target.

## Workflow
1. Derive the palette from brand meaning and content context, not isolated swatches.
2. Define primary, secondary, accent, neutral, and semantic status families.
3. Assign semantic roles for canvas, surface, text, muted text, border, focus, actions, and status.
4. Build light/dark mappings independently; preserve hierarchy rather than mechanically inverting colors.
5. Calculate relative-luminance contrast for each real foreground/background pair and record ratios.
6. Check normal text (4.5:1), large text (3:1), and non-text UI boundaries/indicators (3:1) where WCAG 2.2 AA applies.
7. Test hover, focus, disabled, selected, error, chart, and overlay combinations.
8. Add icons/labels so status never depends on color alone; provide color-vision-safe distinctions.
9. Deliver tokens, sample components, rationale, and pairs needing rendered verification.

## Output contract
HEX tokens, semantic roles, rationale, light/dark maps, contrast table, token implementation, and verification gaps.

## Quality and safety gate
Do not encode status by color alone. Palette review is not a complete accessibility audit; rendered components still require testing.
