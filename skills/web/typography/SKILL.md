---
name: typography
description: Select and apply readable, licensed type systems for multilingual interfaces.
---

# Typography

## Inputs
Language scripts, brand, device/viewports, content density, font license, existing assets, and accessibility requirements.

## Workflow
1. Inventory all scripts, numerals, punctuation, mixed-language cases, and user-generated text.
2. Verify font script coverage, weight availability, file formats, variable axes, and license from authoritative sources.
3. Define semantic roles for display, heading, body, label, data, caption, and code text.
4. Set a responsive type scale with size, line-height, weight, letter spacing, and readable line measure.
5. Specify fallback stacks and loading strategy to minimize layout shift and missing glyphs.
6. Test long words, Bengali conjuncts/marks, numerals, punctuation, dense tables, mixed scripts, and 200% zoom.
7. Check contrast and hierarchy in light/dark themes, forced-colors mode, and different font weights.
8. Verify component states such as buttons, forms, errors, navigation, and data labels.
9. Document token names, font licensing/provenance, fallback behavior, and font-subsetting considerations.
10. Review rendered examples on narrow and wide viewports before handoff.

## Output contract
Verified font stack/license notes, script coverage, semantic type scale, fallback/loading plan, token mapping, examples, and readability findings.

## Quality and safety gate
Do not use fonts without appropriate script coverage or license. Do not claim readability from a font name alone; inspect rendered text at realistic sizes and preserve legibility when fallback fonts load.
