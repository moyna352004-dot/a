---
name: remotion
description: Build deterministic code-driven video compositions using Remotion when its React model fits.
---

# Remotion Video

## Inputs
Composition brief, authorized assets, Node/React/Remotion versions, frame rate, dimensions, duration, render target, hardware, and license constraints.

## Workflow
1. Decide whether a React composition is appropriate; use FFmpeg or a conventional editor for straightforward cuts.
2. Check current Remotion documentation, package compatibility, license/commercial terms, and machine requirements before installing or rendering.
3. Define composition ID, dimensions, fps, frame duration, typed props, default props, and expected output metadata.
4. Drive all animation from frame number; avoid wall-clock time, network-dependent assets, and nondeterministic randomness.
5. Preload fonts/media and provide deterministic fallbacks for missing assets; pin remote assets or use local authorized copies.
6. Build reusable sequences; clamp interpolation ranges, use deliberate easing, and avoid out-of-bounds frame references.
7. Check captions, safe areas, audio levels, localization, and platform framing.
8. Render a short preview with the intended runtime, inspect it, then render the full composition.
9. Record logs, package/runtime versions, output metadata, frame count, audio sync, text clipping, and playback evidence.
10. Report license status, render reproducibility, hardware/runtime limitations, and which checks were actually completed.

## Output contract
Composition structure/components, dependency versions, license check, render command, output path, metadata, and QA report separating inspected from unverified items.

## Quality and safety gate
Check licensing and commercial-use terms before production. Do not install paid/licensed features or accept terms without authorization. Never claim a render succeeded unless it ran and the output was inspected.
