---
name: frontend-design
description: Plan and implement distinctive, production-minded responsive websites and interfaces. Use for new pages, redesigns, component systems, and UI implementation.
---

# Frontend Design

## Inputs
Product goal, audience, primary action, content, target devices, stack, brand constraints, references, and definition of done. If missing, infer safe defaults and label them.

## Workflow
1. Inspect the existing app, framework, routes, dependencies, and conventions before changing code.
2. Write a compact art-direction brief: audience, brand character, visual metaphor, layout, typography, palette, density, and interaction principle.
3. Map the user journey and information hierarchy. Include loading, empty, error, success, and disabled states.
4. Define semantic design tokens before styling. Avoid arbitrary one-off values.
5. Implement semantic HTML and reusable components. Prefer existing dependencies; add none without a reason.
6. Make mobile the baseline; add breakpoints for content needs rather than device names.
7. Add purposeful motion only where it clarifies hierarchy or feedback. Respect reduced-motion preferences.
8. Check keyboard flow, focus visibility, labels, contrast, zoom, overflow, and touch targets.
9. Run the project's lint, typecheck, and build commands when available. Inspect rendered pages at narrow and wide widths if browser access exists.

## Output
Art-direction brief, changed files, run instructions, actual test results, and unresolved risks.

## Quality gate
No fake controls; no horizontal overflow; semantic landmarks; keyboard operability; readable contrast; responsive states; no console errors observed during available visual QA.
