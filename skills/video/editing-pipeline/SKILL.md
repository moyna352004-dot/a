---
name: video-editing-pipeline
description: Plan and execute video edits and short-form exports with local or authorized editing tools such as FFmpeg, Remotion, or MoviePy.
---

# Video Editing Pipeline

## Workflow
1. Inspect source metadata: duration, resolution, frame rate, codec, audio streams, rotation, and file integrity.
2. Confirm source rights and permitted use. Do not bypass platform access controls, DRM, or restrictions.
3. Create a non-destructive edit plan with source in/out points, crop strategy, aspect ratio, transitions, graphics, and audio.
4. Choose the simplest suitable engine: FFmpeg for media transforms, Remotion for React-based compositions, or MoviePy for Python scripting.
5. Preserve source quality; avoid unnecessary re-encoding. Use explicit codecs, frame rate, pixel format, and audio settings.
6. Keep project files and assets organized; use relative paths where practical.
7. Render a short sample before a long batch when possible.
8. Render the final output and inspect the actual file for black frames, missing assets, sync drift, clipping, and crop errors.
9. Report output paths, settings, tool versions, and any unverified checks.

## Safety and cost
Local editing can be free but requires device storage and compute. Hosted rendering, transcription, storage, and AI models may incur costs or quotas. Do not start billable work without approval.
