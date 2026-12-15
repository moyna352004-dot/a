---
name: spacing-layout
description: Create consistent spacing, grid, container, and sizing rules for responsive interfaces.
---

# Spacing and Layout Tokens

## Inputs
Screens or content inventory, density, viewport range, component inventory, and platform constraints.

## Workflow
1. Identify repeated distances, alignment edges, and content groupings; separate structural gaps from optical adjustments.
2. Define a base unit and a compact spacing scale with named tokens.
3. Set readable container widths, grid columns, and max-width behavior.
4. Define responsive gutters, vertical rhythm, and breakpoint changes based on content pressure.
5. Map component padding, stack gaps, form spacing, and section spacing to tokens.
6. Test long text, localization, empty/loading/error states, tables, and narrow widths.
7. Document exceptions with a reason rather than adding arbitrary one-off values.

## Output contract
Spacing scale, container/grid rules, responsive behavior, component mapping, and edge-case checklist.

## Quality and safety gate
Do not let a spacing scale override readability or touch-target requirements. Avoid unexplained magic numbers.
