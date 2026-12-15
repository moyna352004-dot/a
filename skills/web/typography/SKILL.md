---
name: typography
description: Select and apply readable, licensed type systems for multilingual interfaces.
---

# Typography

## Inputs
Language scripts, brand, device/viewports, content density, font license, and accessibility requirements.

## Workflow
1. Inventory all scripts, numerals, punctuation, and mixed-language cases.
2. Verify font script coverage, weight availability, file formats, variable axes, and license from authoritative sources.
3. Define display, heading, body, label, data, and code roles.
4. Set responsive size, line-height, weight, letter spacing, and readable line measure.
5. Specify fallback stacks and loading strategy to minimize layout shift.
6. Test long words, Bengali conjuncts/marks, numerals, punctuation, dense tables, and 200% zoom.
7. Check contrast and hierarchy in light/dark themes and forced-colors mode.
8. Document tokens, component examples, and font-subsetting considerations.

## Output contract
Verified font stack/license notes, script coverage, semantic type scale, fallback/loading plan, examples, and readability findings.

## Quality and safety gate
Do not use fonts without appropriate script coverage or license. Do not claim readability from a font name alone; inspect rendered text at realistic sizes.
