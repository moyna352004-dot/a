---
name: moviepy
description: Use MoviePy for Python-based timeline editing when appropriate.
---

# MoviePy Video

## Inputs
Authorized source files, edit plan, Python and MoviePy versions, target resolution/frame rate, audio requirements, and output path.

## Workflow
1. Check the installed Python and MoviePy versions and consult the matching API documentation; do not assume examples for older releases still work.
2. Inspect source duration, dimensions, frame rate, audio streams, and rotation before editing.
3. Translate the edit into a deterministic timeline with explicit clip start/end times, positions, layers, and transitions.
4. Keep source assets unchanged and manage temporary files and clip resources deliberately.
5. Prefer efficient operations for simple cuts; use MoviePy when Python-based composition or programmatic effects justify its overhead.
6. Handle missing audio, variable frame rate, Unicode paths, and mismatched dimensions explicitly.
7. Render a short sample before a long export and record the exact render settings.
8. Inspect the finished file for duration, frame size, audio sync, caption timing, and playback; close resources cleanly.

## Output contract
Deliver a runnable Python script, dependency/version notes, render command/settings, expected output path, and QA results.

## Quality and safety gate
Do not assume old MoviePy APIs match the installed version. Never overwrite originals or claim a render was verified when it was not.
