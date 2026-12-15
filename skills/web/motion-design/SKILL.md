---
name: motion-design
description: Design and implement purposeful web motion, scroll choreography, micro-interactions, and motion graphics.
---

# Motion Design

## Inputs
Interaction purpose, storyboard/timing, framework/library, target devices, performance budget, input methods, and reduced-motion needs.

## Workflow
1. Define whether motion communicates state, hierarchy, continuity, emphasis, feedback, or narrative.
2. Write a deterministic timing map with trigger, duration, delay, easing, sequencing, and interruption behavior.
3. Use CSS for simple transitions; use a library only when orchestration justifies the dependency.
4. Prefer transform/opacity; avoid layout-thrashing animation, excessive blur, and unnecessary continuous loops.
5. Keep scroll interactions interruptible and preserve native reading, navigation, and browser controls.
6. Provide a meaningful reduced-motion path that preserves information and state, not just a disabled animation.
7. Define keyboard, touch, pointer, focus, pause, and cancellation behavior for interactive motion.
8. Test low-powered devices, viewport changes, rapid/reversed input, background tabs, and reduced-motion settings.
9. Inspect actual rendered behavior and measure frame/performance impact where available.
10. Document timeline, dependencies, fallback behavior, and QA evidence.

## Output contract
Motion rationale, deterministic timeline, trigger/state map, implementation notes, performance budget, reduced-motion fallback, and QA status.

## Quality and safety gate
Do not claim unrendered animation is verified. Never trap scrolling, block reading, or use motion as the only carrier of essential information.
