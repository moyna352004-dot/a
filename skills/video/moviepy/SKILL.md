---
name: moviepy
description: Use current MoviePy APIs for deterministic Python-based timeline editing and composition.
---

# MoviePy Video

## Inputs
Authorized media, edit plan, Python/MoviePy versions, target dimensions/frame rate, audio needs, fonts/assets, and output path.

## Workflow
1. Check installed Python and MoviePy versions; follow the matching API (MoviePy 2.x uses updated imports and method names).
2. Inspect source metadata with ffprobe, including duration, dimensions, frame rate, codecs, and audio streams.
3. Translate the edit into deterministic clip start/end times, positions, layers, transitions, and output frame count.
4. Preserve originals; manage clip resources and explicitly close readers/writers to avoid file-handle leaks.
5. Prefer FFmpeg for simple cuts; use MoviePy when Python composition, generated frames, or programmatic layers justify overhead.
6. Handle missing audio, variable frame rate, Unicode paths, mismatched dimensions, transparency, and frame rounding explicitly.
7. Render a short sample before a full export; record codec, fps, size, audio settings, and command.
8. Inspect output metadata and decode/playback for duration, frame size, sync, caption timing, and visual artifacts.
9. Verify fonts, image assets, and music have appropriate rights and are available in the target runtime.
10. Record dependency versions, reproducible script, output path, resource cleanup, and QA results.

## Output contract
Runnable Python script, dependency/version notes, exact render command/settings, source/output metadata, output path, and QA results.

## Quality and safety gate
Do not assume old MoviePy APIs match the installed version. Never overwrite originals or claim a render was verified when it was not.
