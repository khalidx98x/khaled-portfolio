"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./night.module.css";

/** The lift: a cage on a cable that follows the scroll, and a link for every floor. */
export function Lift({ stops }: { stops: { id: string; label: string }[] }) {
  const nav = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const floors = stops.map((s) => document.getElementById(s.id));
    let raf = 0;
    const read = () => {
      raf = 0;
      const h = window.innerHeight;
      let pos = 0;
      floors.forEach((f, i) => {
        if (!f || i === 0) return;
        const top = f.getBoundingClientRect().top;
        if (top < h) pos = i - 1 + Math.min(1, Math.max(0, 1 - top / h));
      });
      nav.current?.style.setProperty("--at", String(pos));
      setAt(Math.round(pos));
    };
    const on = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [stops]);

  return (
    <nav aria-label="Floors" className={styles.lift} ref={nav}>
      <span aria-hidden="true" className={styles.cage} />
      <ol>
        {stops.map((s, i) => (
          <li key={s.id}>
            <a aria-current={i === at ? "true" : undefined} href={`#${s.id}`}>
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
