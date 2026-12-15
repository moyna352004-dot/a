---
name: platform-export
description: Prepare verified video export presets for a specified platform and placement.
---

# Platform Export

## Inputs
Platform, placement, target audience, duration, source dimensions/fps, codec support, and current official platform documentation.

## Workflow
1. Confirm the exact placement and re-check official requirements on the export date.
2. Choose aspect ratio, resolution, frame rate, codec, pixel format, bitrate strategy, audio codec/sample rate, and color range.
3. Define crop/safe zones for captions, UI overlays, and device variations.
4. Preserve source frame rate when appropriate; avoid unnecessary frame interpolation.
5. Export a short representative test before the full render.
6. Inspect metadata, dimensions, duration, audio streams, file size, and playback.
7. Check content rights, platform disclosure requirements, and any AI-generated-content labeling obligations.
8. Save the preset with a checked-on date and mark unknown platform limits for re-verification.

## Output contract
Platform/placement-specific export preset, dated official sources, crop/safe-zone notes, test-export results, and verification checklist.

## Quality and safety gate
Do not hardcode changing platform limits without current official sources. A technically valid file is not proof of platform acceptance.
