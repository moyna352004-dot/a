---
name: ffmpeg
description: Use FFmpeg for reproducible media inspection, cutting, scaling, encoding, and muxing.
---

# FFmpeg Media Operations

## Inputs
Input media path or authorized source, intended edit, target platform and format, FFmpeg version, quality/size constraints, and output location.

## Workflow
1. Inspect the source with `ffprobe`: duration, streams, codecs, frame rate, dimensions, sample rate, and rotation.
2. Preserve the original and create a separate output path; never overwrite source media by default.
3. Decide whether stream-copy is safe or whether re-encoding is required for the requested edit.
4. Set explicit video and audio codecs, bitrate or quality mode, frame rate, pixel format, scaling/cropping, audio sample rate, and channel layout.
5. Quote file paths safely and avoid shell interpolation of untrusted names.
6. For cuts, distinguish keyframe-accurate stream-copy cuts from frame-accurate re-encoded cuts.
7. Render a short sample first when settings are uncertain; then render the complete timeline.
8. Validate output with `ffprobe`, inspect duration and streams, and play the file to check sync, black frames, clipping, and visual quality.

## Output contract
Provide reproducible commands or a script, explain quality/size trade-offs, identify output paths, and report actual metadata/playback checks.

## Quality and safety gate
Never overwrite source files by default. Use only media the user owns or is authorized to process. Do not claim playback verification unless the output was actually inspected.
