#!/usr/bin/env bash
# Phone/QuickTime voice -> clean, warm, -16 LUFS mono voice for reels.
# usage: clean_voice.sh in.m4a out.m4a [trim_start_seconds]
# needs ffmpeg built with arnndn; model: rnn/sh.rnnn (github.com/GregorR/rnnoise-models, "somnolent-hogwash")
set -euo pipefail
IN="$1"; OUT="$2"; SS="${3:-0}"
MODEL="$(dirname "$0")/rnn/sh.rnnn"
ffmpeg -y -loglevel error -ss "$SS" -i "$IN" -af "\
pan=mono|c0=0.5*c0+0.5*c1,\
highpass=f=80,\
volume=1.5,\
arnndn=m=${MODEL}:mix=0.85,\
afftdn=nr=10:nf=-45,\
equalizer=f=200:t=q:w=1:g=-2,\
equalizer=f=3500:t=q:w=1.2:g=2,\
deesser=i=0.35,\
acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,\
loudnorm=I=-16:TP=-1.5:LRA=9" \
  -ar 48000 -c:a aac -b:a 192k "$OUT"
echo "ok -> $OUT"
