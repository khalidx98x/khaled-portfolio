"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { beanieFrames, beanieSetScale, doodleLab, type BeanieAction, type FrameName } from "@/data/doodle-lab";
import styles from "./lab.module.css";

/** Standing height of the kid on screen, in px. */
const SIZE = 250;
/** Source px of a standing figure in the "pose" sheet; everything scales from this. */
const POSE_STANDING = 330;
const TICK = 1000 / 24;

const RUN: FrameName[] = ["run1", "run2", "run3"];
const ACTS: Partial<Record<BeanieAction, FrameName>> = {
  wave: "wave", think: "think", point: "point", shrug: "shrug", surprise: "surprise"
};
const FRAME_NAMES = Object.keys(beanieFrames) as FrameName[];

type Mode = "idle" | "run" | "skid" | "crouch" | "air" | "land" | "act";

function width(name: FrameName) {
  const f = beanieFrames[name];
  return (f.w * beanieSetScale[f.set] * SIZE) / POSE_STANDING;
}

/**
 * The kid on a strip of paper. A tiny state machine at 24fps:
 * frames change on twos, positions move with momentum, and a spring
 * handles squash and stretch. Everything writes to the DOM directly,
 * so React never re-renders mid-animation.
 */
export function BeanieStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef<SVGSVGElement>(null);
  const cmd = useRef<BeanieAction | "poke" | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const body = bodyRef.current;
    const speed = speedRef.current;
    if (!stage || !body || !speed) return;
    const imgs = new Map<FrameName, HTMLImageElement>();
    body.querySelectorAll<HTMLImageElement>("img[data-frame]").forEach((img) => imgs.set(img.dataset.frame as FrameName, img));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const s = {
      mode: "idle" as Mode, modeT: 0, idleT: 0,
      x: stage.clientWidth * 0.22, y: 0, vx: 0, vy: 0, face: 1,
      target: 0, act: "wave" as FrameName, actFor: 30,
      sq: 1, sqv: 0, frame: "idle" as FrameName
    };

    const show = (name: FrameName) => {
      if (s.frame === name) return;
      imgs.get(s.frame)?.removeAttribute("data-on");
      imgs.get(name)?.setAttribute("data-on", "");
      s.frame = name;
    };
    const setMode = (m: Mode) => { s.mode = m; s.modeT = 0; };
    const kick = (v: number) => { s.sqv += v * 0.12; };
    const puff = (x: number) => {
      const p = document.createElement("span");
      p.className = styles.puff;
      p.style.left = `${x}px`;
      stage.appendChild(p);
      p.addEventListener("animationend", () => p.remove());
    };

    const start = (a: BeanieAction | "poke") => {
      s.idleT = 0;
      if (a === "run") {
        const W = stage.clientWidth;
        s.target = s.x < W / 2 ? W * 0.8 : W * 0.2;
        s.face = s.target > s.x ? 1 : -1;
        setMode("run"); kick(-3);
      } else if (a === "jump") {
        setMode("crouch"); kick(-6);
      } else {
        s.act = a === "poke" ? "surprise" : (ACTS[a] ?? "wave");
        s.actFor = s.act === "surprise" ? 26 : 34;
        setMode("act"); kick(a === "poke" ? 9 : 5);
      }
    };

    const step = () => {
      const dt = 1 / 24;
      s.modeT++;
      // Commands wait until he's free (idle or acting), so a press mid-skid isn't lost.
      if (cmd.current && (s.mode === "idle" || s.mode === "act")) {
        const c = cmd.current; cmd.current = null;
        start(c);
      }

      switch (s.mode) {
        case "idle": {
          show("idle");
          s.idleT++;
          // Get bored: after a while, fidget on his own.
          if (s.idleT > 24 * 7) start(Math.random() < 0.5 ? "think" : "shrug");
          break;
        }
        case "run": {
          s.vx += s.face * 2300 * dt;
          s.vx = Math.max(-640, Math.min(640, s.vx));
          s.x += s.vx * dt;
          show(RUN[Math.floor(s.modeT / 2) % RUN.length]);
          const left = (s.target - s.x) * s.face;
          if (left <= (s.vx * s.vx) / (2 * 1800)) { setMode("skid"); kick(-4); }
          break;
        }
        case "skid": {
          show("skid");
          s.vx -= s.face * 1800 * dt;
          s.x += s.vx * dt;
          if (s.modeT % 3 === 1) puff(s.x + s.face * 30);
          if (s.vx * s.face <= 0) { s.vx = 0; setMode("land"); kick(-7); }
          break;
        }
        case "crouch": {
          show("land");
          if (s.modeT >= 5) { s.vy = 760; setMode("air"); kick(10); }
          break;
        }
        case "air": {
          show("jump");
          s.vy -= 2300 * dt;
          s.y = Math.max(0, s.y + s.vy * dt);
          if (s.y === 0 && s.vy < 0) { setMode("land"); kick(-9); puff(s.x - 30); puff(s.x + 30); }
          break;
        }
        case "land": {
          show("land");
          if (s.modeT >= 6) { setMode("idle"); s.idleT = 0; kick(6); }
          break;
        }
        case "act": {
          show(s.act);
          if (s.modeT >= s.actFor) { setMode("idle"); s.idleT = 0; kick(3); }
          break;
        }
      }

      // squash/stretch spring (underdamped, so it wobbles)
      s.sqv += (-(s.sq - 1) * 220 - s.sqv * 9) * dt;
      s.sq += s.sqv * dt;
      const breathe = s.mode === "idle" ? Math.sin(s.idleT / 7) * 0.012 : 0;
      const sy = Math.max(0.78, Math.min(1.25, s.sq + breathe));
      const sx = 2 - sy;
      body.style.transform = `translate(${s.x}px, ${-s.y}px) translateX(-50%) scale(${s.face * sx}, ${sy})`;
      const fast = s.mode === "run" && Math.abs(s.vx) > 320;
      speed.style.opacity = fast ? "1" : "0";
      speed.style.transform = `translate(${s.x - s.face * 150}px, 0) scaleX(${s.face})`;
    };

    show("idle");
    imgs.get("idle")?.setAttribute("data-on", "");
    body.style.transform = `translate(${s.x}px, 0) translateX(-50%)`;
    if (reduce) return;

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      acc += Math.min(250, now - last);
      last = now;
      while (acc >= TICK) { step(); acc -= TICK; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={styles.stageWrap}>
      <div className={styles.stage} ref={stageRef}>
        <svg aria-hidden="true" className={styles.speed} ref={speedRef} viewBox="0 0 120 120">
          <path d="M10 40 L110 38 M24 62 L116 61 M6 84 L96 86 M30 104 L104 106" fill="none" stroke="#121110" strokeLinecap="round" strokeWidth="4" />
        </svg>
        <div className={styles.body} ref={bodyRef}>
          <button aria-label="Poke him" className={styles.poke} onClick={() => (cmd.current = "poke")} type="button">
            {FRAME_NAMES.map((name) => (
              <img alt="" data-frame={name} draggable={false} key={name} src={beanieFrames[name].src} style={{ width: width(name) }} />
            ))}
          </button>
        </div>
        <span aria-hidden="true" className={styles.ground} />
      </div>
      <div className={styles.controls}>
        {doodleLab.actions.map((a) => (
          <button className={styles.ctl} key={a.id} onClick={() => (cmd.current = a.id)} type="button">
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
