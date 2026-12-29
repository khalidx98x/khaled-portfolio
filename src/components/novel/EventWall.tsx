"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type CSSProperties } from "react";
import { play } from "@/components/novel/sfx";
import { novel } from "@/data/novel-site";
import { room } from "@/data/room-site";
import { Dust } from "@/components/room/Dust";
import { usePointerLight } from "@/components/room/hooks";
import wall from "@/components/room/room.module.css";
import styles from "./novel.module.css";

/** Where each pass hangs, in % of the wall, and how crooked it is. The middle stays free for him. */
const PINS = [
  { x: 12, y: 24, t: -3 }, { x: 31, y: 30, t: 2 }, { x: 69, y: 30, t: -2 }, { x: 88, y: 24, t: 2.5 },
  { x: 14, y: 68, t: 2 }, { x: 86, y: 68, t: -2.5 }
];
/** the client note hangs top centre, above his head */
const NOTE = { x: 50, y: 14, t: -1.5 };
const STRINGS = [[0, 1], [1, 6], [6, 2], [2, 3], [0, 4], [1, 4], [3, 5], [2, 5]];

/**
 * The events he designed for, pinned on the wall from After hours.
 * Red string ties the passes together; the pair you point at lights up.
 */
export function EventWall() {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState<number | null>(null);
  const { logos, clients, clientsTitle } = novel.platforms;
  const pins = [...PINS.slice(0, logos.length), NOTE];
  usePointerLight(stage);
  const at = (p: { x: number; y: number; t: number }) => ({ "--x": `${p.x}%`, "--y": `${p.y}%`, "--t": `${p.t}deg` }) as CSSProperties;
  return (
    <div className={`${wall.wallStage} ${styles.eventWall}`} ref={stage} style={{ backgroundImage: `url(${room.art.wall})` }}>
      <svg aria-hidden="true" className={wall.strings} preserveAspectRatio="none" viewBox="0 0 100 100">
        {STRINGS.filter(([a, b]) => pins[a] && pins[b]).map(([a, b]) => (
          <line data-on={near === a || near === b} key={`${a}-${b}`} vectorEffect="non-scaling-stroke" x1={pins[a].x} x2={pins[b].x} y1={pins[a].y - 10} y2={pins[b].y - 10} />
        ))}
      </svg>
      <ul className={styles.wallPasses}>
        {logos.map((logo, i) => (
          <li
            className={styles.pass}
            key={logo.name}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { setNear(i); play("tick"); } }}
            onPointerLeave={() => setNear(null)}
            style={at(PINS[i])}
          >
            <span aria-hidden="true" className={styles.passHole} />
            <span className={styles.passLogo}>{logo.assetPath ? <img alt={logo.name} loading="lazy" src={logo.assetPath} /> : logo.display}</span>
            <span className={styles.passName}>{logo.name}</span>
            <span aria-hidden="true" className={styles.passBar} />
          </li>
        ))}
        <li className={styles.clientNote} data-pin="" style={at(NOTE)}>
          <p className={styles.clientTitle}>{clientsTitle}</p>
          <ul>
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </li>
      </ul>
      <img alt="Khaled's character seen from behind, looking at the wall" className={wall.manBack} loading="lazy" src={room.art.back} />
      <span aria-hidden="true" className={wall.torch} />
      <Dust />
    </div>
  );
}
