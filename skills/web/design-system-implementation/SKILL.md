---
name: design-system-implementation
description: Turn a visual language into reusable semantic tokens, components, and documented states.
---

# Design System Implementation

## Inputs
Brand brief, app routes, framework/version, existing styles, component inventory, design tokens, accessibility target, and migration constraints.

## Workflow
1. Audit existing styles/components and identify repeated patterns before abstracting.
2. Define semantic color, typography, spacing, sizing, radius, elevation, border, and motion tokens.
3. Map tokens to component variants and states: default, hover, focus-visible, active, selected, disabled, loading, success, and error.
4. Implement accessible primitives before higher-level compositions; define semantics, keyboard behavior, and focus management.
5. Establish component APIs, variants, slots, and composition rules with representative examples.
6. Migrate repeated patterns incrementally; preserve compatibility and avoid unrelated rewrites.
7. Validate token usage, contrast, responsive behavior, and state consistency across routes and themes.
8. Add component/visual regression checks where the environment supports them; record untested routes.
9. Document anti-patterns, deprecation policy, migration notes, and how new components should be proposed.
10. Review adoption and remove obsolete styles only after confirming there are no remaining consumers.

## Output contract
Token map, component inventory/API, state matrix, usage examples, accessibility rules, migration plan, and verification results.

## Quality and safety gate
Avoid premature abstraction and one-off token proliferation. Do not claim visual consistency without inspecting actual components/screens. Preserve existing behavior during incremental migration.
