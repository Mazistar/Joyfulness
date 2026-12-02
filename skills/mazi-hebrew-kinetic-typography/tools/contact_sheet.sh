#!/usr/bin/env bash
# one frame every 1.5s in a 6x5 grid: check every composition before anyone watches the whole thing
# usage: contact_sheet.sh video.mp4 sheet.jpg
ffmpeg -y -loglevel error -i "$1" -vf "fps=1/1.5,scale=216:-1,tile=6x5:padding=6:color=white" -frames:v 1 -q:v 3 "$2" && echo "ok -> $2"
