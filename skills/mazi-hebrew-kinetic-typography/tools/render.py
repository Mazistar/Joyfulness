#!/usr/bin/env python3
"""Render any kinetic HTML (exposing window.render(t)) to a silent 1080x1920 30fps mp4.
Same method as reference/render_v2.py, with paths as arguments.

usage: python3 render.py page.html out.mp4 --dur 37.2 [--fps 30] [--chrome /usr/bin/google-chrome] [--only 12.0,15.5]
--only a,b : render just that window (fast check of one scene)
Fonts must be loadable by the page: put the .ttf files next to the html.
"""
import argparse, pathlib, subprocess
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser()
ap.add_argument("html"); ap.add_argument("out")
ap.add_argument("--dur", type=float, required=True); ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--chrome", default=None); ap.add_argument("--only", default=None)
ap.add_argument("--crf", default="20")
a = ap.parse_args()
t0, t1 = (map(float, a.only.split(","))) if a.only else (0.0, a.dur)
tmp = pathlib.Path(a.out).with_suffix(".part.mp4")
ff = subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate",str(a.fps),"-c:v","mjpeg","-i","-",
    "-c:v","libx264","-preset","veryfast","-crf",a.crf,"-pix_fmt","yuv420p","-movflags","+faststart",str(tmp)], stdin=subprocess.PIPE)
with sync_playwright() as p:
    b = p.chromium.launch(**({"executable_path": a.chrome} if a.chrome else {}))
    pg = b.new_page(viewport={"width":1080, "height":1920})
    pg.goto(pathlib.Path(a.html).resolve().as_uri())
    pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(800)
    for i in range(int(t0*a.fps), int(t1*a.fps)):
        pg.evaluate(f"render({i/a.fps})")
        ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
    b.close()
ff.stdin.close()
if ff.wait() == 0: tmp.rename(a.out); print("ok ->", a.out)
else: raise SystemExit("ffmpeg failed; partial file left at " + str(tmp))
