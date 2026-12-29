"use client";

import { useEffect, useRef } from "react";
import styles from "./room.module.css";

/** Dust floating in the light. Pauses off screen, hidden when motion is reduced. */
export function Dust({ count = 46, color = "255 224 170" }: { count?: number; color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext("2d");
    if (!c || !g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, w = 0, h = 0;
    const dpr = Math.min(2, window.devicePixelRatio);
    const size = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const motes = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, p: Math.random() * 6.3
    }));
    const draw = (now: number) => {
      const t = now / 1000;
      g.clearRect(0, 0, w, h);
      for (const m of motes) {
        const x = ((m.x + t * 0.006 * m.z + Math.sin(t * 0.3 + m.p) * 0.01) % 1) * w;
        const y = (((m.y - t * 0.008 * m.z) % 1) + 1) % 1 * h;
        g.fillStyle = `rgb(${color} / ${(0.12 + 0.4 * m.z * (0.5 + 0.5 * Math.sin(t * 0.9 + m.p))).toFixed(3)})`;
        g.beginPath();
        g.arc(x, y, 0.7 + m.z * 1.6, 0, 6.3);
        g.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    const ro = new ResizeObserver(size);
    ro.observe(c);
    io.observe(c);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count, color]);
  return <canvas aria-hidden="true" className={styles.dust} ref={ref} />;
}
