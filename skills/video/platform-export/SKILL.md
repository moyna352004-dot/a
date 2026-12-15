---
name: platform-export
description: Prepare verified video export presets for a specified platform and placement.
---

# Platform Export

## Inputs
Platform, placement, target audience, duration, source dimensions/frame rate, codec support, color space, and current official platform documentation.

## Workflow
1. Confirm the exact platform placement and re-check official requirements on the export date.
2. Record target aspect ratio, resolution, frame rate, codec, profile, pixel format, bitrate strategy, audio codec/sample rate, and color range.
3. Define crop and safe zones for captions, UI overlays, device variations, and platform controls.
4. Preserve source frame rate when appropriate; avoid unnecessary frame interpolation or upscaling.
5. Check whether variable frame rate, HDR, alpha, subtitles, or multiple audio tracks require special handling.
6. Export a short representative test before the full render and inspect it on a target player/device.
7. Inspect metadata, dimensions, duration, audio streams, color properties, file size, and playback.
8. Check content rights, platform disclosure requirements, and AI-generated-content labeling obligations.
9. Save the preset with source links, checked-on date, and any limits that need re-verification.
10. Provide separate presets for placements that have materially different requirements.

## Output contract
Platform/placement-specific export preset, dated official sources, crop/safe-zone notes, sample-export results, metadata report, and final verification checklist.

## Quality and safety gate
Do not hardcode changing platform limits without current official sources. A technically valid file is not proof of platform acceptance or recommendation eligibility.
