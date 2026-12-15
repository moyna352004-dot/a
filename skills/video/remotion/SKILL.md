---
name: remotion
description: Build deterministic code-driven video compositions using Remotion when its React model fits.
---

# Remotion Video

## Inputs
Composition brief, authorized assets, Node/React/Remotion versions, fps, dimensions, duration, render target, and license constraints.

## Workflow
1. Decide whether a React composition is appropriate; use FFmpeg or a conventional editor for straightforward cuts.
2. Check current Remotion docs, package compatibility, license, and machine requirements.
3. Define composition ID, dimensions, fps, frame duration, typed props, and default props.
4. Drive all animation from frame number; avoid wall-clock time, network-dependent assets, and nondeterministic randomness.
5. Preload fonts/media and provide deterministic fallbacks for missing assets.
6. Build reusable sequences; clamp interpolation ranges and use deliberate easing.
7. Check captions, safe areas, audio levels, and platform framing.
8. Render a short preview, inspect it, then render the full composition.
9. Record logs, output metadata, frame count, audio sync, text clipping, and playback evidence.

## Output contract
Composition structure/components, dependency versions, render command, output path, and QA report separating inspected from unverified items.

## Quality and safety gate
Check licensing and commercial-use terms before production. Never claim a render succeeded unless it ran and the output was inspected.
