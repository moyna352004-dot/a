---
name: scroll-choreography
description: Create narrative scroll sequences without harming usability.
---

# Scroll Choreography

## Inputs
Story beats, content hierarchy, page length, framework and motion library, target devices, accessibility needs, and reduced-motion requirements.

## Workflow
1. Break the narrative into scroll beats, each with a clear communication purpose and visible content.
2. Define entry and exit conditions, duration, sticky behavior, and how each beat behaves when the user scrolls quickly or reverses direction.
3. Keep the reading order and meaning understandable when animation is disabled or scripts fail.
4. Avoid scroll hijacking, forced delays, trapping, and interactions that prevent normal browser navigation.
5. Prefer CSS and native browser behavior for simple effects; add JavaScript orchestration only when it materially improves the experience.
6. Provide reduced-motion behavior and ensure keyboard users can reach all content without gesture-only controls.
7. Test touch, keyboard, low-powered devices, viewport resizing, browser zoom, and long/short content.
8. Inspect the rendered page and record any performance or accessibility issues.

## Output contract
Deliver a scroll timeline, trigger map, implementation notes, reduced-motion fallback, test evidence, and known limitations.

## Quality and safety gate
Never trap scrolling or make content inaccessible when scripts fail. Do not describe unrendered motion as verified.
