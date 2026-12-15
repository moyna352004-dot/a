---
name: gradients-surfaces
description: Design coherent, accessible gradients, overlays, textures, and elevation effects.
---

# Gradients and Surfaces

## Inputs
Brand palette with semantic roles, surface hierarchy, content and imagery, target browsers, performance budget, and light/dark requirements.

## Workflow
1. Map canvas, base surface, raised surface, overlay, and interactive surface before adding effects.
2. Decide whether an effect communicates depth, grouping, focus, or state; remove effects that add decoration without purpose.
3. Use gradients with documented direction, stop positions, opacity, and fallback color.
4. Check foreground contrast over the weakest part of every gradient, including hover and focus states.
5. Prefer CSS gradients and restrained shadows; avoid large animated filters and expensive backdrop blur on mobile.
6. Define flat-color and reduced-transparency fallbacks for unsupported or constrained contexts.
7. Verify light/dark themes, forced-colors/high-contrast mode, image overlays, text selection, and focus indicators.
8. Check layering, stacking contexts, border visibility, and surface separation at representative viewports.
9. Document tokens, CSS recipes, component usage, and exceptions so effects remain consistent.
10. Inspect rendered screens and record any untested combinations or performance concerns.

## Output contract
Surface hierarchy, CSS/token recipes, gradient parameters, fallback behavior, contrast checks, performance risks, component examples, and unresolved rendered-verification items.

## Quality and safety gate
Do not use glass effects as a substitute for hierarchy. Never claim contrast compliance from color samples alone; verify actual foreground/background combinations and rendered states.
