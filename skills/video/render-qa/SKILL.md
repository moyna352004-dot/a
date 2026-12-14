---
name: render-qa
description: Inspect final video renders for visual, audio, and technical defects.
---

# Video Render QA

## Inputs
rendered file, target spec, captions, reference storyboard.

## Workflow
1. Probe metadata.

2. Watch the full video or inspect representative frames plus full playback where possible.

3. Check black frames, freezes, crop, safe areas, and missing assets.

4. Listen for clipping, silence, sync drift, and abrupt cuts.

5. Verify captions against speech.

6. Record defects and retest after changes.

## Output contract
PASS/FAIL report with timecodes and evidence.

## Quality and safety gate
Never equate successful encoding with a quality-approved video.
