"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { play } from "@/components/novel/sfx";
import { novel } from "@/data/novel-site";
import { room } from "@/data/room-site";
import { usePick } from "./Options";
import styles from "./room.module.css";

const steps = novel.story.panels.map((p, i) => ({ ...p, shot: room.story.shots[i], alt: room.story.alts[i] }));

/** Option 1: a page of wide film panels, with the line at the bottom like a subtitle. */
export function FilmPanels() {
  return (
    <ol className={styles.panels}>
      {steps.map((s) => (
        <li key={s.k}>
          <div className={styles.shot}><img alt={s.alt} loading="lazy" src={s.shot} /></div>
          <figure className={styles.evidence}><img alt={room.story.evidence} loading="lazy" src={s.img} /></figure>
          <div className={styles.line}>
            <h3>{s.t}</h3>
            <p>{s.cap}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Option 2: one scene that stays still while you scroll through the five shots. */
function LongShot() {
  const ref = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(0.9999, -b.top / (b.height - window.innerHeight)));
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--in", ((p * steps.length) % 1).toFixed(4));
      setNow(Math.floor(p * steps.length));
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className={styles.long} ref={ref} style={{ "--n": steps.length } as CSSProperties}>
      <div className={styles.longView}>
        {steps.map((s, i) => (
          <img alt={i === now ? s.alt : ""} data-on={i === now} key={s.k} src={s.shot} />
        ))}
        <ol className={styles.subs}>
          {steps.map((s, i) => (
            <li data-on={i === now} key={s.k}>
              <h3>{s.t}</h3>
              <p>{s.cap}</p>
            </li>
          ))}
        </ol>
        <span aria-hidden="true" className={styles.timeline} />
      </div>
    </div>
  );
}

/** Option 3: a watch with five marks. Move the hand, see that part of the night. */
function Watch() {
  const [now, setNow] = useState(0);
  const turn = -72 + now * 36;
  const s = steps[now];
  const pick = (i: number) => { setNow(i); play("tick"); };
  return (
    <div className={styles.watch}>
      <div className={styles.dial}>
        <svg aria-hidden="true" viewBox="-100 -100 200 200">
          <circle className={styles.dialRim} r="97" />
          <circle className={styles.dialFace} r="86" />
          {Array.from({ length: 60 }, (_, i) => (
            <line data-big={i % 5 === 0} key={i} transform={`rotate(${i * 6})`} y1="-83" y2={i % 5 === 0 ? "-72" : "-78"} />
          ))}
          <g className={styles.hand} style={{ transform: `rotate(${turn}deg)` }}>
            <path d="M-3 16 L-2 -56 L0 -64 L2 -56 L3 16 Z" />
          </g>
          <g className={styles.handSmall} style={{ transform: `rotate(${turn * 0.5 + 160}deg)` }}>
            <path d="M-4 10 L-3 -38 L0 -44 L3 -38 L4 10 Z" />
          </g>
          <circle className={styles.dialPin} r="6" />
        </svg>
        {steps.map((x, i) => (
          <button aria-pressed={now === i} key={x.k} onClick={() => pick(i)} style={{ "--a": `${-72 + i * 36}deg` } as CSSProperties} type="button">
            {x.t}
          </button>
        ))}
      </div>
      <div aria-live="polite" className={styles.watchShot} key={now}>
        <div className={styles.shot}><img alt={s.alt} src={s.shot} /></div>
        <figure className={styles.evidence}><img alt={room.story.evidence} src={s.img} /></figure>
        <h3>{s.t}</h3>
        <p>{s.cap}</p>
      </div>
    </div>
  );
}

export function Process() {
  const pick = usePick("story");
  return [<FilmPanels key="a" />, <LongShot key="b" />, <Watch key="c" />][pick];
}
