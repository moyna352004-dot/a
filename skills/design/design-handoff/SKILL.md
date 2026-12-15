---
name: design-handoff
description: Deliver actionable design specifications developers can implement consistently.
---

# Design-to-Development Handoff

## Inputs
Approved screens, design files, token system, component inventory, target platforms, assets, and known constraints.

## Workflow
1. Identify the exact screens, flows, and component states included in the handoff; list exclusions.
2. Document layout grids, container widths, spacing, alignment, breakpoints, and responsive behavior.
3. Specify typography, color, spacing, radius, border, shadow, and motion tokens using implementation-ready names.
4. Inventory components and variants; define props, sizes, states, validation, and interaction behavior.
5. Describe loading, empty, error, success, disabled, hover, focus, and selected states where relevant.
6. Record asset names, dimensions, formats, export scales, alt-text needs, and licensing/ownership status.
7. Add accessibility notes for semantics, keyboard behavior, focus, contrast, reduced motion, and content language.
8. Link important design decisions to acceptance criteria and suggested implementation tests.
9. Flag unresolved questions, platform differences, and areas where developers must not infer behavior.
10. Review the handoff with implementation owners and update it when the source design changes.

## Output contract
Developer-ready handoff with screen inventory, responsive rules, token references, component/state matrix, interaction notes, asset manifest, accessibility requirements, open questions, and QA acceptance checklist.

## Quality and safety gate
Avoid ambiguous descriptions such as "make it modern". Do not mark a handoff complete while critical states, assets, or responsive behavior remain unspecified.
