"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { complete } from "@/components/novel/quests";
import { play } from "@/components/novel/sfx";
import { novel } from "@/data/novel-site";
import { room, type Spot } from "@/data/room-site";
import { Dust } from "./Dust";
import { usePointerLight } from "./hooks";
import { usePick } from "./Options";
import styles from "./room.module.css";

const at = (s: Spot) => ({ "--x": `${s.x}%`, "--y": `${s.y}%`, "--r": `${s.r}cqw` }) as CSSProperties;

function Actions() {
  const h = novel.hero;
  return (
    <div className={styles.actions}>
      <a className={styles.btn} href={h.primary.href} onClick={() => play("pop")}>{h.primary.label}</a>
      <a className={styles.btnGhost} href={h.secondary.href} onClick={() => play("pop")}>{h.secondary.label}</a>
    </div>
  );
}

function Title({ className }: { className?: string }) {
  return (
    <h1 className={`${styles.h1} ${className ?? ""}`}>
      {novel.hero.title.map((l) => <span key={l}>{l}</span>)}
    </h1>
  );
}

/** Option 1: his room at night. The camera leans toward whatever you tap, and it lights up. */
export function DarkRoom({ actions = <Actions /> }: { actions?: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [pick, setPick] = useState<string | null>(null);
  const [warm, setWarm] = useState<string | null>(null);
  const [day, setDay] = useState(false);
  const [line, setLine] = useState(0);
  usePointerLight(stage);
  const spots = room.hero.spots;
  const cur = spots.find((s) => s.id === pick) ?? null;
  const lit = spots.find((s) => s.id === (warm ?? pick)) ?? null;

  useEffect(() => {
    const t = window.setInterval(() => setLine((l) => (l + 1) % novel.hero.title.length), 2400);
    return () => window.clearInterval(t);
  }, []);

  const tap = (s: Spot) => {
    if (s.id === pick) return setPick(null);
    setPick(s.id);
    if (s.lamp) {
      setDay((d) => !d);
      play("cord");
      complete("cord");
    } else play(s.id === "tv" ? "whoosh" : "pop");
    if (s.secret) complete("office");
  };
  const close = () => {
    const from = pick;
    setPick(null);
    play("click");
    stage.current?.querySelector<HTMLElement>(`[data-spot="${from}"]`)?.focus();
  };

  return (
    <div
      className={styles.roomStage}
      data-day={day}
      data-open={cur ? "true" : "false"}
      onKeyDown={(e) => { if (e.key === "Escape" && cur) close(); }}
      ref={stage}
      style={{ "--fx": cur ? cur.x / 100 : 0.58, "--ox": `${cur?.x ?? 58}%`, "--oy": `${cur?.y ?? 48}%` } as CSSProperties}
    >
      <div className={styles.cam}>
        <div className={styles.lens}>
          <img alt="Khaled's room at night: a desk by a rainy window, a pinned board, an old television glowing red, shelves and a football" className={styles.roomDark} src={room.art.room} />
          <img alt="" className={styles.roomLit} data-on={lit ? "true" : "false"} src={room.art.room} style={lit ? at(lit) : undefined} />
          <span aria-hidden="true" className={styles.tvText} key={line}>{novel.hero.title[line]}</span>
          <img alt="" className={styles.roomPendant} src="/media/novel/gear/pendant.webp" />
          {spots.map((s) => (
            <button
              aria-label={s.label}
              aria-pressed={pick === s.id}
              className={styles.spot}
              data-secret={s.secret ? "true" : undefined}
              data-spot={s.id}
              key={s.id}
              onBlur={() => setWarm(null)}
              onClick={() => tap(s)}
              onFocus={() => setWarm(s.id)}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") { setWarm(s.id); play("tick"); } }}
              onPointerLeave={() => setWarm(null)}
              style={at(s)}
              type="button"
            />
          ))}
        </div>
      </div>
      <Dust />
      <div className={styles.roomCopy}>
        <Title />
        <p>{novel.hero.sub}</p>
        {actions}
        <small>{room.hero.hint}</small>
      </div>
      <div aria-live="polite" className={styles.noteWrap}>
        {cur ? (
          <div className={styles.note} key={cur.id}>
            <b>{cur.label}</b>
            <p>{cur.text}</p>
            <div>
              {cur.href ? <a className={styles.btn} href={cur.href} onClick={() => play("pop")}>{cur.go}</a> : null}
              <button className={styles.textBtn} onClick={close} type="button">{room.hero.back}</button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Option 2: up close. The old TV says it, he watches. */
function RedTv() {
  const stage = useRef<HTMLDivElement>(null);
  usePointerLight(stage);
  return (
    <div className={styles.tvStage} ref={stage}>
      <div className={styles.cam}>
        <div className={styles.lens}>
          <img alt="A big old wooden television, its screen glowing red" src={room.art.tv} />
          <div className={styles.screen}>
            <Title />
            <svg aria-hidden="true" viewBox="0 0 220 40"><path d="M4 30 C 40 4, 62 6, 54 22 S 96 2, 104 12 S 96 34, 122 22 S 180 8, 216 14" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" /></svg>
          </div>
          <span aria-hidden="true" className={styles.scan} />
        </div>
      </div>
      <img alt="Khaled's character watching from a chair, hands behind his head" className={styles.tvMan} src={room.art.sit} />
      <Dust color="255 120 100" />
      <div className={styles.tvCopy}>
        <p>{novel.hero.sub}</p>
        <Actions />
      </div>
    </div>
  );
}

/** Option 3: daylight. Ink, paper and a red backpack. */
function Bench() {
  const stage = useRef<HTMLDivElement>(null);
  usePointerLight(stage);
  return (
    <div className={styles.benchStage} ref={stage}>
      <img alt="Khaled's character on a park bench in autumn, a red backpack beside him" src={room.art.bench} />
      <span aria-hidden="true" className={styles.leaves}>{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span>
      <div className={styles.benchCopy}>
        <Title />
        <p>{novel.hero.sub}</p>
        <Actions />
      </div>
    </div>
  );
}

export function Hero() {
  const pick = usePick("hero");
  return [<DarkRoom key="a" />, <RedTv key="b" />, <Bench key="c" />][pick];
}
