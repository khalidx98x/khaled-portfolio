"use client";

import type { CSSProperties } from "react";
import { doodleLab } from "@/data/doodle-lab";
import styles from "./lab.module.css";

/** The ink palette the language board is drawn in. */
const INK = "#121110";
const ACCENT = "#e0662b";
const PAPER = "#f3eee2";
const vars = (extra: Record<string, string>) => ({ "--ink": INK, "--accent": ACCENT, "--paper": PAPER, ...extra }) as CSSProperties;

/* ---------------- effects kit: each sprite plays a few stepped drawings ---------------- */

function star(x: number, y: number, s: number) {
  return `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`;
}

const SPRITES = [
  <g className={styles.fxSlide} fill="none" key="speed" stroke={INK} strokeLinecap="round" strokeWidth={3}>
    <path d="M10 30 L80 28 M24 46 L96 45 M6 62 L70 63 M30 78 L90 80" />
  </g>,
  <path
    className={styles.fxPop}
    d="M50 8 L58 34 L86 22 L68 46 L94 58 L64 62 L72 92 L50 70 L28 92 L34 62 L6 58 L32 46 L14 22 L42 34 Z"
    fill={ACCENT}
    key="impact"
    stroke={INK}
    strokeLinejoin="round"
    strokeWidth={3}
  />,
  <g className={styles.fxPuff} fill="none" key="dust" stroke={INK} strokeWidth={2.6}>
    <path d="M14 80 C4 72 12 58 24 64 C26 52 42 52 44 64 C54 58 62 72 52 80 Z" />
    <path d="M60 70 C56 62 64 56 70 60 C74 52 86 56 84 64 C92 66 90 76 82 76 Z" />
    <circle cx={88} cy={50} r={4} />
  </g>,
  <g className={styles.fxJitter} fill="none" key="zaps" stroke={INK} strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.4}>
    <path d="M16 18 L28 26 L20 32 L34 42" />
    <path d="M84 16 L72 26 L82 30 L68 42" />
    <path d="M20 78 L34 70 L30 82 L44 76" />
  </g>,
  <g className={styles.fxTwinkle} key="sparkles" stroke={INK} strokeLinejoin="round" strokeWidth={2}>
    <path d={star(36, 40, 22)} fill={ACCENT} />
    <path d={star(74, 70, 12)} fill={INK} />
    <path d={star(76, 24, 7)} fill="none" />
  </g>,
  <g className={styles.fxSmear} fill={INK} key="smear">
    <path d="M8 52 C30 40 60 38 88 44 C94 46 94 56 88 58 C60 62 30 62 8 56 Z" opacity={0.25} />
    <path d="M40 50 C56 44 72 44 86 46 C92 48 92 56 86 58 C72 60 56 58 40 54 Z" opacity={0.55} />
    <circle cx={88} cy={51} r={9} />
  </g>
];

export function EffectsKit() {
  return (
    <ul className={styles.fxGrid}>
      {SPRITES.map((sprite, i) => (
        <li key={doodleLab.effects[i]}>
          <svg filter="url(#lab-boil)" viewBox="0 0 100 100">
            {sprite}
          </svg>
          <span className={styles.tag}>{doodleLab.effects[i]}</span>
        </li>
      ))}
    </ul>
  );
}

export function Sfx() {
  return (
    <ul className={styles.sfxRow}>
      {doodleLab.sfx.map((word, i) => (
        <li className={styles.sfx} key={word} style={vars({ "--tilt": `${[-7, 4, -3, 6][i]}deg` })}>
          {word}
        </li>
      ))}
    </ul>
  );
}

/** Caption boxes: the designer and the builder talking over the page. */
export function Voices() {
  return (
    <ol className={styles.voices}>
      {doodleLab.voices.map((v, i) => (
        <li className={styles.voice} data-who={v.who} key={v.line} style={vars({ "--tilt": `${[-1.5, 1.2, -0.8][i]}deg` })}>
          <span className={styles.voiceWho}>{v.who}</span>
          {v.line}
        </li>
      ))}
    </ol>
  );
}
