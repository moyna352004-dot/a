---
name: 3d-web
description: Use efficient, accessible WebGL or 3D scenes only when they materially improve the product experience.
---

# 3D Web

## Inputs
User need, scene concept, target devices, renderer/framework, asset provenance, performance budget, and fallback requirements.

## Workflow
1. Validate that 3D communicates something 2D cannot communicate more clearly.
2. Choose the lightest suitable approach: CSS 3D for simple geometry, WebGL/Three.js for interactive scenes, or a static render when interaction adds no value.
3. Set budgets for compressed geometry, texture dimensions, draw calls, shader complexity, memory, and loading time.
4. Lazy-load the scene and avoid blocking core content or navigation.
5. Respect reduced motion, provide keyboard-accessible controls where interactive, and provide a static/2D fallback.
6. Handle WebGL unavailable/context loss, resize, device pixel ratio, and low-power devices.
7. Test on mobile GPU/memory constraints and measure frame time rather than assuming smoothness.
8. Verify asset licenses and avoid unnecessary external network dependencies.

## Output contract
Scene rationale, renderer choice, asset/performance budget, loading strategy, accessibility fallback, and measured test evidence.

## Quality and safety gate
Do not add heavy 3D as decoration when it harms loading or accessibility. Do not claim GPU performance without a real runtime measurement.
