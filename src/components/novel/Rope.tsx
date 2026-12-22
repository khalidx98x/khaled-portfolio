"use client";

import { useEffect, useRef } from "react";

const N = 12;
const SEG = 9;

/**
 * A real rope for the light switch: a little verlet chain hanging from the header.
 * Grab the knob anywhere, swing it, stretch it. Pull it far enough and let go to flip.
 * Keyboard: Enter or Space on the knob flips, and the rope gets a tug.
 */
export function Rope({ dark, onFlip, onPulled }: { dark: boolean; onFlip: () => void; onPulled?: () => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const knob = useRef<HTMLButtonElement>(null);
  const flip = useRef(onFlip);
  const pulled = useRef(onPulled);
  useEffect(() => {
    flip.current = onFlip;
    pulled.current = onPulled;
  }, [onFlip, onPulled]);

  useEffect(() => {
    const el = svg.current;
    const k = knob.current;
    if (!el || !k) return;
    const path = el.querySelector("path");
    if (!path) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ax = 30;
    const pts = Array.from({ length: N }, (_, i) => ({ x: ax, y: i * SEG, px: ax, py: i * SEG }));
    let grab: { x: number; y: number } | null = null;
    let stretch = 0;
    let armed = false;

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      grab = local(e);
      k.setPointerCapture(e.pointerId);
      k.dataset.grab = "true";
    };
    const move = (e: PointerEvent) => {
      if (grab) grab = local(e);
    };
    const up = () => {
      if (!grab) return;
      grab = null;
      k.dataset.grab = "false";
      if (armed) { flip.current(); pulled.current?.(); }
      armed = false;
    };
    const tug = () => {
      const last = pts[N - 1];
      last.py = last.y - 26;
      last.px = last.x + (Math.random() - 0.5) * 30;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tug();
        flip.current();
        pulled.current?.();
      }
    };
    const click = (e: MouseEvent) => {
      // a plain click (no drag) still works
      if (e.detail > 0 && stretch < 6) { tug(); flip.current(); pulled.current?.(); }
    };
    k.addEventListener("pointerdown", down);
    k.addEventListener("pointermove", move);
    k.addEventListener("pointerup", up);
    k.addEventListener("pointercancel", up);
    k.addEventListener("keydown", key);
    k.addEventListener("click", click);

    let raf = 0;
    const step = () => {
      for (let i = 1; i < N; i++) {
        const p = pts[i];
        const vx = (p.x - p.px) * 0.97;
        const vy = (p.y - p.py) * 0.97;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + 0.6;
      }
      const last = pts[N - 1];
      if (grab) {
        last.x = grab.x;
        last.y = grab.y;
      }
      for (let it = 0; it < 6; it++) {
        pts[0].x = ax;
        pts[0].y = 0;
        for (let i = 0; i < N - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          // a bit of give: the rope stretches when yanked
          const rest = grab ? SEG * 1.25 : SEG;
          if (d <= rest) continue;
          const diff = (d - rest) / d;
          const fixedA = i === 0;
          const fixedB = grab !== null && i + 1 === N - 1;
          const ka = fixedA ? 0 : fixedB ? 1 : 0.5;
          const kb = fixedB ? 0 : fixedA ? 1 : 0.5;
          a.x += dx * diff * ka;
          a.y += dy * diff * ka;
          b.x -= dx * diff * kb;
          b.y -= dy * diff * kb;
        }
      }
      stretch = Math.max(0, last.y - (N - 1) * SEG);
      armed = grab !== null && stretch > 26;
      k.dataset.armed = String(armed);
      path.setAttribute("d", `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")}`);
      k.style.transform = `translate(${last.x - 13}px, ${last.y + 8}px)`;
      raf = requestAnimationFrame(step);
    };
    if (reduce) {
      path.setAttribute("d", `M${ax} 0 L${ax} ${(N - 1) * SEG}`);
      k.style.transform = `translate(${ax - 13}px, ${(N - 1) * SEG + 8}px)`;
    } else raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      k.removeEventListener("pointerdown", down);
      k.removeEventListener("pointermove", move);
      k.removeEventListener("pointerup", up);
      k.removeEventListener("pointercancel", up);
      k.removeEventListener("keydown", key);
      k.removeEventListener("click", click);
    };
  }, []);

  return (
    <div className="novel-rope" style={{ position: "relative", width: 60, height: 150 }}>
      <svg aria-hidden="true" height="150" ref={svg} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }} width="60">
        <path d="" fill="none" stroke="var(--ink)" strokeLinecap="round" strokeWidth="2.5" />
      </svg>
      <button
        aria-label={dark ? "Pull the cord for day mode" : "Pull the cord for night mode"}
        aria-pressed={dark}
        className="novel-knob"
        ref={knob}
        type="button"
      />
    </div>
  );
}
