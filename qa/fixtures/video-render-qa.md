# Video Render QA Fixture

## Environment
- FFmpeg 7.1.5
- MoviePy 2.1.2
- Source: synthetic 6-second vertical test pattern with generated 440 Hz tone; no user media.

## FFmpeg render
- Output: 1080×1920, 30 fps, H.264 + AAC, 6.000 seconds.
- Video frames decoded: 180.
- Audio: 48 kHz mono AAC, 5.994 seconds.
- File size: 2,465,619 bytes.
- SHA-256: `353d4e52ee31043f54554463d1b968d5452b8a5843c0c1c82202c1dabb3978df`
- Full FFmpeg decode to null output: success.
- Audio peak: -12.78 dBFS; RMS: -21.08 dBFS.
- Black-frame/freeze detectors: no events reported.
- Representative 2-second frame extracted and visually inspected.

## MoviePy render
- Output: 720×1280, 30 fps, H.264 + AAC, 6.000 seconds.
- Video frames decoded: 180.
- Audio: 44.1 kHz stereo AAC, 6.000 seconds.
- File size: 1,403,787 bytes.
- SHA-256: `994775865e30b6d50d6de14245dc064186ca8387ec641c6fe10feb7ca528f83d`
- Full FFmpeg decode to null output: success.
- Audio peak: approximately -19.44 dBFS; RMS: -24.11 dBFS.
- Black-frame/freeze detectors: no events reported.
- Representative 2-second frame extracted and visually inspected.

## Acceptance
- Both outputs are H.264/AAC MP4 with expected dimensions, 30 fps, and 180 decoded frames.
- Both audio streams are present; duration difference is within 6 ms.
- No decode errors, black-frame events, freeze events, or audio clipping observed in the synthetic test.
- Source file was not overwritten.

## Limitations
Synthetic pattern/audio validates tool operation, not real-footage quality, dialogue intelligibility, subtitle synchronization, platform upload acceptance, or commercial rights for external assets.
