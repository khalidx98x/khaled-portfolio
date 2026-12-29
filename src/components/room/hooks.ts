"use client";

import { useEffect, type RefObject } from "react";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Smoothed pointer position on an element, as CSS variables:
 * --mx and --my from -1 to 1 (for parallax), --lx and --ly in % (for light).
 * Nothing runs while the element is off screen or when motion is reduced.
 */
export function usePointerLight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = still();
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;
    const paint = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (!calm) {
        el.style.setProperty("--mx", x.toFixed(4));
        el.style.setProperty("--my", y.toFixed(4));
      }
      el.style.setProperty("--lx", `${((x + 1) * 50).toFixed(2)}%`);
      el.style.setProperty("--ly", `${((y + 1) * 50).toFixed(2)}%`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(paint) : 0;
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = ((e.clientX - b.left) / b.width) * 2 - 1;
      ty = ((e.clientY - b.top) / b.height) * 2 - 1;
      raf ||= requestAnimationFrame(paint);
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      raf ||= requestAnimationFrame(paint);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}
