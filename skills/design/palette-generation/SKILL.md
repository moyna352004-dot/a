---
name: palette-generation
description: Create balanced, accessible color palettes with functional semantic roles.
---

# Palette Generation

## Inputs
Brand direction, audience, product context, supported languages, cultural context, light/dark requirements, and accessibility target.

## Workflow
1. Choose a palette strategy from the product's content and brand personality, not isolated swatches.
2. Define primary, secondary, accent, neutral, and semantic status families with explicit intended uses.
3. Assign semantic roles: canvas, surface, raised surface, text, muted text, border, focus ring, primary action, and destructive action.
4. Define light and dark mappings independently; do not mechanically invert values.
5. Calculate text contrast using relative luminance and the applicable WCAG threshold; record each exact pair and ratio.
6. Test component combinations, disabled/focus states, color-vision simulation, and non-color status cues.
7. Deliver tokens in the target format with examples and migration notes.

## Output contract
HEX values, semantic roles, rationale, light/dark mappings, contrast calculations, token implementation, and combinations requiring rendered verification.

## Quality and safety gate
Do not encode status by color alone. Distinguish normal text (4.5:1), large text (3:1), and non-text UI boundaries/indicators (3:1) where WCAG 2.2 AA applies. Palette review alone is not a complete accessibility audit.
