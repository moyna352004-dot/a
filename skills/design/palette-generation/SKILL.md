---
name: palette-generation
description: Create balanced, accessible color systems with semantic roles and verified contrast.
---

# Palette Generation

## Inputs
Brand direction, audience, product content, supported scripts, cultural context, theme modes, component states, and accessibility target.

## Workflow
1. Derive the palette from brand meaning and content context, not isolated swatches or trend colors.
2. Define primary, secondary, accent, neutral, and semantic status families with clear roles.
3. Assign semantic roles for canvas, surface, elevated surface, text, muted text, border, focus, actions, and status.
4. Build light/dark mappings independently; preserve hierarchy rather than mechanically inverting colors.
5. Calculate relative-luminance contrast for each real foreground/background pair and record exact ratios.
6. Check normal text (4.5:1), large text (3:1), and relevant non-text UI boundaries/indicators (3:1) where WCAG 2.2 AA applies.
7. Test hover, focus-visible, pressed, disabled, selected, error, chart, image-overlay, and gradient combinations.
8. Add icons/labels so status never depends on color alone; provide distinctions that remain clear for common color-vision differences.
9. Verify color tokens in representative components, both themes, and localized content.
10. Deliver tokens, sample components, rationale, contrast table, and pairs that still need rendered verification.

## External palette intelligence
- Search `external-skills/ui-ux-pro-max/data/colors.csv`, `products.csv`, `styles.csv`, and `typography.csv` using its `scripts/search.py` workflow. Its upstream skill documents 194 product palettes, 80 styles and 74 font pairings; use the local catalog to shortlist, then validate actual contrast.
- Read `external-skills/anthropic/theme-factory/SKILL.md` for its curated theme approach.
- Do not copy a palette blindly: adapt it to the brand, content, image system and audience, then map values to semantic tokens.

## Output contract
HEX tokens, semantic roles, rationale, light/dark maps, contrast table, token implementation, representative examples, and verification gaps.

## Quality and safety gate
Do not encode status by color alone. Palette review is not a complete accessibility audit; rendered components and focus states still require testing.
