---
name: motion-design
description: Design and implement purposeful web motion, scroll choreography, micro-interactions, and motion graphics.
---

# Motion Design

## Inputs
Interaction purpose, storyboard/timing, framework, motion library, device targets, and reduced-motion needs.

## Workflow
1. Define whether motion communicates state, hierarchy, continuity, emphasis, or narrative. 2. Write a timing map with duration, delay, easing, and trigger. 3. Use CSS for simple transitions; use a library only when orchestration justifies it. 4. Prefer transform and opacity for performance. 5. Keep scroll interactions interruptible. 6. Provide reduced-motion behavior. 7. Test mobile, keyboard, and low-powered devices. 8. Inspect the actual rendered result.

## Output contract
Motion rationale, timeline, implementation notes, performance considerations, and QA status.

## Quality and safety gate
Do not claim unrendered animation is verified. Never trap scrolling or block reading.
