---
name: ffmpeg
description: Use FFmpeg and ffprobe for reproducible media inspection, editing, encoding, and verification.
---

# FFmpeg Media Operations

## Inputs
Authorized source media, edit decision list, target platform/format, FFmpeg version, quality/size constraints, and output path.

## Workflow
1. Record `ffmpeg -version` and inspect every input with `ffprobe` (streams, duration, codec, frame rate, dimensions, rotation, audio, and metadata).
2. Preserve source files; write to a new output path and use safe shell quoting for untrusted filenames.
3. Decide stream-copy versus re-encode based on keyframe accuracy, filters, codec compatibility, and requested precision.
4. Set explicit codec/profile, quality/bitrate, pixel format, frame rate, scaling/cropping, audio layout, color range, and metadata behavior.
5. Use filter graphs for repeatable crop, scale, subtitles, overlays, and audio processing; document filter order and time bases.
6. Handle variable frame rate, missing audio, rotation metadata, Unicode paths, and non-zero start timestamps deliberately.
7. Render a short sample first, then the full timeline; capture exact command, exit code, and stderr.
8. Probe output and inspect representative frames plus full playback where possible.
9. Check A/V sync, black/frozen frames, clipping, caption timing, dimensions, duration, and file size.
10. Record source/output metadata, reproducibility notes, and which checks were automated versus human-inspected.

## Output contract
Reproducible commands/script, FFmpeg version, source/output metadata, quality/size trade-offs, actual playback checks, and output path.

## Quality and safety gate
Never overwrite originals by default. Use only authorized media. Encoding success alone is not playback or quality verification.
