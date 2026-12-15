---
name: spacing-layout
description: Create consistent spacing, grid, container, and sizing rules for responsive interfaces.
---

# Spacing and Layout Tokens

## Inputs
Screens or content inventory, density, viewport range, component inventory, reading direction, and platform constraints.

## Workflow
1. Identify repeated distances, alignment edges, and content groupings; separate structural gaps from optical adjustments.
2. Define a base unit and a compact spacing scale with named tokens for inline, stack, section, and page-level gaps.
3. Set readable container widths, grid columns, gutters, and max-width behavior for each major layout family.
4. Define responsive gutters, vertical rhythm, and breakpoint changes based on content pressure rather than device labels.
5. Map component padding, stack gaps, form spacing, card spacing, and section spacing to semantic tokens.
6. Specify sizing rules for fixed, fluid, intrinsic, and minimum/maximum dimensions; avoid unnecessary fixed heights.
7. Test long text, localization, right-to-left content, empty/loading/error states, tables, and narrow widths.
8. Check touch target size, focus visibility, alignment consistency, and text readability at zoom.
9. Document exceptions with a reason rather than adding arbitrary one-off values.
10. Validate the system on representative screens and record deviations that should become shared tokens.

## Output contract
Spacing scale, token names, container/grid rules, responsive behavior, component mapping, exception list, and edge-case verification checklist.

## Quality and safety gate
Do not let a spacing scale override readability or touch-target requirements. Avoid unexplained magic numbers and fixed heights that clip localized or user-generated content.
