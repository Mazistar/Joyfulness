"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Link from "@/components/plain-link";
import { WORLDS, worldHref } from "@/lib/worlds";

// The gate: a list of four titles and one large photo that changes with a watercolor stain.
// The stain is a low-resolution "reveal time" field (distance + noise) drawn up to full size each frame.

const LW = 260;
const hash = (x: number, y: number, s: number) => {
  let h = x * 374761393 + y * 668265263 + s * 1442695041;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const vnoise = (x: number, y: number, s: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x: number, y: number, s: number) => {
  let t = 0, a = 0.5, f = 1;
  for (let o = 0; o < 5; o++) { t += a * vnoise(x * f, y * f, s + o * 17); a *= 0.5; f *= 2.03; }
  return t;
};
const mk = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

export default function WorldsGate() {
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(0); // text follows a little after the stain starts
  const vis = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef(0);
  const st = useRef({
    imgs: [] as HTMLImageElement[], covers: [] as (HTMLCanvasElement | null)[], CW: 0, CH: 0,
    field: null as Float32Array | null, LH: 150, cur: 0, anim: 0, animTo: -1,
    auto: 0 as number | ReturnType<typeof setInterval>, touched: false, steps: 0, rm: false,
  });

  const cover = useCallback((i: number) => {
    const s = st.current, im = s.imgs[i], w = WORLDS[i];
    if (!s.CW || !s.CH || !im || !im.complete || !im.naturalWidth) return null;
    const c = mk(s.CW, s.CH), x = c.getContext("2d")!;
    const k = Math.max(s.CW / im.naturalWidth, s.CH / im.naturalHeight), dw = im.naturalWidth * k, dh = im.naturalHeight * k;
    const dx = Math.min(0, Math.max(s.CW - dw, s.CW / 2 - dw * w.fx)), dy = Math.min(0, Math.max(s.CH - dh, s.CH / 2 - dh * w.fy));
    try { x.filter = "saturate(.86) sepia(.1) contrast(1.03) brightness(1.02)"; } catch { /* older Safari */ }
    x.drawImage(im, dx, dy, dw, dh);
    return c;
  }, []);

  const draw = useCallback(() => {
    const s = st.current, ctx = cv.current?.getContext("2d");
    const c = s.covers[s.cur];
    if (ctx && c) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.drawImage(c, 0, 0); }
  }, []);

  const buildField = useCallback((oy = 0.5, seed = 1) => {
    const s = st.current;
    s.LH = Math.max(60, Math.round(LW * s.CH / s.CW));
    const f = new Float32Array(LW * s.LH);
    let mn = 1e9, mx = -1e9;
    const ox = LW * 1.02, oyy = s.LH * oy, md = Math.hypot(LW, s.LH);
    for (let y = 0; y < s.LH; y++) for (let x = 0; x < LW; x++) {
      const v = Math.hypot(x - ox, (y - oyy) * 1.15) / md * 0.78 + fbm(x * 0.035, y * 0.035, seed) * 0.55 + fbm(x * 0.12, y * 0.12, seed + 9) * 0.05;
      f[y * LW + x] = v; if (v < mn) mn = v; if (v > mx) mx = v;
    }
    for (let k = 0; k < f.length; k++) f[k] = (f[k] - mn) / (mx - mn);
    s.field = f;
  }, []);

  const size = useCallback(() => {
    const s = st.current, el = vis.current, c = cv.current;
    if (!el || !c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    s.CW = Math.round(el.clientWidth * dpr); s.CH = Math.round(el.clientHeight * dpr);
    if (!s.CW || !s.CH) return;
    c.width = s.CW; c.height = s.CH;
    s.covers = WORLDS.map((_, i) => cover(i));
    buildField();
    draw();
  }, [buildField, cover, draw]);

  const go = useCallback((i: number) => {
    const s = st.current;
    if (s.anim) { cancelAnimationFrame(s.anim); s.anim = 0; s.cur = s.animTo; draw(); }
    if (i === s.cur) return;
    const from = s.cur; s.cur = i; setCur(i);
    const ctx = cv.current?.getContext("2d");
    if (s.rm || !ctx || !s.covers[i] || !s.covers[from]) { draw(); setShown(i); return; }
    const b = btns.current[i]?.getBoundingClientRect(), v = vis.current!.getBoundingClientRect();
    const oy = vis.current!.clientWidth < 700 || !b ? 0.5 : Math.min(0.9, Math.max(0.1, (b.top + b.height / 2 - v.top) / v.height));
    buildField(oy, 1 + Math.floor(Math.random() * 999));
    const { CW, CH, LH } = s, field = s.field!;
    const mC = mk(LW, LH), sC = mk(LW, LH), mid = mk(LW * 3, LH * 3), off = mk(CW, CH), stn = mk(CW, CH);
    const mX = mC.getContext("2d")!, sX = sC.getContext("2d")!, midX = mid.getContext("2d")!, offX = off.getContext("2d")!, stX = stn.getContext("2d")!;
    const mD = mX.createImageData(LW, LH), sD = sX.createImageData(LW, LH);
    const stain = WORLDS[i].stain, lightStain = stain === "#D5C5B1";
    const t0 = performance.now(), D = 1250; let swapped = false;
    s.animTo = i;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / D), t = -0.12 + (1 - Math.pow(1 - p, 2.2)) * 1.24, E = 0.06;
      const a = mD.data, bb = sD.data;
      for (let k = 0, q = 0; k < field.length; k++, q += 4) {
        const f = field[k];
        const r = Math.min(1, Math.max(0, (t - f) / E));
        const fr = Math.min(1, Math.max(0, (t + 0.09 - f) / E));
        const rim = Math.exp(-(((t + 0.02 - f) / 0.03) ** 2));
        a[q + 3] = r * 255;
        bb[q + 3] = Math.min(1, fr * (1 - r) * 0.78 + rim * 0.55 * (1 - r * 0.6)) * 255;
      }
      mX.putImageData(mD, 0, 0); sX.putImageData(sD, 0, 0);
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.drawImage(s.covers[from]!, 0, 0);
      stX.globalCompositeOperation = "source-over"; stX.clearRect(0, 0, CW, CH);
      midX.clearRect(0, 0, mid.width, mid.height); midX.drawImage(sC, 0, 0, mid.width, mid.height); stX.drawImage(mid, 0, 0, CW, CH);
      stX.globalCompositeOperation = "source-in"; stX.fillStyle = stain; stX.fillRect(0, 0, CW, CH);
      ctx.globalCompositeOperation = lightStain ? "source-over" : "multiply"; ctx.globalAlpha = 0.92; ctx.drawImage(stn, 0, 0);
      offX.globalCompositeOperation = "source-over"; offX.clearRect(0, 0, CW, CH);
      midX.clearRect(0, 0, mid.width, mid.height); midX.drawImage(mC, 0, 0, mid.width, mid.height); offX.drawImage(mid, 0, 0, CW, CH);
      offX.globalCompositeOperation = "source-in"; offX.drawImage(s.covers[i]!, 0, 0);
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.drawImage(off, 0, 0);
      if (!swapped && p > 0.22) { setShown(i); swapped = true; }
      if (p < 1) s.anim = requestAnimationFrame(step); else { s.anim = 0; draw(); }
    };
    s.anim = requestAnimationFrame(step);
  }, [buildField, draw]);

  useEffect(() => {
    const s = st.current;
    s.rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.imgs = WORLDS.map((w, i) => {
      const im = new Image();
      im.onload = () => { s.covers[i] = cover(i); if (i === s.cur && !s.anim) draw(); };
      im.src = w.img;
      return im;
    });
    const ro = new ResizeObserver(size); if (vis.current) ro.observe(vis.current);
    const stop = () => { clearInterval(s.auto); s.auto = 0; };
    const touch = () => { s.touched = true; stop(); };
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting && !s.auto && !s.touched && !s.rm) {
          s.auto = setInterval(() => { if (++s.steps >= WORLDS.length) { touch(); return; } go((s.cur + 1) % WORLDS.length); }, 6500);
        }
        if (!e.isIntersecting) stop();
      }
    }, { threshold: 0.5 });
    if (vis.current) io.observe(vis.current);
    window.addEventListener("pointerdown", touch, { once: true });
    window.addEventListener("keydown", touch, { once: true });
    return () => { ro.disconnect(); io.disconnect(); stop(); cancelAnimationFrame(s.anim); window.removeEventListener("pointerdown", touch); window.removeEventListener("keydown", touch); };
  }, [cover, draw, go, size]);

  const fine = () => typeof window !== "undefined" && matchMedia("(hover:hover) and (pointer:fine)").matches;
  const w = WORLDS[shown];
  const words = w.title.split(" ");

  return (
    <section className="o-gate" id="olamot" aria-labelledby="gate-title">
      <div className="o-gate-head">
        <h2 id="gate-title">כמה נשים יש בך?</h2>
        <p>זאת שיודעת. זאת שמתלבטת. זאת שרוצה.<br />וזאת שכבר שנים מחכה שתשאלי אותה.<b>עם מי מהן נתחיל?</b></p>
      </div>
      <div className="o-tabs" role="group" aria-label="ארבעת העולמות">
        {WORLDS.map((x, i) => (
          <button key={x.slug} type="button" aria-pressed={cur === i} style={{ "--c": x.color } as React.CSSProperties} onClick={() => { st.current.touched = true; go(i); }}>{x.title}</button>
        ))}
      </div>
      <div className="o-stage">
        <ol className="o-index" aria-label="ארבעת העולמות">
          {WORLDS.map((x, i) => (
            <li key={x.slug}>
              <button
                ref={(el) => { btns.current[i] = el; }}
                className="o-w" type="button" style={{ "--c": x.color } as React.CSSProperties}
                aria-pressed={cur === i}
                onPointerEnter={() => { if (fine()) { st.current.touched = true; go(i); } }}
                onClick={() => { if (fine() && st.current.cur === i && !st.current.anim) window.location.href = worldHref(x); else go(i); }}
                onKeyDown={(e) => {
                  const k = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
                  if (!k) return; e.preventDefault();
                  const n = (i + k + WORLDS.length) % WORLDS.length; btns.current[n]?.focus(); go(n);
                }}
              >
                <span className="n">0{i + 1}</span>
                <span className="t">{x.title}</span>
                <span className="ar" aria-hidden="true">←</span>
                <span className="q">{x.quote}</span>
              </button>
            </li>
          ))}
        </ol>
        <div
          className="o-visual" ref={vis} style={{ "--c": w.color } as React.CSSProperties}
          onTouchStart={(e) => { swipe.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - swipe.current;
            if (Math.abs(dx) < 45) return;
            st.current.touched = true;
            // RTL: a swipe to the left moves on to the next world
            go((st.current.cur + (dx < 0 ? 1 : -1) + WORLDS.length) % WORLDS.length);
          }}
        >
          <canvas ref={cv} aria-hidden="true" />
          <div className="o-scrim" />
          <div className="o-ov" aria-live="polite" key={shown}>
            <div className="meta"><span>0{shown + 1} / 04</span><span>· {w.sub}</span></div>
            <h3>{words.map((x, k) => <Fragment key={k}>{k > 0 ? " " : null}<span style={{ animationDelay: `${k * 90}ms` }}>{x}</span></Fragment>)}</h3>
            <p className="line">{w.line}</p>
            <Link className="go" href={worldHref(w)}>{w.cta} <i aria-hidden="true">←</i></Link>
          </div>
        </div>
      </div>
      <p className="o-hint">אפשר להחליק בין העולמות</p>
    </section>
  );
}
