---
name: design-system-implementation
description: Turn a visual language into reusable semantic tokens, components, and documented states.
---

# Design System Implementation

## Inputs
Brand brief, app routes, framework/version, existing styles, component inventory, and accessibility target.

## Workflow
1. Audit existing styles/components and identify repeated patterns before abstracting.
2. Define semantic color, typography, spacing, sizing, radius, elevation, and motion tokens.
3. Map tokens to component variants and states: default, hover, focus, active, disabled, loading, and error.
4. Implement accessible primitives before higher-level compositions.
5. Migrate repeated patterns incrementally; preserve compatibility and avoid unrelated rewrites.
6. Validate token usage, contrast, responsive behavior, and state consistency across routes.
7. Document component APIs, examples, anti-patterns, and deprecation/migration notes.
8. Add visual regression or component checks where the environment supports them.

## Output contract
Token map, component inventory/API, usage examples, migration plan, and verification results.

## Quality and safety gate
Avoid premature abstraction and one-off token proliferation. Do not claim visual consistency without inspecting actual components/screens.
