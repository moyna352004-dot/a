---
name: motion-design
description: Design and implement purposeful web motion, scroll choreography, micro-interactions, and motion graphics using suitable tools.
---

# Motion Design

## Workflow
1. Define what motion communicates: state, hierarchy, continuity, emphasis, or narrative.
2. Write a timing map with duration, delay, easing, trigger, and reduced-motion fallback.
3. Prefer CSS for simple transitions; use GSAP or Motion only when orchestration justifies it. Verify current APIs and license.
4. Animate transforms and opacity where possible; avoid layout-thrashing properties.
5. Keep scroll interactions interruptible and never trap scrolling or hide essential content.
6. Provide reduced-motion behavior and preserve usability when animation is disabled.
7. Test on low-powered mobile hardware, keyboard navigation, and different viewport sizes.
8. Capture or inspect the actual result; do not describe unrendered animation as verified.

## Output
Motion rationale, timeline, implementation notes, performance considerations, and QA status.
