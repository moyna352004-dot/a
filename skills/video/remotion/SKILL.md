---
name: remotion
description: Build code-driven video compositions using Remotion when its React model fits.
---

# Remotion Video

## Inputs
Composition brief, assets and usage rights, runtime, Remotion version, frame rate, dimensions, duration, and render target.

## Workflow
1. Confirm that a code-driven React composition is a good fit; use a simpler editor or FFmpeg for straightforward cuts.
2. Check current Remotion documentation, package version, licensing, and machine requirements before implementation.
3. Define composition ID, width, height, fps, duration in frames, and typed input props.
4. Make animation deterministic from the frame number; avoid wall-clock time and nondeterministic random values.
5. Preload fonts and media, handle missing assets, and avoid fragile external network dependencies during render.
6. Build reusable sequences and interpolate values with clamped ranges and deliberate easing.
7. Add captions, safe areas, audio levels, and platform-specific framing as required.
8. Render a short preview with the intended codec and settings, then inspect it before a full render.
9. Check logs, output dimensions, duration, audio sync, text clipping, and final playback.

## Output contract
Provide composition structure, key components, dependency/version notes, render command, output location, and a QA report distinguishing inspected from unverified items.

## Quality and safety gate
Check current licensing and commercial-use terms before production. Do not claim a render or visual check succeeded unless it actually ran and was inspected.
