---
name: 3d-web
description: Use efficient, accessible WebGL or 3D scenes only when they materially improve the product experience.
---

# 3D Web

## Inputs
User need, scene concept, target devices, renderer/framework, asset provenance, performance budget, interaction model, and fallback requirements.

## Workflow
1. Validate that 3D communicates something 2D cannot communicate more clearly; document why the extra complexity is justified.
2. Choose the lightest suitable approach: CSS 3D for simple geometry, WebGL/Three.js for interactive scenes, or a static render when interaction adds no value.
3. Define budgets for compressed geometry, texture dimensions, draw calls, shader complexity, memory, bundle size, and loading time.
4. Lazy-load the scene and avoid blocking core content, navigation, or accessibility-critical information.
5. Respect reduced motion and provide keyboard-accessible controls, labels, and a static/2D fallback.
6. Handle WebGL unavailable/context loss, resize, device pixel ratio, orientation changes, and low-power devices.
7. Optimize textures, geometry, lighting, and rendering loops; pause or reduce work when the scene is offscreen.
8. Test on mobile GPU/memory constraints and measure frame time, memory, and load behavior rather than assuming smoothness.
9. Verify asset licenses and avoid unnecessary external network dependencies; document third-party packages.
10. Inspect the actual scene and fallback paths and record measured performance and unresolved device gaps.

## Output contract
Scene rationale, renderer choice, asset/performance budget, loading strategy, interaction/accessibility fallback, dependency/license notes, and measured test evidence.

## Quality and safety gate
Do not add heavy 3D as decoration when it harms loading or accessibility. Do not claim GPU performance without a real runtime measurement or omit the static fallback.
