---
name: design-typography-system
description: Define a brand-aligned, multilingual typography system for product interfaces and design systems.
---

# Design Typography System

## Inputs
Brand personality, supported languages/scripts, product surfaces, font licensing constraints, accessibility needs, and existing components.

## Workflow
1. Inventory required scripts, including mixed-script and numeral use cases.
2. Verify font availability, script coverage, weights, variable axes, file formats, and license from authoritative metadata.
3. Assign semantic roles for display, headings, body, labels, data, and code.
4. Define a responsive type scale with size, line-height, weight, letter spacing, and maximum measure.
5. Specify fallback stacks, font-display behavior, and layout-shift mitigation.
6. Test punctuation, Bengali/Latin mixed text, numerals, long labels, dense mobile screens, and user zoom.
7. Check hierarchy and readability in light/dark themes and high-contrast settings.
8. Publish tokens, examples, and implementation notes.

## Output contract
Font families and licensing caveats, script coverage, semantic type roles, responsive scale, fallback stack, sample usage, and readability findings.

## Quality and safety gate
Use fonts with verified script coverage and permitted licensing. Do not claim readability or accessibility compliance without testing rendered combinations at realistic sizes.
