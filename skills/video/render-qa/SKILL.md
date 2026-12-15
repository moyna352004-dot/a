---
name: render-qa
description: Inspect final video renders for technical, visual, audio, caption, and delivery defects.
---

# Video Render QA

## Inputs
Rendered file, target specification, captions, reference storyboard, source audio, and player/runtime.

## Workflow
1. Probe container, duration, dimensions, frame rate, pixel format, video/audio codecs, channel layout, and file size.
2. Decode the full file to detect corrupt frames and inspect representative frames across the timeline.
3. Watch full playback where possible; check crop, safe areas, black/frozen frames, missing assets, and transitions.
4. Listen for clipping, silence, sync drift, abrupt cuts, loudness imbalance, and channel issues.
5. Compare captions against speech and check spelling, timing, line length, and safe placement.
6. Check platform-specific aspect ratio, duration, codec, and metadata requirements using current official docs.
7. Record each defect with timecode, severity, evidence, and reproduction details.
8. Retest the corrected render and preserve the previous artifact for comparison.

## Output contract
PASS/FAIL report with metadata, timecodes, screenshots/audio notes, defects, retest evidence, and delivery recommendation.

## Quality and safety gate
Never equate successful encoding with a quality-approved video. If full playback or audio review is unavailable, state that limitation explicitly.
