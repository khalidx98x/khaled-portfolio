"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type CSSProperties } from "react";
import { play } from "@/components/novel/sfx";
import { novel } from "@/data/novel-site";
import { room } from "@/data/room-site";
import { Dust } from "./Dust";
import { usePointerLight } from "./hooks";
import { usePick } from "./Options";
import styles from "./room.module.css";

/** Where each photo floats, in % of the scene. z is how near it is: near ones are bigger, blurrier and move more. */
type Place = { x: number; y: number; z: number; t: number };
const FIELD: Place[] = [
  { x: 43, y: 17, z: 0.5, t: -14 }, { x: 63, y: 14, z: 0.6, t: 10 }, { x: 79, y: 25, z: 0.8, t: -8 },
  { x: 92, y: 48, z: 1.15, t: 14 }, { x: 72, y: 56, z: 0.7, t: 7 }, { x: 84, y: 79, z: 1, t: -12 },
  { x: 65, y: 84, z: 0.65, t: 16 }, { x: 41, y: 83, z: 0.8, t: -9 }, { x: 94, y: 13, z: 0.65, t: 6 }
];
const WINDOW: Place[] = [
  { x: 40, y: 15, z: 0.65, t: 9 }, { x: 65, y: 19, z: 0.7, t: -10 }, { x: 77, y: 33, z: 0.85, t: 8 },
  { x: 92, y: 22, z: 0.7, t: -6 }, { x: 73, y: 62, z: 0.9, t: -9 }, { x: 88, y: 57, z: 0.8, t: 10 },
  { x: 91, y: 84, z: 1.1, t: -7 }, { x: 70, y: 87, z: 0.75, t: 12 }, { x: 39, y: 47, z: 0.55, t: -13 }
];

function Story() {
  const a = novel.about;
  return (
    <div className={styles.story}>
      <h2 className={styles.h2}>{a.title}</h2>
      <p>{a.body}</p>
      <p className={styles.hintLine}>{room.about.hint}</p>
    </div>
  );
}

/** Photos drifting around him. Catch one and it comes to you with its part of the story. */
function Prints({ places }: { places: Place[] }) {
  const [held, setHeld] = useState<number | null>(null);
  return (
    <ul
      className={styles.flying}
      data-held={held !== null}
      onKeyDown={(e) => { if (e.key === "Escape") setHeld(null); }}
    >
      {room.about.prints.map((p, i) => {
        const at = places[i];
        const on = held === i;
        return (
          <li data-near={at.z > 0.95} data-on={on} key={p.t} style={{ "--x": `${at.x}%`, "--y": `${at.y}%`, "--z": at.z, "--t": `${at.t}deg`, "--i": i } as CSSProperties}>
            <button aria-expanded={on} aria-label={on ? `${p.t}. ${room.about.putBack}` : p.t} onClick={() => { setHeld(on ? null : i); play(on ? "click" : "flip"); }} type="button">
              <img alt="" loading="lazy" src={p.img} />
              <span aria-live="polite">
                <b>{p.t}</b>
                {on ? <em>{p.d}</em> : null}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Options 1 to 3 share the photos; the place and the figure change. */
function PhotoScene({ kind }: { kind: "field" | "window" | "real" }) {
  const stage = useRef<HTMLDivElement>(null);
  usePointerLight(stage);
  return (
    <div className={styles.aboutStage} data-kind={kind} ref={stage}>
      {kind === "real" ? (
        <>
          <span aria-hidden="true" className={styles.sun} />
          <img alt={novel.about.photoAlt.replace(" in a white jacket", ", arms crossed")} className={styles.realMe} loading="lazy" src={room.art.real} />
        </>
      ) : (
        <img
          alt={kind === "field" ? "Khaled's character standing in a wide field at golden hour, seen from above" : "Khaled's character by an old window at golden hour"}
          className={styles.aboutBg}
          loading="lazy"
          src={kind === "field" ? room.art.field : room.art.window}
        />
      )}
      <Dust />
      <Prints places={kind === "field" ? FIELD : WINDOW} />
      <Story />
      {kind === "real" ? <p className={styles.realCap}>{room.about.real}</p> : null}
    </div>
  );
}

/** Option 4: four framed jobs on old wallpaper, one shadow walking past all of them. */
function Shadow() {
  const stage = useRef<HTMLDivElement>(null);
  usePointerLight(stage);
  const a = novel.about;
  return (
    <div className={styles.paperWall} ref={stage}>
      <span aria-hidden="true" className={styles.sunbeam} />
      <ol className={styles.jobs}>
        {a.path.map((p, i) => (
          <li key={p.t}>
            <img alt="" loading="lazy" src={room.about.prints[i].img} />
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </li>
        ))}
      </ol>
      <div className={styles.bigFrame}>
        <h2 className={styles.h2}>{a.title}</h2>
        <p>{a.body}</p>
        <b>{room.about.shadowTitle}</b>
      </div>
      <img alt="" className={styles.wallShadow} loading="lazy" src={room.art.back} />
      <Dust />
    </div>
  );
}

export function About() {
  const pick = usePick("about");
  return [
    <PhotoScene key="a" kind="field" />,
    <PhotoScene key="b" kind="window" />,
    <PhotoScene key="c" kind="real" />,
    <Shadow key="d" />
  ][pick];
}
