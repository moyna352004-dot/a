# Bengali Promo Video Editing Pipeline QA

## Source and rights
- Source video: synthetic FFmpeg test pattern.
- Voiceover: locally generated eSpeak Bengali voice from the exact script in the fixture.
- Captions: authored SRT with timestamps aligned to the individual generated phrase durations.
- No third-party footage, music, or user media used.

## Pipeline
- Script: `qa/fixtures/render-bengali-promo.sh`
- Captions: `qa/fixtures/pulseboard-promo-bn.srt`
- Toolchain: eSpeak 1.48.15; FFmpeg 7.1.5.
- Render: 720×1280, 30 fps, H.264/AAC, 48 kHz stereo, 10.4 seconds.
- File size: 2,486,747 bytes.
- SHA-256: `5dd174dc7fe7ccb4975160b9d5c47b07727b1f636bd229b1a8f3645381a0a164`

## QA
- Full decode to null output passed.
- ffprobe verified dimensions, frame rate, codecs, sample rate, and duration.
- Representative frames at 1s, 4s, and 8s were extracted; 4s and 8s frames visually inspected.
- Captions use Bengali glyphs and readable two-line wrapping.
- Original synthetic source and intermediate audio were preserved.

## Limitations
No human listened to the source or final audio in this environment. Therefore the captions/audio skill's final listening and intelligibility gate remains BLOCKED, even though the editing pipeline render itself passed.
