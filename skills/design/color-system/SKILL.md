---
name: color-system
description: Create accessible brand palettes, semantic design tokens, and coherent light/dark themes.
---

# Color System

## Inputs
Brand direction, audience, product surfaces, content languages, existing tokens, platform constraints, and accessibility requirements.

## Workflow
1. Establish brand personality, audience context, and the environments in which colors will be used.
2. Choose a palette strategy using hue, value, chroma, temperature, and cultural context; explain the rationale.
3. Define primitive scales and semantic roles for canvas, surfaces, elevated surfaces, text, muted text, borders, primary, secondary, accent, and status feedback.
4. Assign role-based light and dark mappings. Do not mechanically invert colors; preserve hierarchy and meaning.
5. Define interaction-state colors for hover, focus, pressed, selected, disabled, success, warning, and error.
6. Check text and non-text contrast for actual foreground/background pairs, including overlays and component states.
7. Add non-color cues for statuses and actions; ensure color is not the only way to communicate meaning.
8. Select typography with script coverage and verified licensing; define spacing, radius, elevation, and component-state relationships where the system requires them.
9. Publish tokens in a consistent naming format and show representative component examples.
10. Review the palette in realistic screens, data visualizations, imagery, and localized content before handoff.

## Output contract
Palette with HEX values and semantic labels, primitive/semantic token map, light/dark theme table, typography and spacing rules, contrast findings, state examples, rationale, and implementation notes.

## Quality and safety gate
Do not claim full accessibility from palette review alone. Verify actual rendered combinations, focus states, and non-text cues. Do not use unlicensed fonts or assume colors have the same meaning in every cultural context.
