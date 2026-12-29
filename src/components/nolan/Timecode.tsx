"use client";

import { useEffect, useRef } from "react";

const FPS = 24;

/** A film timecode (hh:mm:ss:ff) that counts up from page load. */
export function Timecode({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const start = performance.now();
    const pad = (n: number) => String(n).padStart(2, "0");
    const id = window.setInterval(() => {
      const f = Math.floor(((performance.now() - start) / 1000) * FPS);
      const s = Math.floor(f / FPS);
      if (ref.current) {
        ref.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % FPS)}`;
      }
    }, 1000 / FPS);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className={className} ref={ref}>
      00:00:00:00
    </span>
  );
}
