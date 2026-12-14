---
name: palette-generation
description: Create balanced color palettes with functional semantic roles.
---

# Palette Generation

## Inputs
Brand direction, audience, product context, cultural and language context, light/dark requirements, and accessibility target.

## Workflow
1. Choose a palette strategy that fits the brand personality and the product's content rather than selecting colors in isolation.
2. Define primary, secondary, accent, neutral, and semantic status colors with clear intended uses.
3. Assign semantic roles such as canvas, surface, elevated surface, text, muted text, border, focus ring, primary action, and destructive action.
4. Set value contrast between adjacent surfaces and foreground text; do not rely on hue difference alone.
5. Generate coordinated light and dark role mappings and define how colors behave in hover, active, disabled, and focus states.
6. Check text and UI contrast against the applicable WCAG criteria and include non-color cues for status.
7. Test color-blind distinguishability and real component combinations, not only isolated swatches.
8. Deliver design tokens in the target format (CSS variables, JSON, or theme config) with examples and usage guidance.

## Output contract
Provide HEX values, semantic role names, rationale, light/dark mappings, contrast results, token implementation, and any combinations that still need rendered verification.

## Quality and safety gate
Do not use color alone to encode status or meaning. Do not claim full accessibility from palette review alone; verify actual rendered combinations.
