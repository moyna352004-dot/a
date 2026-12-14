---
name: ffmpeg
description: Use FFmpeg for reproducible media inspection, cutting, scaling, encoding, and muxing.
---

# FFmpeg Media Operations

## Inputs
input path, desired edit, target format, FFmpeg version.

## Workflow
1. 1.
2. Probe media with ffprobe.
3. 2.
4. Preserve originals and write to a new output.
5. 3.
6. Choose stream copy or re-encode based on edit needs.
7. 4.
8. Set explicit scale/crop, frame rate, pixel format, codecs, and audio options.
9. 5.
10. Quote paths safely.
11. 6.
12. Validate output metadata and playback..

## Output contract
Reproducible command or script plus output verification.

## Quality and safety gate
Never overwrite source files by default; explain quality and processing trade-offs.
