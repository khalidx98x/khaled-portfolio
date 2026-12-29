"use client";

import { useEffect, useRef, useState } from "react";
import { StickGuy } from "@/components/stickguy/StickGuy";
import { nolanPreview as copy } from "@/data/nolan-preview";
import styles from "./nolan.module.css";

const FPS = 24;

/** Film timecode, hh:mm:ss:ff at 24 frames a second. */
function timecode(frames: number) {
  const f = Math.max(0, Math.floor(frames));
  const pad = (n: number) => String(n).padStart(2, "0");
  const s = Math.floor(f / FPS);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % FPS)}`;
}

export function NolanHero() {
  const [rewind, setRewind] = useState(false);
  const tcRef = useRef<HTMLSpanElement>(null);
  const rewindRef = useRef(false);

  // the timecode runs forward, and backwards (faster) while he rewinds
  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      frames += (rewindRef.current ? -2.4 : 1) * dt * FPS;
      if (frames < 0) frames = 0;
      if (tcRef.current) tcRef.current.textContent = timecode(frames);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onRewind = (on: boolean) => {
    rewindRef.current = on;
    setRewind(on);
  };

  return (
    <section className={styles.hero} data-rewind={rewind ? "true" : "false"}>
      <StickGuy
        bubbleClassName={styles.bubble}
        className={styles.stage}
        dragLines={copy.dragLines}
        hint={copy.stage.hint}
        hintClassName={styles.hint}
        keyHint={copy.stage.keyHint}
        label={copy.stage.label}
        lines={copy.lines}
        look="marey"
        onRewind={onRewind}
        refuseLines={copy.refuseLines}
        resist={copy.resist}
        rewindLines={copy.rewindLines}
      />
      <div className={styles.copy}>
        <h1 className={styles.title} aria-label={copy.title}>
          <span className={styles.titleInner}>{copy.title}</span>
        </h1>
        <p className={styles.subtitle}>{copy.subtitle}</p>
        <p className={styles.tagline}>{copy.tagline}</p>
      </div>
      <p className={styles.reel}>
        <span>{copy.reel}</span>
        <span className={styles.tc} ref={tcRef}>
          00:00:00:00
        </span>
        <span aria-live="polite" className={styles.rw}>
          {rewind ? copy.rewinding : ""}
        </span>
      </p>
      <div aria-hidden="true" className={styles.grain} />
    </section>
  );
}
