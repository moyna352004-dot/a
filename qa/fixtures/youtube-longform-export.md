# YouTube Long-Form Export Fixture

## Target
16:9 SDR long-form upload, 1080p, preserve the source frame rate.

## Recommended preset
- Container: MP4, fast-start (moov atom at front).
- Video: H.264, progressive, 4:2:0, variable bitrate, preserve native frame rate.
- Audio: AAC-LC stereo, 48 kHz; 128–256 kbps as a general compatibility target.
- Color: BT.709 for SDR.
- Frame size: 1920×1080 when the source is 1080p 16:9; do not add letterbox/pillarbox bars.
- For 1080p SDR at 24/25/30 fps, YouTube's detailed recommendation lists 8 Mbps; that detailed table is marked for Content Manager partners, so treat it as a reference rather than a universal upload requirement.

## Official-source checks (2026-12-15)
- YouTube's standard desktop aspect ratio is 16:9; it adapts vertical/square uploads to the player.
- YouTube recommends preserving the source frame rate and using MP4/H.264/AAC; the troubleshooting guide lists H.264, AAC-LC, 44.1/48 kHz, and original frame size.
- YouTube recommends BT.709 for SDR.
- Test the actual uploaded result; successful local encoding does not guarantee platform processing or acceptance.

Sources:
- https://support.google.com/youtube/answer/1722171
- https://support.google.com/youtube/answer/58134
- https://support.google.com/youtube/answer/4603579
