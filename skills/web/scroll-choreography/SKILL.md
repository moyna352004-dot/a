---
name: scroll-choreography
description: Create narrative scroll sequences without harming reading, navigation, or accessibility.
---

# Scroll Choreography

## Inputs
Story beats, content hierarchy, page length, framework/motion library, target devices, performance budget, input methods, and reduced-motion requirements.

## Workflow
1. Break the narrative into scroll beats, each with a clear communication purpose and persistent content.
2. Define trigger ranges, entry/exit states, duration, sticky behavior, and reverse/fast-scroll behavior.
3. Keep DOM reading order and meaning intact when animation is disabled, scripts fail, or content is accessed by assistive technology.
4. Avoid scroll hijacking, forced delays, trapping, and blocked browser navigation.
5. Prefer CSS/native browser behavior; add JavaScript orchestration only when necessary and justify the dependency.
6. Provide reduced-motion behavior and keyboard access to every content block and interactive state.
7. Prevent layout shifts and excessive sticky layers; preserve browser scroll restoration.
8. Test touch, keyboard, low-powered devices, viewport resize, zoom, short/long content, and rapid scrolling.
9. Inspect actual rendered behavior and record performance, focus, and accessibility findings.
10. Document fallback behavior, tested browsers/viewports, and known limitations.

## External GSAP guidance
For scroll-linked animation, read `external-skills/greensock/gsap-scrolltrigger/SKILL.md` before coding. Use a top-level tween/timeline, set explicit start/end ranges, test reverse/fast scroll, refresh after layout changes, and never animate the pinned element itself when its children can move instead. Use the Emil choreography and review skills for sequence design and critique.

## Output contract
Scroll timeline, trigger map, sticky/positioning rules, implementation notes, reduced-motion fallback, rendered test evidence, and known limitations.

## Quality and safety gate
Never trap scrolling or make content inaccessible when scripts fail. Do not describe an unrendered animation as verified or make essential content depend on scroll timing.
