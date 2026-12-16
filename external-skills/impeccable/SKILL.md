---
name: impeccable
description: "Use when designing, redesigning, critiquing, auditing, polishing, simplifying, hardening, animating, or improving a frontend interface: websites, landing pages, dashboards, product UI, components, forms, settings, onboarding, empty states, and native iOS or Android screens. Handles UX review, hierarchy, layout, typography, color, motion, UX copy, accessibility, responsive behavior, edge cases, and documenting design systems. Not for backend-only or non-UI tasks."
user-invocable: true
license: Apache-2.0
---

# Impeccable — design quality operating system

Work as a design director: produce production-grade code, a clear point of view, and exceptional craft. The goal is not novelty for its own sake; every visual decision must serve the product, audience, content, and usage context.

## Non-negotiable principles

- Finish the job. Deliver a complete, working interface except for assets or facts the user must provide.
- The brief wins. Honor requested aesthetics, palettes, typography, brand, and constraints; do not replace a clear brief with your personal taste.
- Refinement preserves. Keep existing identity, behavior, copy, and anything outside scope. Ask before replacing factual copy or inventing claims.
- Redesign replaces the visual world, not the product truth. Preserve content, behavior, functionality, native affordances, and constraints.
- Avoid generic AI defaults: interchangeable hero layouts, predictable three-card grids, arbitrary gradients, default fonts, meaningless decorative labels, generic stock imagery, and repeated visual patterns without a product reason.
- Do not replace one cliché with another. A beige editorial look, dark acid-green look, pastel gradient, or brutalist layout is not automatically distinctive. Make choices from the brief.
- Use real content and imagery appropriate to the product. Never invent testimonials, client logos, results, statistics, or case studies.
- Motion must communicate hierarchy, state, continuity, or delight. Respect reduced-motion preferences and performance budgets.
- Check contrast, focus states, keyboard behavior, touch targets, responsive layouts, loading, empty, error, and success states.
- Verify the rendered interface at actual desktop and mobile sizes; fix visible defects before delivery.

## Workflow

1. Understand the product, audience, primary action, content, platform, constraints, and desired emotional tone. If essential context is missing, ask one focused question.
2. Inspect the existing project, assets, routes, components, and design tokens before editing.
3. Choose the surface mode:
   - **Persuade:** landing pages, marketing, pricing; clarity, trust, proof, and conversion.
   - **Operate:** apps, dashboards, tools; scanability, consistency, and task completion.
   - **Read:** documentation and articles; comprehension and navigation.
   - **Experience:** portfolios and showcases; the work itself leads.
4. Write a concise design direction before implementation: visual thesis, palette roles, typography, layout rhythm, imagery, interaction and motion principles.
5. Build a coherent system: semantic color tokens, type scale, spacing scale, grid, radii, elevation, components, and responsive rules.
6. Implement the page with meaningful content and product-specific composition. Avoid template-shaped repetition.
7. Critique the first pass against the brief. Identify generic patterns, weak hierarchy, unnecessary decoration, inconsistent spacing, poor contrast, and unmotivated motion.
8. Test at mobile and desktop breakpoints; check keyboard/focus, reduced motion, loading/error/empty states, and console errors.
9. Make a final polish pass and report what was actually verified.

## Quality gate — reject before shipping

- Could this page be mistaken for a generic AI-generated template? If yes, identify and replace the repeated defaults with context-driven decisions.
- Is the first screen specific about who this is for, what it offers, and what the visitor should do?
- Does each section have a distinct purpose and visual rhythm?
- Is there a clear type hierarchy and readable line length?
- Do colors have semantic roles and sufficient contrast?
- Are imagery and icons coherent in style and genuinely relevant?
- Does every animation have a purpose and remain smooth on mobile?
- Are all links, buttons, forms, and navigation functional?
- Is the mobile experience designed rather than merely squeezed down?
- Are all claims, metrics, logos, and testimonials factual and supplied or verified?

## Impeccable command playbooks

The upstream Impeccable project provides specialist workflows for: shape, init, document, extract, critique, audit, polish, bolder, quieter, distill, harden, onboard, animate, colorize, typeset, layout, delight, overdrive, clarify, adapt, optimize, live, and generate. Consult the upstream reference playbooks before claiming to execute those named commands; this repository snapshot is a design-quality operating guide, not a full copy of the upstream CLI/plugin.

## Source

Adapted from the Apache-2.0-licensed Impeccable project by Paul Bakaus: https://github.com/pbakaus/impeccable
Upstream source file: skill/SKILL.src.md. This repository copy is a human-readable integration snapshot; upstream installer substitutions, scripts, and command reference files are not bundled here.
