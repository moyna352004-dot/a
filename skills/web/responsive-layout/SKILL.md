---
name: responsive-layout
description: Build and verify fluid layouts across narrow, medium, wide, and zoomed viewports.
---

# Responsive Layout

## Inputs
Content, target viewport range, layout constraints, framework, localization, and accessibility requirements.

## Workflow
1. Start with the narrowest useful content layout, not a device-specific preset.
2. Add breakpoints only when content hierarchy or component fit requires them.
3. Use fluid grids, minmax, clamp, intrinsic sizing, and flexible media.
4. Test long text, mixed scripts, tables, navigation, images, empty states, and loading/error states.
5. Handle touch targets, focus order, safe areas, and keyboard-visible controls.
6. Check portrait/landscape, browser zoom, 200% text zoom, and intermediate widths.
7. Measure document scroll width against viewport width and identify overflow sources.
8. Record exact viewports, screenshots, findings, and retest results.

## Output contract
Responsive rules, breakpoint rationale, component-specific behavior, and verified viewport checklist.

## Quality and safety gate
Do not target device model names or hide essential content on mobile. A layout is not verified from a single viewport.
