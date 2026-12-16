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

## External motion sources
- Start with `external-skills/emil-kowalski/animate/SKILL.md`: decide whether the element should animate, name its purpose, choose the cheapest suitable technique, and define interruption/exit behavior.
- Use `external-skills/emil-kowalski/choreograph/SKILL.md` for multi-element sequences; `review-animations/SKILL.md` and `animation-performance/SKILL.md` for critique.
- Use `external-skills/greensock/gsap-core/SKILL.md`, `gsap-timeline/SKILL.md`, and `gsap-scrolltrigger/SKILL.md` for complex, coordinated or scroll-linked animation. Use GSAP only when the choreography justifies it.
- UI/UX Pro Max motion data is at `external-skills/ui-ux-pro-max/data/motion.csv`.

## Output contract
Motion rationale, deterministic timeline, trigger/state map, implementation notes, performance budget, reduced-motion fallback, and QA status.

## Quality and safety gate
Do not claim unrendered animation is verified. Never trap scrolling, block reading, or use motion as the only carrier of essential information.
