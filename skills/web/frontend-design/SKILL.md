---
name: frontend-design
description: Create distinctive, fast, accessible, responsive websites and interfaces from real user needs.
---

# Frontend Design

## Inputs
Product goal, audience, primary action, content, target devices, stack/version, brand constraints, existing code, and definition of done.

## Workflow
1. Inspect the existing app, framework, routes, dependencies, design tokens, and conventions before implementation.
2. Write an art-direction brief: audience, promise, visual metaphor, layout, typography, palette, density, and interaction.
3. Map primary journeys and loading, empty, error, success, disabled, permission, and recovery states.
4. Define semantic tokens and content hierarchy before styling individual components.
5. Implement semantic HTML and reusable components; avoid fake controls and decorative-only functionality.
6. Make mobile the baseline and add content-driven breakpoints; handle zoom, long text, and localization.
7. Add purposeful motion with reduced-motion and keyboard-equivalent behavior.
8. Check labels, focus, contrast, overflow, touch targets, and screen-reader status updates.
9. Run available lint/typecheck/build/tests and inspect actual rendered views at representative widths.
10. Report changed files, exact commands/results, responsive/accessibility findings, and unresolved risks.

## External design intelligence
- Read `external-skills/anthropic/frontend-design/SKILL.md` before designing a new site: establish a brief-specific visual point of view, then critique the plan for generic defaults before coding.
- Use `external-skills/ui-ux-pro-max/SKILL.md` and its local data/scripts to search style, product palette, typography, landing-page, UX, motion and stack guidance. Prefer evidence-based palette/type choices over a generic purple gradient.
- Use `external-skills/anthropic/theme-factory/SKILL.md` when a coherent preset theme is useful.
- Review the result against the linked Vercel Web Interface Guidelines in `docs/agency-webcraft/SOURCE-MANIFEST.md`.

## Output contract
Art-direction brief, implementation summary, changed files, run instructions, exact test results, rendered verification matrix, and unresolved risks.

## Quality and safety gate
No fake controls, horizontal overflow, inaccessible interaction, or unverified QA claims. Preserve existing behavior and avoid unrelated rewrites.
