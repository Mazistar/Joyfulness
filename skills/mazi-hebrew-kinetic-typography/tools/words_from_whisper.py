#!/usr/bin/env python3
"""Word timings from a MacWhisper .whisper file -> words.tsv (seconds).

usage: python3 words_from_whisper.py "כישרון.whisper" [--offset 1.92] > words.tsv
--offset: seconds cut from the head of the voice file (the video timeline
          starts at the trimmed voice, so subtract it from every word).
A .whisper file is a zip; metadata.json -> transcripts[] -> words[] with
startTime/endTime in milliseconds.
"""
import json, sys, zipfile
path = sys.argv[1]
off = float(sys.argv[sys.argv.index("--offset") + 1]) if "--offset" in sys.argv else 0.0
m = json.loads(zipfile.ZipFile(path).read("metadata.json"))
print("line\tstart\tend\tword")
for i, seg in enumerate(m["transcripts"]):
    for w in seg.get("words", []):
        print(f"{i}\t{w['startTime']/1000-off:.2f}\t{w['endTime']/1000-off:.2f}\t{w['text'].strip()}")
