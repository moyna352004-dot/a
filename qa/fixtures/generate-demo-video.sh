#!/usr/bin/env bash
set -euo pipefail
OUT_DIR="${1:-./qa-output}"
mkdir -p "$OUT_DIR"
ffmpeg -hide_banner -y \
  -f lavfi -i 'testsrc2=size=360x640:rate=30:duration=6' \
  -f lavfi -i 'sine=frequency=440:sample_rate=48000:duration=6' \
  -vf "drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf:text='PulseBoard Demo':fontcolor=white:fontsize=28:x=(w-text_w)/2:y=70:box=1:boxcolor=black@0.55:boxborderw=10" \
  -c:v libx264 -pix_fmt yuv420p -preset ultrafast -crf 25 \
  -c:a aac -b:a 96k -shortest "$OUT_DIR/source.mp4"
ffmpeg -hide_banner -y -i "$OUT_DIR/source.mp4" \
  -vf 'scale=1080:1920:flags=lanczos,format=yuv420p' -r 30 \
  -c:v libx264 -preset veryfast -crf 23 -c:a aac -b:a 128k \
  -movflags +faststart -shortest "$OUT_DIR/ffmpeg-final.mp4"
ffprobe -v error -show_entries format=duration,size:stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels,duration -of json "$OUT_DIR/ffmpeg-final.mp4"
ffmpeg -v error -i "$OUT_DIR/ffmpeg-final.mp4" -f null -
