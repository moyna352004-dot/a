#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT_DIR="${1:-./pulseboard-promo-output}"
mkdir -p "$OUT_DIR"
espeak -v bn -s 145 -w "$OUT_DIR/phrase-1.wav" 'স্বাগতম পালস বোর্ডে।'
espeak -v bn -s 145 -w "$OUT_DIR/phrase-2.wav" 'এক নজরে দেখুন আপনার টিমের অগ্রগতি।'
espeak -v bn -s 145 -w "$OUT_DIR/phrase-3.wav" 'জরুরি কাজ আর নতুন আপডেট মিস করবেন না।'
ffmpeg -hide_banner -y -f lavfi -i anullsrc=r=22050:cl=mono -t 0.30 "$OUT_DIR/silence.wav"
cat > "$OUT_DIR/concat.txt" <<EOF
file 'phrase-1.wav'
file 'silence.wav'
file 'phrase-2.wav'
file 'silence.wav'
file 'phrase-3.wav'
EOF
(cd "$OUT_DIR" && ffmpeg -hide_banner -y -f concat -safe 0 -i concat.txt -ar 48000 -ac 2 -c:a pcm_s16le voiceover.wav)
ffmpeg -hide_banner -y \
  -f lavfi -i 'testsrc2=size=360x640:rate=30:duration=10.5' \
  -i "$OUT_DIR/voiceover.wav" \
  -vf "scale=720:1280:flags=lanczos,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf:text='PulseBoard':fontcolor=white:fontsize=34:x=(w-text_w)/2:y=70:box=1:boxcolor=black@0.55:boxborderw=12,subtitles=$SCRIPT_DIR/pulseboard-promo-bn.srt:force_style='FontName=Noto Sans Bengali,FontSize=16,Outline=1,Shadow=0,MarginV=90,Alignment=2'" \
  -af 'loudnorm=I=-16:TP=-1.5:LRA=11' \
  -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 128k -ar 48000 -movflags +faststart -shortest \
  "$OUT_DIR/pulseboard-promo.mp4"
ffprobe -v error -show_entries format=duration,size:stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels,duration -of json "$OUT_DIR/pulseboard-promo.mp4"
ffmpeg -v error -i "$OUT_DIR/pulseboard-promo.mp4" -f null -
