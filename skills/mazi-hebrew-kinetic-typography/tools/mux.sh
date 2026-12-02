#!/usr/bin/env bash
# silent render + clean voice (+ optional music bed with ducking) -> final reel
# usage: mux.sh video.mp4 voice.m4a out.mp4 [music.mp3]
set -euo pipefail
V="$1"; A="$2"; O="$3"; M="${4:-}"
if [ -z "$M" ]; then
  ffmpeg -y -loglevel error -i "$V" -i "$A" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
else
  # music sits ~ -22 dB under the voice and dips further while she speaks
  ffmpeg -y -loglevel error -i "$V" -i "$A" -stream_loop -1 -i "$M" -filter_complex "\
[2:a]volume=0.12,afade=t=in:d=1.5[m];\
[1:a]asplit[v][sc];\
[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];\
[v][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
fi
echo "ok -> $O"
