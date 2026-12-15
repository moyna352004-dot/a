---
name: component-tokens
description: Specify reusable tokens for component variants and interaction states.
---

# Component Tokens

## Inputs
Component library, brand/design tokens, supported platforms, component inventory, theme modes, and interaction states.

## Workflow
1. Inventory component families and the variants that are genuinely needed. Separate primitives from semantic component tokens.
2. Define a consistent naming scheme for color, typography, spacing, sizing, radius, border, shadow/elevation, opacity, and motion.
3. Map primitive values to semantic aliases so components depend on purpose-based tokens rather than arbitrary raw values.
4. Specify component variants and sizes with clear rules for when each variant is appropriate.
5. Define hover, focus-visible, pressed, selected, disabled, loading, success, and error states where relevant.
6. Map tokens to implementation variables and document fallback values and theme overrides.
7. Check contrast and non-color state cues across light/dark themes and supported backgrounds.
8. Identify redundant or conflicting tokens and consolidate them without breaking existing consumers.
9. Provide examples for representative components and explain how teams should add a new token or variant.
10. Validate naming, references, missing values, and unintended one-off values before handoff.

## Output contract
Token taxonomy, naming rules, primitive/semantic mapping, component-state matrix, theme mapping, implementation examples, migration notes, and validation checklist.

## Quality and safety gate
Avoid creating a new token or variant for every isolated screen. Do not silently rename tokens used in production; provide a migration map and preserve compatibility until consumers are updated.
