---
name: gradients-surfaces
description: Design coherent, accessible gradients, overlays, textures, and elevation effects.
---

# Gradients and Surfaces

## Inputs
Brand palette with semantic roles, surface hierarchy, content and imagery, target browsers, performance budget, and light/dark requirements.

## Workflow
1. Map canvas, base surface, raised surface, overlay, and interactive surface before adding effects.
2. Use gradients only to communicate depth, grouping, or focus; define direction, stop positions, and fallback color.
3. Check foreground contrast over the weakest part of every gradient, including hover and focus states.
4. Prefer CSS gradients and restrained shadows; avoid large animated filters and expensive backdrop blur on mobile.
5. Define flat-color and reduced-transparency fallbacks for unsupported or constrained contexts.
6. Verify light and dark themes, forced-colors/high-contrast mode, image overlays, and text selection.
7. Document tokens and component usage so effects remain consistent.

## Output contract
Surface hierarchy, CSS/token recipes, fallback behavior, contrast checks, performance risks, and unresolved rendered-verification items.

## Quality and safety gate
Do not use glass effects as a substitute for hierarchy. Never claim contrast compliance from color samples alone; verify actual foreground/background combinations.
