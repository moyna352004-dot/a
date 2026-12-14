---
name: design-typography-system
description: Define a brand-aligned typography system for product interfaces and design systems.
---

# Design Typography System

## Inputs
Brand personality, supported languages/scripts, product surfaces, font licensing constraints, accessibility needs, and existing components.

## Workflow
1. Inventory scripts and languages the product must support.
2. Verify font availability, weights, variable axes, file formats, and license.
3. Assign type roles for display, headings, body, labels, data, and code.
4. Define a responsive type scale with line heights, weights, letter spacing, and maximum text measure.
5. Specify fallback stacks and loading behavior to avoid layout shifts.
6. Test numerals, punctuation, mixed-script content, long labels, and dense mobile screens.
7. Check hierarchy and readability in both light and dark themes.
8. Publish tokens and component examples for implementation.

## Output contract
Font families and licensing notes, semantic type roles, responsive scale, fallback stack, sample usage, and readability findings.

## Quality and safety gate
Use fonts with verified script coverage and permitted licensing. Do not claim readability or accessibility compliance without testing actual rendered combinations.
