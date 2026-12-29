"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "@/components/night/gl";
import styles from "./walk.module.css";

/** Snow in front of everything: near flakes are big, soft and fast, far ones small and slow. */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const c = cv?.getContext("2d");
    if (!cv || !c || prefersStill()) return;
    const flakes = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() ** 2.2, w: Math.random() * 6.3 }));
    let raf = 0;
    let last = performance.now();
    const size = () => {
      cv.width = cv.clientWidth;
      cv.height = cv.clientHeight;
    };
    const draw = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      c.clearRect(0, 0, cv.width, cv.height);
      const gust = 0.6 + 0.4 * Math.sin(t / 2900) * Math.sin(t / 1700);
      c.fillStyle = "#eaf2fb";
      for (const f of flakes) {
        f.y += dt * (0.035 + f.z * 0.16);
        f.x -= dt * (0.02 + f.z * 0.13) * gust + Math.sin(t / 900 + f.w) * 0.0002;
        if (f.y > 1.03) f.y = -0.03;
        if (f.x < -0.03) f.x = 1.03;
        c.globalAlpha = f.z > 0.75 ? 0.28 : 0.35 + f.z * 0.5;
        c.beginPath();
        c.arc(f.x * cv.width, f.y * cv.height, 0.8 + f.z * 5, 0, 7);
        c.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    size();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);
  return <canvas aria-hidden="true" className={styles.snow} ref={ref} />;
}
