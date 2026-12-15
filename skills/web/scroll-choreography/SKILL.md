---
name: scroll-choreography
description: Create narrative scroll sequences without harming reading, navigation, or accessibility.
---

# Scroll Choreography

## Inputs
Story beats, content hierarchy, page length, framework/motion library, target devices, performance budget, and reduced-motion requirements.

## Workflow
1. Break the narrative into scroll beats, each with a clear communication purpose and persistent content.
2. Define trigger ranges, entry/exit states, duration, sticky behavior, and reverse/fast-scroll behavior.
3. Keep DOM reading order and meaning intact when animation is disabled or scripts fail.
4. Avoid scroll hijacking, forced delays, trapping, and blocked browser navigation.
5. Prefer CSS/native browser behavior; add JavaScript orchestration only when necessary.
6. Provide reduced-motion behavior and keyboard access to every content block.
7. Test touch, keyboard, low-powered devices, viewport resize, zoom, and long/short content.
8. Inspect actual rendered behavior and record performance, focus, and accessibility findings.

## Output contract
Scroll timeline, trigger map, implementation notes, reduced-motion fallback, rendered test evidence, and known limitations.

## Quality and safety gate
Never trap scrolling or make content inaccessible when scripts fail. Do not describe an unrendered animation as verified.
