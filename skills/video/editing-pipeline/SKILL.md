---
name: video-editing-pipeline
description: Plan and execute authorized, non-destructive video edits with reproducible exports and quality evidence.
---

# Video Editing Pipeline

## Inputs
Authorized source path, rights status, edit brief, target platform, dimensions/fps, subtitle/audio assets, and available tools.

## Workflow
1. Verify source file integrity and inspect streams/metadata with ffprobe.
2. Confirm rights for footage, music, overlays, fonts, and identifiable likenesses.
3. Create a non-destructive edit decision list with exact in/out points and track/layer order.
4. Choose FFmpeg for deterministic cuts/filters, MoviePy for Python composition, or Remotion for React-driven timelines.
5. Define aspect ratio, crop/safe areas, frame rate, codec, pixel format, audio sample rate, and loudness targets.
6. Render a short sample before the full export; preserve original source and intermediates.
7. Integrate captions/voiceover with explicit timestamps and language/font coverage.
8. Probe the final file; inspect representative frames and full playback/audio where possible.
9. Check black/frozen frames, crop, clipping, A/V sync, subtitle timing, duration, and file size.
10. Record tool versions, commands, output path/hash, and all unverified checks.

## Output contract
Edit decision list or project files, asset/rights notes, reproducible render command, output metadata, and QA report.

## Quality and safety gate
Never overwrite source by default or claim a render exists unless actually rendered and inspected. Disclose cloud/API costs and use only authorized media.
