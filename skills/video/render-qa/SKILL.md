---
name: render-qa
description: Inspect final video renders for technical, visual, audio, caption, and delivery defects.
---

# Video Render QA

## Inputs
Rendered file, target specification, captions, reference storyboard, source audio, platform requirements, and player/runtime.

## Workflow
1. Probe container, duration, dimensions, frame rate, pixel format, video/audio codecs, channel layout, color metadata, and file size.
2. Decode the full file to detect corrupt frames and inspect representative frames across the timeline.
3. Watch full playback where possible; check crop, safe areas, black/frozen frames, missing assets, transitions, and text legibility.
4. Listen for clipping, silence, sync drift, abrupt cuts, loudness imbalance, channel issues, and unintended noise.
5. Compare captions against speech and check spelling, speaker labels, timing, reading speed, line length, and safe placement.
6. Check platform-specific aspect ratio, duration, codec, and metadata requirements using current official documentation.
7. Record each defect with timecode, severity, evidence, and reproduction details; distinguish automated probe results from human review.
8. Retest the corrected render and preserve the previous artifact for comparison.
9. Verify final delivery files open and play on representative target devices/players; confirm filenames and metadata.
10. Produce a release recommendation with verified checks, unverified checks, and required human sign-off.

## Output contract
PASS/FAIL report with metadata, timecodes, screenshots/audio notes, defects, automated probe/decode results, human playback/listening status, retest evidence, and delivery recommendation.

## Quality and safety gate
Never equate successful encoding with a quality-approved video. If full playback or audio review is unavailable, state that limitation explicitly; do not claim human listening or visual review that did not occur.
