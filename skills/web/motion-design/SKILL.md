---
name: motion-design
description: Design and implement purposeful web motion, scroll choreography, micro-interactions, and motion graphics.
---

# Motion Design

## Inputs
Interaction purpose, storyboard/timing, framework/library, target devices, performance budget, and reduced-motion needs.

## Workflow
1. Define whether motion communicates state, hierarchy, continuity, emphasis, or narrative.
2. Write a deterministic timing map with trigger, duration, delay, easing, and interruption behavior.
3. Use CSS for simple transitions; use a library only when orchestration justifies the dependency.
4. Prefer transform/opacity; avoid layout-thrashing animation and unnecessary continuous loops.
5. Keep scroll interactions interruptible and preserve native reading/navigation.
6. Provide a meaningful reduced-motion path, not just a disabled animation with missing information.
7. Test keyboard, touch, low-powered devices, viewport changes, and rapid/reversed input.
8. Inspect actual rendered behavior and measure performance where available.

## Output contract
Motion rationale, deterministic timeline, implementation notes, performance considerations, reduced-motion fallback, and QA status.

## Quality and safety gate
Do not claim unrendered animation is verified. Never trap scrolling or block reading.
