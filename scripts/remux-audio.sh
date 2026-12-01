#!/usr/bin/env bash
# Replace the audio track of the rendered videos with public/audio/zenov_market_update_mix.wav (video stream copied, no re-encode).
set -euo pipefail
cd "$(dirname "$0")/.."
for v in out/zenov_trucking_market_update_square.mp4 out/zenov_trucking_market_update_reel.mp4; do
  ffmpeg -loglevel error -y -i "$v" -i public/audio/zenov_market_update_mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -ar 48000 -shortest -movflags +faststart "${v%.mp4}.tmp.mp4"
  mv "${v%.mp4}.tmp.mp4" "$v"
  echo "remuxed $v"
done
