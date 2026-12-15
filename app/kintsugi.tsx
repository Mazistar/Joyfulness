"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// A bowl cracks, falls apart, comes back together and the cracks fill with gold. Once, when it comes into view.
const BOWL = (
  <>
    <path d="M18,40 C18,122 72,162 150,162 C228,162 282,122 282,40 Z" fill="url(#kb)" />
    <ellipse cx="150" cy="40" rx="132" ry="15" fill="#e9dfd1" />
    <ellipse cx="150" cy="42" rx="120" ry="10" fill="#cdbba5" />
  </>
);
const C1 = "95,38 105,70 92,95 112,122 104,145 118,161";
const C2 = "205,38 192,66 210,92 188,118 198,140 178,161";

export default function Kintsugi() {
  const [state, setState] = useState("");
  const ref = useRef<HTMLElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setState("");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setState("gilded"); return; }
    const at = (ms: number, s: string) => timers.current.push(setTimeout(() => setState(s), ms));
    at(400, "cracked");
    at(1000, "cracked broken");
    at(2300, "cracked");
    at(3000, "cracked gilded");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    const t = timers.current;
    return () => { io.disconnect(); t.forEach(clearTimeout); };
  }, [play]);

  return (
    <figure className={`o-kin ${state}`} ref={ref}>
      <svg viewBox="-20 0 340 190" aria-hidden="true">
        <defs>
          <linearGradient id="kb" x1="0" x2="1"><stop offset="0" stopColor="#cbb9a2" /><stop offset=".45" stopColor="#F4EFE6" /><stop offset="1" stopColor="#bfa98f" /></linearGradient>
          <linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d58a" /><stop offset=".5" stopColor="#C9A251" /><stop offset="1" stopColor="#9c7a34" /></linearGradient>
          <clipPath id="k1"><polygon points="-20,0 95,0 95,38 105,70 92,95 112,122 104,145 118,161 118,200 -20,200" /></clipPath>
          <clipPath id="k2"><polygon points="95,0 205,0 205,38 192,66 210,92 188,118 198,140 178,161 178,200 118,200 118,161 104,145 112,122 92,95 105,70 95,38" /></clipPath>
          <clipPath id="k3"><polygon points="205,0 320,0 320,200 178,200 178,161 198,140 188,118 210,92 192,66 205,38" /></clipPath>
        </defs>
        <ellipse cx="150" cy="176" rx="110" ry="8" fill="rgba(36,31,29,.12)" />
        <g className="p p1" clipPath="url(#k1)">{BOWL}</g>
        <g className="p p2" clipPath="url(#k2)">{BOWL}</g>
        <g className="p p3" clipPath="url(#k3)">{BOWL}</g>
        <polyline className="crack" points={C1} /><polyline className="crack" points={C2} />
        <polyline className="gold" points={C1} /><polyline className="gold" points={C2} />
      </svg>
      <figcaption>מה שנשבר לא נעלם. הוא נהיה זהב. <button type="button" onClick={play}>שוב ↺</button></figcaption>
    </figure>
  );
}
