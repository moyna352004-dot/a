---
name: contrast
description: Evaluate text and UI contrast and recommend accessible corrections.
---

# Contrast and Readability

## Inputs
Foreground/background color values, opacity, font size/weight, UI context, state, and target accessibility standard.

## Workflow
1. Inventory text, icons, borders, focus indicators, controls, charts, and other non-text information that relies on contrast.
2. Record actual foreground/background colors including opacity, overlays, gradients, and images; do not estimate from a compressed screenshot when exact values are available.
3. Calculate contrast ratios with a reliable method and retain the input colors and calculation result.
4. Compare text against applicable thresholds: normal text generally requires 4.5:1 for WCAG AA; large text generally requires 3:1. Relevant non-text UI components and graphical objects generally require 3:1.
5. Check normal, hover, focus, pressed, selected, disabled, error, and dark-theme states separately. Do not assume disabled styling makes other states compliant.
6. Recommend the smallest change that preserves the intended hierarchy, then recalculate the exact revised combination.
7. Check non-color cues, focus visibility, text over imagery, and adjacent colors that may create visual ambiguity.
8. Re-test the rendered interface at representative viewports and with real component states; record any untested combinations.

## Output contract
Contrast audit table with element/state, foreground/background values, ratio, applicable threshold, PASS/FAIL, proposed replacement values, and retest status.

## Quality and safety gate
Do not claim full accessibility compliance from contrast alone. State which WCAG criterion and scope were checked; do not claim a pass when exact colors or rendered states were unavailable.
