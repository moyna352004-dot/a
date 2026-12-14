---
name: render-qa
description: Inspect final video renders for visual, audio, and technical defects.
---

# Video Render QA

## Inputs
rendered file, target spec, captions, reference storyboard.

## Workflow
1. 1.
2. Probe metadata.
3. 2.
4. Watch the full video or inspect representative frames plus full playback where possible.
5. 3.
6. Check black frames, freezes, crop, safe areas, and missing assets.
7. 4.
8. Listen for clipping, silence, sync drift, and abrupt cuts.
9. 5.
10. Verify captions against speech.
11. 6.
12. Record defects and retest after changes..

## Output contract
PASS/FAIL report with timecodes and evidence.

## Quality and safety gate
Never equate successful encoding with a quality-approved video.
