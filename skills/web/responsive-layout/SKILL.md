---
name: responsive-layout
description: Build and verify fluid layouts across narrow, medium, wide, and zoomed viewports.
---

# Responsive Layout

## Inputs
Content, target viewport range, layout constraints, framework, localization, interaction modes, and accessibility requirements.

## Workflow
1. Start with the narrowest useful content layout, not a device-specific preset.
2. Establish fluid container and grid rules using intrinsic sizing, minmax, clamp, and flexible media where appropriate.
3. Add breakpoints only when content hierarchy or component fit requires them; document why each breakpoint exists.
4. Test long text, mixed scripts, right-to-left content, tables, navigation, images, and dynamic content.
5. Verify empty, loading, error, success, expanded, and permission states at representative widths.
6. Handle touch targets, focus order, safe areas, keyboard-visible controls, and hover-independent interaction.
7. Check portrait/landscape, browser zoom, 200% text zoom, and intermediate widths rather than only common device presets.
8. Measure document scroll width against viewport width and identify horizontal overflow sources.
9. Check image cropping, text wrapping, sticky/fixed elements, and keyboard overlap on mobile.
10. Record exact viewports, screenshots, findings, and retest results.

## Output contract
Responsive rules, breakpoint rationale, fluid sizing strategy, component-specific behavior, tested viewport matrix, overflow findings, and retest evidence.

## Quality and safety gate
Do not target device model names or hide essential content on mobile. A layout is not verified from a single viewport or screenshot.
