"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { play } from "@/components/novel/sfx";
import { comicPreview, type ComicBeat, type ComicFrame, type ComicFrames } from "@/data/comic-preview";
import styles from "./comic.module.css";

/** What he says when someone tries to drag him. */
export type ComicDragLines = {
  /** One per refused try, in order. */
  refuse: string[];
  /** The first time he gives in. */
  accept: string;
  /** While he is being carried, in rotation. */
  held: string[];
  /** After he is put down. */
  drop: string[];
  /** How many pokes or tries before he lets go of the floor. */
  after: number;
};

/**
 * The body layer: one state at a time.
 * idle -> run -> skid -> land -> act -> idle is the walk between sections.
 * resist is a refused drag, held is being carried, air is the fall after.
 */
type Mode = "idle" | "run" | "skid" | "land" | "act" | "resist" | "held" | "air";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
/** Frame-rate independent "move a share of the way there". */
const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

const DEFAULT_DRAG: ComicDragLines = {
  refuse: ["nope.", "still no.", "nice try."],
  accept: "fine. gently.",
  held: ["wheee."],
  drop: ["I meant to do that."],
  after: 3
};

/**
 * The character riding along the bottom of the screen, built as a small
 * state machine with layers, the way a Rive character is:
 *
 * 1. Body layer: the Mode above. One drawn frame per state; the run cycle plays on twos.
 * 2. Idle layer (additive): breathing and a slow sway on two periods that never line up.
 * 3. Look layer (additive): he leans toward the pointer and turns to face it, with lag.
 * 4. Squash and stretch: one spring that every state change kicks.
 *
 * Inputs: the section in view, the pointer, pokes, and drags.
 * He refuses to be dragged the first few times, then lets you carry him.
 */
export function ComicGuy({
  frames,
  contentWidth = 1040,
  beats = comicPreview.beats,
  bonks,
  drag = DEFAULT_DRAG,
  sound = false,
  hideOn = []
}: {
  frames: ComicFrames;
  contentWidth?: number;
  /** What he does on arriving at each [data-section]. */
  beats?: Record<string, ComicBeat>;
  /** Reactions to a bonk, played in a shuffled order so it's never the same twice in a row. */
  bonks?: ComicBeat[];
  /** Lines for the drag: refusing, giving in, being carried, being put down. */
  drag?: ComicDragLines;
  /** Play synthesized sound effects (respects the site's mute toggle). */
  sound?: boolean;
  /** Sections where he steps off screen (e.g. a hero that already shows him). */
  hideOn?: string[];
}) {
  const layerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const bubbleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const body = bodyRef.current;
    const btn = btnRef.current;
    const bubble = bubbleRef.current;
    if (!layer || !body || !btn || !bubble) return;
    const imgs = Array.from(body.querySelectorAll<HTMLImageElement>("img[data-frame]"));
    const byKey = new Map(imgs.map((img) => [img.dataset.frame as string, img]));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const frameOf = (key: string): ComicFrame | undefined =>
      key.startsWith("run") ? frames.run[Number(key.slice(3))] : key.startsWith("g:") ? frames.glasses?.[key.slice(2)] : frames.poses[key];

    let size = 200;
    let compact = false;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let spots: [number, number] = [120, 600];
    /** how far his feet are above the bottom of the screen */
    let floor = 10;
    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const gutter = (vw - contentWidth) / 2;
      // small and quiet only when there is no real margin to stand in (below about 1360 wide)
      compact = gutter < 100;
      size = compact ? 96 : clamp(gutter * 1.05, 140, 230);
      spots = compact ? [52, vw - 52] : [gutter / 2, vw - gutter / 2];
      layer.style.setProperty("--guy", `${size}px`);
      layer.dataset.compact = String(compact);
      floor = parseFloat(getComputedStyle(body).bottom) || 10;
      imgs.forEach((img) => {
        const f = frameOf(img.dataset.frame ?? "");
        if (f) img.style.width = `${(f.w / f.unit) * size}px`;
      });
    };
    measure();

    const s = {
      mode: "idle" as Mode,
      /** seconds in this mode, seconds idle, seconds alive */
      t: 0, idleT: 0, clock: 0,
      // phones: start on the right, where left-aligned copy leaves room
      side: compact ? 1 : 0, x: spots[compact ? 1 : 0], vx: 0, y: 0, vy: 0,
      /** where he wants to face, and where he is drawn facing (it turns through 0 like a paper cut-out) */
      face: 1, fx: 1,
      target: spots[compact ? 1 : 0], pose: "wave", poseFor: 1.7,
      /** squash and stretch spring */
      sq: 1, sqv: 0,
      /** look layer: -1..1 toward the pointer, and how long it has been on his other side */
      lean: 0, turnT: 0, near: false,
      /** swing while carried, and the tug of a refused drag */
      rot: 0, rotV: 0, ox: 0,
      /** weight of the idle layer, 0..1 */
      idleW: 1,
      frame: "idle", frameH: size, queued: null as string | null,
      glasses: false, bonk: -1,
      /** seconds until the bubble clears */
      sayT: 0,
      /** pokes and refused drags so far; at drag.after he lets go */
      nags: 0, carried: false, heldT: 0, heldLine: -1, puffT: 0,
      /** he was put down away from his margin and will walk back */
      away: false, dropFrom: 0
    };
    const ptr = { x: vw / 2, y: vh / 2, seen: false, down: false, moved: false, sx: 0, sy: 0 };

    const sfx = (n: Parameters<typeof play>[0]) => { if (sound) play(n); };
    const bonkList = bonks?.length ? bonks : comicPreview.poke.map((line) => ({ pose: "surprise", line }));

    const show = (pose: string) => {
      // glasses version when he has them on and it was drawn; unknown poses fall back
      let key = s.glasses && frames.glasses?.[pose] ? `g:${pose}` : pose;
      if (!byKey.has(key)) key = byKey.has("surprise") ? "surprise" : "idle";
      if (s.frame === key) return;
      byKey.get(s.frame)?.removeAttribute("data-on");
      byKey.get(key)?.setAttribute("data-on", "");
      s.frame = key;
      const f = frameOf(key);
      if (f) s.frameH = (f.h / f.unit) * size;
    };
    /** Long lines stay up longer. An empty line clears the bubble. */
    const say = (text: string, extra = 0) => {
      bubble.textContent = text;
      bubble.dataset.on = text ? "true" : "false";
      s.sayT = text ? 2 + text.length * 0.07 + extra : 0;
      // restart the pop so every new line bounces in
      bubble.style.animation = "none";
      void bubble.offsetWidth;
      bubble.style.animation = "";
    };
    const setMode = (m: Mode) => {
      s.mode = m;
      s.t = 0;
      layer.dataset.mode = m;
    };
    const kick = (v: number) => { if (!reduce) s.sqv += v * 0.12; };
    const puff = (x: number) => {
      if (reduce) return;
      const p = document.createElement("span");
      p.className = styles.puff;
      p.style.left = `${x}px`;
      layer.appendChild(p);
      p.addEventListener("animationend", () => p.remove());
    };
    const pick = (list: string[], last: number) => {
      let next = Math.floor(Math.random() * list.length);
      if (next === last) next = (next + 1) % list.length;
      return next;
    };
    const grounded = () => s.mode === "idle" || s.mode === "act";

    const arrive = (id: string) => {
      const beat = beats[id];
      if (!beat) { setMode("idle"); return; }
      // now and then he puts his glasses on (or takes them off)
      if (frames.glasses && Math.random() < 0.4) s.glasses = !s.glasses;
      s.pose = beat.pose;
      s.poseFor = 1.8;
      // Turn to face the page, not the edge of the screen.
      s.face = s.x < vw / 2 ? 1 : -1;
      setMode("act"); kick(6);
      // On small screens he stays quiet unless poked, so he never covers the copy.
      say(compact ? "" : beat.line);
    };

    const runTo = (x: number) => {
      s.target = x;
      s.face = s.target > s.x ? 1 : -1;
      s.fx = s.face;
      setMode("run"); kick(-3); sfx("whoosh");
    };

    const go = (id: string) => {
      say("");
      s.away = false;
      s.side = 1 - s.side;
      if (reduce) { s.x = spots[s.side]; arrive(id); return; }
      s.queued = id;
      runTo(spots[s.side]);
    };

    // Which section is in the middle of the screen?
    let current: string | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).dataset.section ?? "";
          if (id && id !== current) {
            layer.dataset.hidden = String(hideOn.includes(id));
            const first = current === null;
            current = id;
            if (first) arrive(id); else if (grounded()) go(id); else s.queued = id;
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-section]").forEach((el) => io.observe(el));

    /* ---------- inputs ---------- */

    const bonk = () => {
      if (!grounded()) return;
      // a different reaction every time, never the same twice in a row
      const next = pick(bonkList.map((b) => b.line), s.bonk);
      s.bonk = next;
      const b = bonkList[next];
      s.pose = b.pose; s.poseFor = b.pose === "fall" ? 1.4 : 1.1;
      setMode("act"); kick(b.pose === "fall" ? -10 : 9);
      sfx("bonk");
      s.nags++;
      layer.dataset.loose = String(s.nags >= drag.after);
      window.dispatchEvent(new CustomEvent("comic-bonk"));
      say(b.line);
    };

    const refuse = () => {
      say(drag.refuse[Math.min(s.nags, drag.refuse.length - 1)] ?? "");
      s.nags++;
      layer.dataset.loose = String(s.nags >= drag.after);
      sfx("tick");
    };

    const pickUp = () => {
      say(s.carried ? drag.held[(s.heldLine = pick(drag.held, s.heldLine))] : drag.accept);
      s.carried = true;
      s.heldT = 0;
      s.away = true;
      setMode("held"); kick(8); sfx("pop");
      show("surprise");
      window.dispatchEvent(new CustomEvent("comic-carry"));
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      ptr.down = true; ptr.moved = false;
      ptr.sx = e.clientX; ptr.sy = e.clientY;
      ptr.x = e.clientX; ptr.y = e.clientY;
      btn.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!ptr.down) return;
      ptr.x = e.clientX; ptr.y = e.clientY;
      if (ptr.moved || Math.hypot(e.clientX - ptr.sx, e.clientY - ptr.sy) < 8) return;
      ptr.moved = true;
      if (!grounded()) return;
      if (s.nags < drag.after) { refuse(); setMode("resist"); } else pickUp();
    };
    const up = (e: PointerEvent) => {
      if (!ptr.down) return;
      ptr.down = false;
      if (!ptr.moved) { if (e.type === "pointerup") bonk(); return; }
      if (s.mode === "resist") { setMode("idle"); s.idleT = 0; kick(-6); }
      else if (s.mode === "held") {
        s.dropFrom = s.y;
        s.vy = 0;
        if (reduce) { s.y = 0; s.rot = 0; touchDown(); } else setMode("air");
      }
    };
    /** Keyboard: Enter or Space pokes him, the arrow keys do what a drag does. */
    const click = (e: MouseEvent) => { if (e.detail === 0) bonk(); };
    const key = (e: KeyboardEvent) => {
      const dir = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!dir || !grounded()) return;
      e.preventDefault();
      if (s.nags < drag.after) { refuse(); s.ox = dir * 14; kick(-5); return; }
      if (!s.carried) { say(drag.accept); s.carried = true; window.dispatchEvent(new CustomEvent("comic-carry")); }
      s.x = clamp(s.x + dir * 48, 40, vw - 40);
      s.face = dir; s.away = true; s.idleT = -2;
      setMode("idle"); kick(5);
    };
    const track = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || ptr.down) return;
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.seen = true;
    };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("click", click);
    btn.addEventListener("keydown", key);
    window.addEventListener("pointermove", track, { passive: true });

    /** Feet back on the floor after being carried. */
    function touchDown() {
      const hard = s.dropFrom > size * 0.6;
      s.pose = hard && frames.poses.fall ? "fall" : "land";
      s.poseFor = hard ? 1.3 : 0.5;
      s.side = s.x < vw / 2 ? 0 : 1;
      setMode("act"); kick(hard ? -12 : -7);
      puff(s.x - size * 0.2); puff(s.x + size * 0.2);
      sfx("bonk");
      say(drag.drop[pick(drag.drop, -1)] ?? "");
    }

    /* ---------- one tick: body layer, then the additive layers ---------- */

    const step = (dt: number) => {
      s.t += dt;
      s.clock += dt;
      if (s.sayT > 0 && s.mode !== "held" && (s.sayT -= dt) <= 0) say("");

      switch (s.mode) {
        case "idle":
          show("idle");
          s.idleT += dt;
          if (s.away && s.idleT > 2.4) {
            // put down in the middle of the page: stroll back to his margin
            s.away = false;
            if (reduce) s.x = spots[s.side]; else if (Math.abs(spots[s.side] - s.x) > 30) runTo(spots[s.side]);
          } else if (s.idleT > 9) {
            s.idleT = 0; s.pose = Math.random() < 0.5 ? "think" : "shrug"; s.poseFor = 1.3; setMode("act"); kick(4);
          }
          break;
        case "act":
          show(s.pose);
          if (s.t >= s.poseFor) { setMode("idle"); s.idleT = 0; kick(3); }
          break;
        case "run":
          s.vx = clamp(s.vx + s.face * 2600 * dt, -820, 820);
          s.x += s.vx * dt;
          // the run cycle plays on twos: 12 drawings a second
          show(`run${Math.floor(s.t * 12) % frames.run.length}`);
          if ((s.target - s.x) * s.face <= (s.vx * s.vx) / (2 * 2200)) { setMode("skid"); s.puffT = 0; kick(-4); }
          break;
        case "skid":
          show("skid");
          s.vx -= s.face * 2200 * dt;
          s.x += s.vx * dt;
          if ((s.puffT -= dt) <= 0) { s.puffT = 0.13; puff(s.x + s.face * size * 0.15); }
          if (s.vx * s.face <= 0) { s.vx = 0; setMode("land"); kick(-7); }
          break;
        case "land":
          show("land");
          if (s.t >= 0.2) {
            // Act out whichever section is current now (it may have changed mid-run).
            const q = s.queued; s.queued = null;
            if (q) arrive(q); else { setMode("idle"); s.idleT = 0; }
          }
          break;
        case "resist": {
          // feet planted: he leans after the pointer like a rubber band, and no further
          show("idle");
          const dx = ptr.x - s.x;
          s.ox += (clamp(dx * 0.16, -24, 24) - s.ox) * ease(18, dt);
          s.rot += (clamp(dx * 0.05, -9, 9) - s.rot) * ease(18, dt);
          break;
        }
        case "held": {
          // carried by the hood: he trails the pointer and swings with its speed
          const px = s.x;
          const ty = clamp(vh - floor - ptr.y - s.frameH * 0.82, 0, vh - floor - s.frameH - 70);
          const k = reduce ? 1 : ease(16, dt);
          s.x += (clamp(ptr.x, 40, vw - 40) - s.x) * k;
          s.y += (ty - s.y) * k;
          s.vx = (s.x - px) / dt;
          show(s.t < 0.7 || !frames.poses.shrug ? "surprise" : "shrug");
          if (Math.abs(s.vx) > 60) s.face = s.vx > 0 ? 1 : -1;
          if (!reduce) {
            s.rotV += ((clamp(-s.vx * 0.035, -30, 30) - s.rot) * 110 - s.rotV * 6) * dt;
            s.rot += s.rotV * dt;
          }
          if ((s.heldT += dt) > 3.4) { s.heldT = 0; say(drag.held[(s.heldLine = pick(drag.held, s.heldLine))] ?? ""); }
          break;
        }
        case "air":
          show("surprise");
          s.vy -= 2600 * dt;
          s.y += s.vy * dt;
          s.vx *= 1 - ease(3, dt);
          s.x = clamp(s.x + s.vx * 0.5 * dt, 40, vw - 40);
          s.rotV += (-s.rot * 110 - s.rotV * 9) * dt;
          s.rot += s.rotV * dt;
          if (s.y <= 0) { s.y = 0; s.vy = 0; s.vx = 0; s.rot = 0; s.rotV = 0; touchDown(); }
          break;
      }

      // Tugs and swings settle once nothing drives them.
      if (s.mode !== "resist") s.ox += (0 - s.ox) * ease(14, dt);
      if (grounded() || s.mode === "land") s.rot += (0 - s.rot) * ease(14, dt);

      // Squash and stretch spring.
      s.sqv += (-(s.sq - 1) * 220 - s.sqv * 9) * dt;
      s.sq += s.sqv * dt;

      // Look layer: only when a mouse is around and he is standing still.
      const looking = ptr.seen && !reduce && !compact && grounded();
      const d = ptr.x - s.x;
      s.lean += ((looking ? clamp(d / (vw * 0.45), -1, 1) : 0) - s.lean) * ease(5, dt);
      if (looking && s.mode === "idle") {
        // turn to face the pointer once it has been on his other side for a moment
        s.turnT = Math.abs(d) > 70 && Math.sign(d) !== s.face ? s.turnT + dt : 0;
        if (s.turnT > 0.35) { s.face = Math.sign(d); s.turnT = 0; kick(2); }
        // perk up when the pointer comes close
        const near = Math.hypot(d, vh - floor - size * 0.6 - ptr.y) < size * 0.9;
        if (near && !s.near) kick(4);
        s.near = near;
      }
      s.fx += (s.face - s.fx) * (reduce ? 1 : ease(16, dt));

      // Idle layer: breath and sway, mixed in by weight so it fades instead of cutting.
      const w = reduce ? 0 : s.mode === "idle" ? 1 : s.mode === "act" || s.mode === "resist" ? 0.45 : 0;
      s.idleW += (w - s.idleW) * ease(6, dt);
      const breathe = Math.sin(s.clock * 1.75) * 0.013 * s.idleW;
      const sway = Math.sin(s.clock * 0.63 + 1) * 0.55 * s.idleW;

      const sy = clamp(s.sq + breathe, 0.8, 1.22);
      const angle = s.rot + s.lean * 2.2 + sway;
      body.style.transformOrigin = s.mode === "held" || s.mode === "air" ? "50% 18%" : "50% 100%";
      body.style.transform = `translate3d(${(s.x + s.ox + s.lean * 3).toFixed(1)}px, ${(-s.y).toFixed(1)}px, 0) translateX(-50%) rotate(${angle.toFixed(2)}deg) scale(${(s.fx * (2 - sy)).toFixed(3)}, ${sy.toFixed(3)})`;
      // the bubble rides with him, but stays under the header
      const lift = Math.min(s.y, Math.max(0, vh - layer.offsetHeight - 76));
      bubble.style.transform = `translate3d(${clamp(s.x, 130, vw - 130).toFixed(1)}px, ${(-lift).toFixed(1)}px, 0) translateX(-50%)`;
    };

    show("idle");
    byKey.get("idle")?.setAttribute("data-on", "");
    const onResize = () => { measure(); if (grounded()) { s.x = spots[s.side]; s.target = s.x; } };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      // a background tab comes back with one long frame: cap it so nothing explodes
      step(Math.min(0.05, Math.max(0.001, (now - last) / 1000)));
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", track);
      btn.removeEventListener("pointerdown", down);
      btn.removeEventListener("pointermove", move);
      btn.removeEventListener("pointerup", up);
      btn.removeEventListener("pointercancel", up);
      btn.removeEventListener("click", click);
      btn.removeEventListener("keydown", key);
    };
  }, [frames, contentWidth, beats, bonks, drag, sound, hideOn]);

  const all: [string, ComicFrame][] = [
    ...frames.run.map((f, i) => [`run${i}`, f] as [string, ComicFrame]),
    ...(Object.entries(frames.poses).filter(([, f]) => f) as [string, ComicFrame][]),
    ...(Object.entries(frames.glasses ?? {}).filter(([, f]) => f).map(([k, f]) => [`g:${k}`, f]) as [string, ComicFrame][])
  ];

  return (
    <div className={styles.guyLayer} data-loose="false" data-mode="idle" ref={layerRef}>
      <p aria-live="polite" className={styles.bubble} data-on="false" ref={bubbleRef} />
      <div className={styles.guy} ref={bodyRef}>
        <button aria-label="The character. Press to poke him, arrow keys to move him" className={styles.guyBtn} ref={btnRef} type="button">
          {all.map(([key, f]) => (
            <img alt="" data-frame={key} draggable={false} key={key} src={f.src} />
          ))}
        </button>
      </div>
    </div>
  );
}
