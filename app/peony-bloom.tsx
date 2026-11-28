"use client";

import { useEffect, useRef } from "react";

type Layer = { n: number; L: number; W: number; d: number; tip: string; base: string; p: { a: number; j: number; ph: number; w: number }[] };

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildLayers(): { layers: Layer[]; sepals: { a: number; j: number }[] } {
  const R = rng(7);
  const spec: Omit<Layer, "p">[] = [
    { n: 6, L: 200, W: 170, d: 0, tip: "#f7dcd8", base: "#d98a98" },
    { n: 7, L: 178, W: 150, d: 0.1, tip: "#f5d2d0", base: "#cf7489" },
    { n: 8, L: 152, W: 126, d: 0.2, tip: "#f2c6c8", base: "#c2607a" },
    { n: 9, L: 126, W: 104, d: 0.3, tip: "#eeb9bf", base: "#b44d6b" },
    { n: 10, L: 100, W: 82, d: 0.4, tip: "#e9aab4", base: "#a23c5d" },
    { n: 11, L: 74, W: 60, d: 0.5, tip: "#e39aaa", base: "#8f2f50" },
    { n: 12, L: 50, W: 40, d: 0.6, tip: "#dc8a9e", base: "#7a2645" },
    { n: 16, L: 34, W: 26, d: 0.66, tip: "#e7a3b3", base: "#72243D" },
    { n: 14, L: 22, W: 18, d: 0.72, tip: "#efb8c4", base: "#72243D" },
  ];
  const layers = spec.map((ly, li) => ({
    ...ly,
    p: Array.from({ length: ly.n }, (_, i) => ({
      a: ((i + (li % 2 ? 0.5 : 0)) / ly.n) * Math.PI * 2 + (R() - 0.5) * 0.25,
      j: 0.85 + R() * 0.3,
      ph: R() * 10,
      w: 0.85 + R() * 0.3,
    })),
  }));
  const sepals = [0, 1, 2, 3, 4].map((i) => ({ a: (i / 5) * Math.PI * 2 + 0.3, j: 0.9 + R() * 0.2 }));
  return { layers, sepals };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const cl = (v: number) => Math.max(0, Math.min(1, v));

function drawPetal(x: CanvasRenderingContext2D, l: number, w: number, ph: number, ly: Layer, ruf: number) {
  x.beginPath();
  x.moveTo(0, 0);
  x.bezierCurveTo(-w * 0.62, -l * 0.18, -w * 0.6, -l * 0.66, -w * 0.42, -l * 0.88);
  const N = 14;
  for (let k = 1; k <= N; k++) {
    const u = k / N;
    const px = -w * 0.42 + u * w * 0.84;
    const py = -l * (0.88 + 0.14 * Math.sin(Math.PI * u)) - ruf * l * 0.035 * Math.sin(u * Math.PI * 5 + ph) * Math.sin(Math.PI * u);
    x.quadraticCurveTo(px - (w * 0.84) / N / 2, py - ruf * l * 0.02 * Math.cos(u * 9 + ph), px, py);
  }
  x.bezierCurveTo(w * 0.6, -l * 0.66, w * 0.62, -l * 0.18, 0, 0);
  x.closePath();
  const g = x.createLinearGradient(0, 0, 0, -l);
  g.addColorStop(0, ly.base);
  g.addColorStop(0.55, ly.tip);
  g.addColorStop(1, ly.tip);
  x.globalAlpha = 0.97;
  x.shadowColor = "rgba(90,24,48,.22)";
  x.shadowBlur = 10;
  x.shadowOffsetY = 3;
  x.fillStyle = g;
  x.fill();
  x.shadowColor = "transparent";
  x.strokeStyle = "rgba(114,36,61,.22)";
  x.lineWidth = 0.7;
  x.stroke();
  x.strokeStyle = "rgba(114,36,61,.10)";
  x.lineWidth = 0.6;
  for (const v of [-0.22, 0, 0.22]) {
    x.beginPath();
    x.moveTo(0, -l * 0.06);
    x.quadraticCurveTo(w * v * 0.8, -l * 0.45, w * v * 1.2, -l * 0.8);
    x.stroke();
  }
  x.globalAlpha = 1;
}

export default function PeonyBloom() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { layers, sepals } = buildLayers();
    const W = 680, H = 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W / 2, H / 2);
      const so = ease(cl(t / 0.5));
      for (const s of sepals) {
        ctx.save();
        ctx.rotate(s.a);
        const l = (70 + 40 * so) * s.j, w = 34;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-w, -l * 0.3, -w * 0.5, -l * 0.85, 0, -l);
        ctx.bezierCurveTo(w * 0.5, -l * 0.85, w, -l * 0.3, 0, 0);
        ctx.fillStyle = "#8a9466";
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.restore();
      }
      layers.forEach((ly, li) => {
        const o = ease(cl((t - ly.d) / 0.42));
        const cup = li > 3 ? 0.72 : 1;
        for (const p of ly.p) {
          ctx.save();
          ctx.rotate(p.a + (1 - o) * 0.5);
          drawPetal(ctx, ly.L * p.j * (0.3 + 0.7 * cup * o), ly.W * p.w * (0.55 + 0.45 * o), p.ph, ly, 0.4 + 0.6 * o + (li > 5 ? 0.8 : 0));
          ctx.restore();
        }
      });
      const st = cl((t - 0.82) / 0.18);
      if (st > 0) {
        ctx.globalAlpha = st;
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4, r = 6 + (i % 5) * 3.2;
          ctx.fillStyle = i % 3 ? "#C9A251" : "#b8893d";
          ctx.beginPath();
          ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1.8, 0, 7);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    };

    const host = canvas.parentElement;
    const setVar = (t: number) => host?.style.setProperty("--bloom", t.toFixed(3));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { draw(1); setVar(1); return; }

    let raf = 0, last = -1;
    const update = () => {
      raf = 0;
      const r = canvas.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = cl((vh - r.top - r.height * 0.3) / (vh * 0.6));
      if (Math.abs(t - last) > 0.002) { draw(t); setVar(t); last = t; }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="peony-bloom" aria-hidden="true" />;
}
