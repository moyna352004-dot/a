---
name: 3d-web
description: Use WebGL or 3D scenes only when they improve the product experience.
---

# 3D Web

## Inputs
3D concept, performance budget, device targets, assets.

## Workflow
1. Confirm a 3D scene is necessary.

2. Choose the lightest suitable renderer.

3. Compress geometry and textures.

4. Lazy-load and provide static fallback.

5. Limit draw calls and shader complexity.

6. Test GPU/memory on mobile and reduced-motion settings.

## Output contract
Scene plan, asset budget, fallback, performance test plan.

## Quality and safety gate
Do not add heavy 3D as decoration when it harms loading or accessibility.
