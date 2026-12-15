---
name: design-typography-system
description: Define a brand-aligned, multilingual typography system for product interfaces and design systems.
---

# Design Typography System

## Inputs
Brand personality, supported languages/scripts, product surfaces, font licensing constraints, accessibility needs, existing components, and performance budget.

## Workflow
1. Inventory required scripts, including mixed-script, numeral, punctuation, and user-generated text cases.
2. Verify font availability, script coverage, weights, variable axes, file formats, and license from authoritative metadata.
3. Assign semantic roles for display, headings, body, labels, data, captions, and code.
4. Define a responsive type scale with size, line-height, weight, letter spacing, and maximum measure for each role.
5. Specify fallback stacks, font-display behavior, preload strategy, and layout-shift mitigation.
6. Test punctuation, Bengali/Latin mixed text, conjuncts/marks, numerals, long labels, dense mobile screens, and user zoom.
7. Check hierarchy and readability in light/dark themes, high-contrast settings, and forced-colors mode.
8. Verify font weights and styles used by buttons, forms, navigation, tables, and error messages.
9. Publish tokens, sample usage, license/provenance notes, and font-subsetting recommendations.
10. Inspect rendered samples at realistic sizes and record missing-glyph or fallback defects.

## Output contract
Font families and licensing caveats, script coverage, semantic type roles, responsive scale, fallback/loading stack, token definitions, sample usage, and readability findings.

## Quality and safety gate
Use fonts with verified script coverage and permitted licensing. Do not claim readability or accessibility compliance without testing rendered combinations at realistic sizes and with fallback fonts.
