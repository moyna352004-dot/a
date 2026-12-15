---
name: micro-interactions
description: Design purposeful, accessible feedback for controls and state changes.
---

# Micro-interactions

## Inputs
Control purpose, user action, state model, timing constraints, device inputs, accessibility needs, and reduced-motion preference.

## Workflow
1. Identify the user action and the uncertainty or feedback need the interaction should resolve.
2. Define the state machine: idle, hover, focus-visible, pressed, loading, success, disabled, and error as applicable.
3. Specify the trigger, visible response, completion condition, cancellation behavior, and recovery path for each state.
4. Keep feedback immediate; use short durations and consistent easing only when motion adds meaning.
5. Preserve keyboard, touch, and pointer equivalence; never make hover the only way to discover information.
6. Respect prefers-reduced-motion and provide a clear non-motion state change.
7. Prevent layout shift by reserving space for progress, validation, and status messages.
8. Test rapid repeated input, cancellation, slow network, failure, and assistive-technology announcements.
9. Define focus management and ensure status updates are perceivable without interrupting users unnecessarily.
10. Document state transitions, timing/easing tokens, implementation hooks, and acceptance tests.

## Output contract
Interaction state table, trigger/transition diagram, timing/easing tokens, reduced-motion behavior, accessibility notes, and test checklist.

## Quality and safety gate
Do not animate every element or delay important actions. Motion must not be the only carrier of status or meaning, and feedback must not conceal destructive consequences.
