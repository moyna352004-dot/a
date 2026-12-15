---
name: micro-interactions
description: Design purposeful, accessible feedback for controls and state changes.
---

# Micro-interactions

## Inputs
Control purpose, user action, state model, timing constraints, device inputs, and reduced-motion preference.

## Workflow
1. Identify the user action and the feedback needed to confirm it.
2. Define idle, hover, focus-visible, pressed, loading, success, disabled, and error states as applicable.
3. Keep feedback immediate; use short durations and consistent easing only when motion adds meaning.
4. Preserve keyboard and touch equivalence; never make hover the only way to discover information.
5. Respect prefers-reduced-motion and provide a non-motion state change.
6. Prevent layout shift; reserve space for progress, validation, and status messages.
7. Test rapid repeated input, cancellation, slow network, and assistive-technology announcements.
8. Document state transitions and implementation hooks.

## Output contract
Interaction state table, timing/easing tokens, reduced-motion behavior, accessibility notes, and test checklist.

## Quality and safety gate
Do not animate every element or delay important actions. Motion must not be the only carrier of status or meaning.
