"use client";

import { useEffect, useRef, useState } from "react";
import { doodlePreview, type DoodlePageId } from "@/data/doodle-preview";
import styles from "./doodle.module.css";

/* ------------------------------------------------------------------ */
/* Staging: which pose on each page, and which margin he stands in.   */
/* ------------------------------------------------------------------ */

type PoseName = "wave" | "read" | "think" | "hold" | "point" | "shrug";

const STAGE: Record<DoodlePageId, { pose: PoseName; side: "left" | "right" }> =
  {
    hero: { pose: "wave", side: "right" },
    work: { pose: "read", side: "left" },
    process: { pose: "think", side: "right" },
    award: { pose: "hold", side: "left" },
    tools: { pose: "point", side: "right" },
    about: { pose: "shrug", side: "left" },
    contact: { pose: "wave", side: "right" },
  };

const CONTENT = 920; // max width of the page column, in px
const BOX = 200; // his drawing box, in px

/* ------------------------------------------------------------------ */
/* The rig. Angles are in degrees: 0 points straight down, positive   */
/* swings toward the way he faces. Every angle rides a loose spring,  */
/* so he overshoots and wobbles into place like a cartoon.            */
/* ------------------------------------------------------------------ */

type Pose = {
  lean: number; // torso, from upright
  head: number; // extra head tilt
  thF: number; // front thigh
  shF: number; // front shin
  thB: number; // back thigh
  shB: number; // back shin
  upF: number; // front upper arm
  foF: number; // front forearm
  upB: number; // back upper arm
  foB: number; // back forearm
};

const KEYS = [
  "lean",
  "head",
  "thF",
  "shF",
  "thB",
  "shB",
  "upF",
  "foF",
  "upB",
  "foB",
] as const;

const POSES: Record<PoseName | "stand" | "skid" | "hop", Pose> = {
  stand: {
    lean: 0,
    head: 0,
    thF: 5,
    shF: 2,
    thB: -5,
    shB: -6,
    upF: 10,
    foF: 18,
    upB: -8,
    foB: 4,
  },
  wave: {
    lean: -6,
    head: 6,
    thF: 6,
    shF: 3,
    thB: -6,
    shB: -8,
    upF: 68,
    foF: 140,
    upB: -10,
    foB: 8,
  },
  read: {
    lean: 8,
    head: 22,
    thF: 4,
    shF: 2,
    thB: -6,
    shB: -8,
    upF: 28,
    foF: 100,
    upB: 22,
    foB: 92,
  },
  think: {
    lean: -3,
    head: -14,
    thF: 8,
    shF: 4,
    thB: -4,
    shB: -6,
    upF: 40,
    foF: 165,
    upB: 30,
    foB: 95,
  },
  hold: {
    lean: -7,
    head: -6,
    thF: 10,
    shF: 4,
    thB: -8,
    shB: -10,
    upF: 120,
    foF: 160,
    upB: -20,
    foB: -2,
  },
  point: {
    lean: 6,
    head: 4,
    thF: 14,
    shF: 6,
    thB: -8,
    shB: -10,
    upF: 92,
    foF: 96,
    upB: -12,
    foB: 2,
  },
  shrug: {
    lean: 0,
    head: 12,
    thF: 5,
    shF: 2,
    thB: -5,
    shB: -6,
    upF: 45,
    foF: 150,
    upB: -45,
    foB: -150,
  },
  skid: {
    lean: -20,
    head: -10,
    thF: 38,
    shF: 16,
    thB: -22,
    shB: -40,
    upF: -55,
    foF: -10,
    upB: -75,
    foB: -30,
  },
  hop: {
    lean: 4,
    head: -8,
    thF: 30,
    shF: -30,
    thB: 10,
    shB: -50,
    upF: 120,
    foF: 150,
    upB: -110,
    foB: -140,
  },
};

/** The run cycle: big lean, high knees, pumping arms. */
function runPose(p: number): Pose {
  const sF = Math.sin(p);
  const sB = Math.sin(p + Math.PI);
  const bendF = 18 + 70 * Math.max(0, Math.cos(p));
  const bendB = 18 + 70 * Math.max(0, Math.cos(p + Math.PI));
  return {
    lean: 18,
    head: -10,
    thF: 10 + 42 * sF,
    shF: 10 + 42 * sF - bendF,
    thB: 10 + 42 * sB,
    shB: 10 + 42 * sB - bendB,
    upF: -45 * sF,
    foF: -45 * sF + 85,
    upB: -45 * sB,
    foB: -45 * sB + 85,
  };
}

/* body lengths, in px */
const THIGH = 22;
const SHIN = 22;
const TORSO = 34;
const UPPER = 21;
const FORE = 21;
const HEAD_R = 27;

type Vec = { x: number; y: number };
const rad = (d: number) => (d * Math.PI) / 180;
/** A point `len` along `deg`, flipped by facing. 0deg points down. */
const along = (o: Vec, deg: number, len: number, f: number): Vec => ({
  x: o.x + Math.sin(rad(deg)) * len * f,
  y: o.y + Math.cos(rad(deg)) * len,
});
/** A floppy noodle limb through the joint, not a stiff elbow. */
const noodle = (a: Vec, b: Vec, c: Vec) => {
  const cx = 2 * b.x - (a.x + c.x) / 2;
  const cy = 2 * b.y - (a.y + c.y) / 2;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
};

/**
 * Khaled's doodle self. A big round head with a messy black mop, a pencil
 * tucked behind the ear, a black tee, a long marigold scarf and chunky
 * sneakers. He lives in the page margin: he sprints to the other margin
 * when a new page comes up, skids, wobbles into a pose that suits the page,
 * jiggles while you scroll and hops when you poke him.
 */
export function Doodler() {
  const [page, setPage] = useState<DoodlePageId>("hero");
  const [pokeLine, setPokeLine] = useState<string | null>(null);
  const [settled, setSettled] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);

  // engine state lives in a ref so the frame loop never re-renders React
  const st = useRef({
    page: "hero" as DoodlePageId,
    x: -999,
    targetX: 0,
    vx: 0,
    face: -1,
    mode: "idle" as "idle" | "run" | "skid",
    modeT: 0,
    phase: 0,
    angle: { ...POSES.stand } as Pose,
    vel: Object.fromEntries(KEYS.map((k) => [k, 0])) as Pose,
    y: 0,
    vy: 0,
    lag: 0,
    lagV: 0,
    scrollV: 0,
    lastScroll: 0,
    blink: 2,
    compact: false,
    reduced: false,
    scarf: Array.from({ length: 9 }, (_, i) => ({
      x: -i * 7,
      y: 0,
      px: -i * 7,
      py: 0,
    })),
    dust: [] as { x: number; y: number; r: number; life: number }[],
    pokeAt: -10,
    t: 0,
  });

  /* ---------- where to stand ---------- */
  useEffect(() => {
    const s = st.current;
    s.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = () => {
      const vw = window.innerWidth;
      const gutter = (vw - CONTENT) / 2;
      s.compact = gutter < 150;
      const side = STAGE[s.page].side;
      s.targetX = s.compact
        ? vw - 110
        : side === "left"
          ? gutter / 2
          : vw - gutter / 2;
      if (s.x < -900) s.x = s.targetX;
      rootRef.current?.setAttribute(
        "data-compact",
        s.compact ? "true" : "false",
      );
    };
    place();
    window.addEventListener("resize", place);
    const onPage = () => place();
    window.addEventListener("doodle:page", onPage);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("doodle:page", onPage);
    };
  }, []);

  /* ---------- which page is in the middle of the screen ---------- */
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-page]"),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.getAttribute("data-page") as DoodlePageId;
          const s = st.current;
          if (s.page === id) continue;
          s.page = id;
          setPage(id);
          window.dispatchEvent(new Event("doodle:page"));
          setSettled(false);
          if (s.compact || s.reduced) {
            // no room to run: a hop on the spot instead
            s.vy = -260;
            for (const k of KEYS) s.vel[k] += (POSES.hop[k] - s.angle[k]) * 6;
            window.setTimeout(() => setSettled(true), 700);
          } else {
            s.mode = "run";
            s.modeT = 0;
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // pages draw their doodles the first time they come into view
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-seen", "true");
            seen.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => seen.observe(el));
    const first = window.setTimeout(() => setSettled(true), 600);
    return () => {
      io.disconnect();
      seen.disconnect();
      window.clearTimeout(first);
    };
  }, []);

  /* ---------- the frame loop ---------- */
  useEffect(() => {
    const s = st.current;
    s.lastScroll = window.scrollY;
    // the moving parts of the drawing, found once
    const g: Record<string, Element> = {};
    rootRef.current?.querySelectorAll("[data-part]").forEach((el) => {
      g[el.getAttribute("data-part") as string] = el;
    });
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      s.t += dt;
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };

    const step = (dt: number) => {
      // scroll speed, smoothed
      const sy = window.scrollY;
      const raw = (sy - s.lastScroll) / Math.max(dt, 1e-3);
      s.lastScroll = sy;
      s.scrollV += (raw - s.scrollV) * Math.min(1, dt * 10);
      const sv = Math.max(-2500, Math.min(2500, s.scrollV));

      // travel
      const dx = s.targetX - s.x;
      if (s.mode === "run") {
        s.modeT += dt;
        const dirn = Math.sign(dx) || s.face;
        s.face = dirn;
        s.vx += dirn * 2600 * dt;
        s.vx = Math.max(-640, Math.min(640, s.vx));
        // start braking early enough to skid in, not slam
        if (Math.abs(dx) < Math.abs(s.vx) * 0.22 || Math.abs(dx) < 6) {
          s.mode = "skid";
          s.modeT = 0;
          for (let i = 0; i < 5; i++)
            s.dust.push({ x: -s.face * (6 + i * 7), y: -2, r: 3 + i, life: 1 });
        }
        s.phase += (Math.abs(s.vx) * dt * Math.PI * 2) / 80;
      } else if (s.mode === "skid") {
        s.modeT += dt;
        s.vx *= Math.pow(0.0008, dt);
        if (s.modeT > 0.38) {
          s.mode = "idle";
          s.vx = 0;
          s.x = s.targetX;
          setSettled(true);
        }
      } else {
        // idle: he faces the page content
        const mid = window.innerWidth / 2;
        s.face = s.compact ? -1 : s.x < mid ? 1 : -1;
      }
      s.x += s.vx * dt;
      if (s.mode === "skid" && Math.sign(s.targetX - s.x) !== Math.sign(dx)) {
        s.x = s.targetX;
      }

      // pose target
      let target: Pose;
      let k = 170;
      let c = 11;
      if (s.mode === "run") {
        target = runPose(s.phase);
        k = 900;
        c = 40;
      } else if (s.mode === "skid") {
        target = POSES.skid;
        k = 420;
        c = 18;
      } else {
        const base = POSES[STAGE[s.page].pose];
        const b = Math.sin(s.t * 2.1);
        target = { ...base };
        // breathing and a lazy sway, so he never freezes
        target.lean += 1.6 * b;
        target.head += 3 * Math.sin(s.t * 1.3);
        target.upB += 4 * b;
        if (STAGE[s.page].pose === "wave") target.foF += 24 * Math.sin(s.t * 7);
        if (STAGE[s.page].pose === "think")
          target.head += 4 * Math.sin(s.t * 0.7);
      }
      // scrolling: arms flail a bit, head drags behind
      const flail = Math.min(30, Math.abs(sv) * 0.025);
      target.upF += flail * Math.sin(s.t * 17);
      target.upB += flail * Math.sin(s.t * 15 + 1);
      target.head += Math.max(-18, Math.min(18, -sv * 0.012));

      if (s.reduced) {
        k = 2000;
        c = 90;
      }
      for (const key of KEYS) {
        const a = s.angle[key];
        const v = s.vel[key];
        const acc = k * (target[key] - a) - c * v;
        s.vel[key] = v + acc * dt;
        s.angle[key] = a + s.vel[key] * dt;
      }

      // body bounce from scrolling (he rides the page like a jelly)
      s.lagV += (-260 * s.lag - 9 * s.lagV - sv * 0.6) * dt;
      s.lag += s.lagV * dt;
      s.lag = Math.max(-22, Math.min(22, s.lag));

      // hop
      s.vy += 1400 * dt;
      s.y += s.vy * dt;
      if (s.y > 0) {
        if (s.vy > 200)
          for (let i = 0; i < 3; i++)
            s.dust.push({ x: (i - 1) * 10, y: -2, r: 3, life: 0.8 });
        s.y = 0;
        s.vy = 0;
      }

      // scarf: a little verlet rope trailing from the neck
      const wind =
        -s.vx * 2.4 +
        (s.mode === "idle" ? (260 + 160 * Math.sin(s.t * 1.7)) * -s.face : 0);
      const lift = sv * 0.25;
      const pts = s.scarf;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const vxp = (p.x - p.px) * 0.96;
        const vyp = (p.y - p.py) * 0.96;
        p.px = p.x;
        p.py = p.y;
        p.x += vxp + wind * dt * dt + Math.sin(s.t * 9 + i) * 0.12;
        // a ripple runs down the tail while he moves
        p.y +=
          Math.sin(s.t * 16 - i * 0.9) * Math.min(1.2, Math.abs(s.vx) / 400);
        p.y += vyp + (420 + lift) * dt * dt;
      }
      for (let it = 0; it < 4; it++) {
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1];
          const b = pts[i];
          const ddx = b.x - a.x;
          const ddy = b.y - a.y;
          const d = Math.hypot(ddx, ddy) || 1;
          const diff = (d - 7) / d;
          if (i === 1) {
            b.x -= ddx * diff;
            b.y -= ddy * diff;
          } else {
            a.x += ddx * diff * 0.5;
            a.y += ddy * diff * 0.5;
            b.x -= ddx * diff * 0.5;
            b.y -= ddy * diff * 0.5;
          }
        }
      }

      // dust
      for (const d of s.dust) {
        d.life -= dt * 1.6;
        d.r += dt * 18;
        d.y -= dt * 10;
      }
      s.dust = s.dust.filter((d) => d.life > 0);

      // blink
      s.blink -= dt;
      if (s.blink < -0.12) s.blink = 2 + Math.random() * 3;
    };

    const draw = () => {
      const a = s.angle;
      const f = s.face;

      // legs first, so we know where the hip sits (lowest foot on the floor)
      const footDepth = (th: number, sh: number) =>
        Math.cos(rad(th)) * THIGH + Math.cos(rad(sh)) * SHIN;
      const hipY =
        -Math.max(footDepth(a.thF, a.shF), footDepth(a.thB, a.shB)) - 2;
      const hip = { x: 0, y: hipY };
      const kneeF = along(hip, a.thF, THIGH, f);
      const footF = along(kneeF, a.shF, SHIN, f);
      const kneeB = along(hip, a.thB, THIGH, f);
      const footB = along(kneeB, a.shB, SHIN, f);

      const neck = along(hip, 180 - a.lean, TORSO, f);
      const shoulder = along(hip, 180 - a.lean, TORSO - 5, f);
      const headC = along(neck, 180 - a.lean - a.head * 0.4, HEAD_R + 2, f);

      const elbF = along(shoulder, a.upF, UPPER, f);
      const handF = along(elbF, a.foF, FORE, f);
      const elbB = along(shoulder, a.upB, UPPER, f);
      const handB = along(elbB, a.foB, FORE, f);

      const attr = (k: string, name: string, v: string) =>
        g[k]?.setAttribute(name, v);
      attr("legF", "d", noodle(hip, kneeF, footF));
      attr("legB", "d", noodle(hip, kneeB, footB));
      attr("armF", "d", noodle(shoulder, elbF, handF));
      attr("armB", "d", noodle(shoulder, elbB, handB));
      attr(
        "handF",
        "transform",
        `translate(${handF.x.toFixed(1)} ${handF.y.toFixed(1)})`,
      );
      attr(
        "handB",
        "transform",
        `translate(${handB.x.toFixed(1)} ${handB.y.toFixed(1)})`,
      );
      attr(
        "shoeF",
        "transform",
        `translate(${footF.x.toFixed(1)} ${footF.y.toFixed(1)}) scale(${f} 1)`,
      );
      attr(
        "shoeB",
        "transform",
        `translate(${footB.x.toFixed(1)} ${footB.y.toFixed(1)}) scale(${f} 1)`,
      );

      // the tee: a soft trapezoid from hip to shoulders
      const perp = { x: Math.cos(rad(a.lean)), y: Math.sin(rad(a.lean)) * f };
      const tw = 12;
      const hw = 11;
      const top = along(hip, 180 - a.lean, TORSO + 1, f);
      const bot = along(hip, 180 - a.lean, -5, f);
      const tee = [
        `M${(top.x - perp.x * tw).toFixed(1)} ${(top.y - perp.y * tw).toFixed(1)}`,
        `Q${top.x.toFixed(1)} ${(top.y - 3).toFixed(1)} ${(top.x + perp.x * tw).toFixed(1)} ${(top.y + perp.y * tw).toFixed(1)}`,
        `L${(bot.x + perp.x * hw).toFixed(1)} ${(bot.y + perp.y * hw).toFixed(1)}`,
        `Q${bot.x.toFixed(1)} ${(bot.y + 3).toFixed(1)} ${(bot.x - perp.x * hw).toFixed(1)} ${(bot.y - perp.y * hw).toFixed(1)} Z`,
      ].join(" ");
      attr("tee", "d", tee);

      // head: static art, moved and turned as one piece
      const tilt = (a.lean + a.head) * f;
      attr(
        "head",
        "transform",
        `translate(${headC.x.toFixed(1)} ${headC.y.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${f} 1)`,
      );
      attr("eyes", "transform", `scale(1 ${s.blink < 0 ? 0.12 : 1})`);
      const surprised = Math.abs(s.scrollV) > 1400 || s.t - s.pokeAt < 0.5;
      attr(
        "mouth",
        "d",
        surprised
          ? "M4 12 q3 -5 6 0 q-3 5 -6 0 z"
          : s.mode === "run"
            ? "M2 11 q5 5 10 0"
            : "M3 11 q5 4 10 0",
      );
      attr(
        "brows",
        "transform",
        `translate(0 ${surprised ? -4 : s.mode === "run" ? 2 : 0})`,
      );

      // scarf hangs from the back of the neck
      const anchor = { x: neck.x - f * 4, y: neck.y + 2 };
      const p0 = s.scarf[0];
      p0.x = anchor.x;
      p0.y = anchor.y;
      p0.px = anchor.x;
      p0.py = anchor.y;
      let sd = `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`;
      for (let i = 1; i < s.scarf.length - 1; i++) {
        const p = s.scarf[i];
        const n = s.scarf[i + 1];
        sd += ` Q${p.x.toFixed(1)} ${p.y.toFixed(1)} ${((p.x + n.x) / 2).toFixed(1)} ${((p.y + n.y) / 2).toFixed(1)}`;
      }
      attr("scarfInk", "d", sd);
      attr("scarf", "d", sd);
      attr(
        "wrap",
        "transform",
        `translate(${neck.x.toFixed(1)} ${(neck.y + 1).toFixed(1)}) rotate(${(a.lean * f).toFixed(1)})`,
      );

      // props sit in the front hand
      attr(
        "props",
        "transform",
        `translate(${handF.x.toFixed(1)} ${handF.y.toFixed(1)}) scale(${f} 1)`,
      );
      attr(
        "bulb",
        "transform",
        `translate(${(headC.x + f * 30).toFixed(1)} ${(headC.y - 36).toFixed(1)})`,
      );

      // dust puffs
      const dust = g.dust;
      if (dust) {
        dust.innerHTML = s.dust
          .map(
            (d) =>
              `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(1)}" opacity="${d.life.toFixed(2)}"/>`,
          )
          .join("");
      }

      const el = rootRef.current;
      if (el) {
        el.style.transform = `translate(${(s.x - BOX / 2).toFixed(1)}px, ${(s.y + s.lag).toFixed(1)}px)`;
        el.setAttribute("data-mode", s.mode);
      }
    };

    raf = requestAnimationFrame(frame);
    // dev hook for checking poses with a throttled preview
    if (process.env.NODE_ENV !== "production") {
      Object.assign(window, {
        __doodler: {
          state: s,
          simulate(seconds: number) {
            for (let i = 0; i < seconds * 60; i++) step(1 / 60);
            draw();
          },
        },
      });
    }
    return () => cancelAnimationFrame(raf);
  }, []);

  const poke = () => {
    const s = st.current;
    if (s.mode !== "idle") return;
    s.pokeAt = s.t;
    s.vy = -330;
    s.vel.lean -= 500;
    s.vel.head += 700;
    s.vel.upF += 900;
    s.vel.upB -= 900;
    const lines = doodlePreview.poke;
    setPokeLine(lines[Math.floor(Math.random() * lines.length)]);
    rootRef.current?.setAttribute("data-poked", "true");
    window.setTimeout(() => {
      setPokeLine(null);
      rootRef.current?.setAttribute("data-poked", "false");
    }, 1800);
  };

  const pose = STAGE[page].pose;

  return (
    <div
      className={styles.doodler}
      data-pose={pose}
      data-settled={settled ? "true" : "false"}
      ref={rootRef}
    >
      <p aria-hidden="true" className={styles.bubble}>
        {pokeLine ?? doodlePreview.guide[page]}
      </p>
      <button
        aria-label="Poke the doodle guy"
        className={styles.pokeBtn}
        onClick={poke}
        type="button"
      >
        <svg
          aria-hidden="true"
          className={styles.guy}
          viewBox="-100 -190 200 200"
        >
          <defs>
            {/* line boil, then a white die-cut edge and a soft shadow: a sticker */}
            <filter
              height="140%"
              id="doodle-sticker"
              width="140%"
              x="-20%"
              y="-20%"
            >
              <feTurbulence
                baseFrequency="0.045"
                numOctaves="1"
                result="n"
                seed="1"
                type="fractalNoise"
              >
                <animate
                  attributeName="seed"
                  calcMode="discrete"
                  dur="0.42s"
                  repeatCount="indefinite"
                  values="1;2;3"
                />
              </feTurbulence>
              <feDisplacementMap
                in="SourceGraphic"
                in2="n"
                result="boiled"
                scale="2.6"
              />
              <feMorphology
                in="boiled"
                operator="dilate"
                radius="4"
                result="fat"
              />
              <feFlood floodColor="#fffdf6" />
              <feComposite in2="fat" operator="in" result="edge" />
              <feFlood floodColor="#1c1b19" floodOpacity="0.16" />
              <feComposite in2="fat" operator="in" />
              <feOffset dx="2.5" dy="3.5" result="shadow" />
              <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="edge" />
                <feMergeNode in="boiled" />
              </feMerge>
            </filter>
          </defs>

          <g className={styles.dust} data-part="dust" />

          <g filter="url(#doodle-sticker)">
            {/* scarf tail behind everything */}
            <path className={styles.scarfInk} data-part="scarfInk" />
            <path className={styles.scarf} data-part="scarf" />

            {/* back limbs */}
            <path className={styles.limb} data-part="armB" />
            <g data-part="handB">
              <circle className={styles.hand} r="4.2" />
            </g>
            <path className={styles.limb} data-part="legB" />
            <g data-part="shoeB">
              <path
                className={styles.shoe}
                d="M-6 -1 q0 -7 8 -7 q8 0 10 6 q1 3 -2 3 h-15 q-2 0 -1 -2 z"
              />
              <path className={styles.sole} d="M-7 1 h19" />
            </g>

            {/* tee */}
            <path className={styles.tee} data-part="tee" />

            {/* scarf wrap around the neck */}
            <g data-part="wrap">
              <path
                className={styles.wrap}
                d="M-13 -2 q13 7 26 0 l-1 6 q-12 6 -24 0 z"
              />
            </g>

            {/* front limbs */}
            <path className={styles.limb} data-part="legF" />
            <g data-part="shoeF">
              <path
                className={styles.shoe}
                d="M-6 -1 q0 -7 8 -7 q8 0 10 6 q1 3 -2 3 h-15 q-2 0 -1 -2 z"
              />
              <path className={styles.sole} d="M-7 1 h19" />
            </g>

            {/* head */}
            <g data-part="head">
              <circle className={styles.face} r={HEAD_R} />
              {/* the mop: heavy at the back, a fringe above the eyes, one stubborn tuft */}
              <path
                className={styles.hair}
                d="M-27 8 q-6 -22 6 -32 q14 -10 30 -4 q10 4 12 14 l-6 -2 l-1 8 l-6 -8 l-4 7 l-5 -9 l-5 6 l-4 -8 l-6 6 q-4 4 -6 12 q-2 4 -5 4 z"
              />
              <path
                className={styles.hair}
                d="M0 -29 q1 -12 12 -15 q-5 7 -3 14 z"
              />
              <path
                className={styles.hairLine}
                d="M-16 -18 q6 -6 14 -6 M3 -24 q6 -1 10 3"
              />
              {/* ear, and the pencil tucked behind it */}
              <g className={styles.pencil}>
                <path d="M-31 -12 l24 16 l-3 5 l-24 -16 z" />
                <path className={styles.pencilTip} d="M-7 4 l7 7 l-10 -2 z" />
              </g>
              <path className={styles.ear} d="M-10 0 q-8 -2 -7 6 q1 6 8 4" />
              <g data-part="brows">
                <path className={styles.brow} d="M3 -6 l7 -2 M15 -8 l7 1" />
              </g>
              <g data-part="eyes">
                <ellipse
                  className={styles.eye}
                  cx="7"
                  cy="1"
                  rx="2.4"
                  ry="3.2"
                />
                <ellipse
                  className={styles.eye}
                  cx="19"
                  cy="1"
                  rx="2.4"
                  ry="3.2"
                />
              </g>
              <path className={styles.cheek} d="M20 9 q3 1 5 0" />
              <path className={styles.mouth} data-part="mouth" />
            </g>

            <path className={styles.limb} data-part="armF" />
            <g data-part="handF">
              <circle className={styles.hand} r="4.4" />
            </g>

            {/* props, shown by pose */}
            <g data-part="props">
              <g className={`${styles.prop} ${styles.propLaptop}`}>
                <path d="M-4 -26 h28 l-3 20 h-28 z" />
                <path
                  className={styles.propFill}
                  d="M-1 -22 h21 l-2 13 h-21 z"
                />
                <path d="M-12 -6 h36" />
              </g>
              <g className={`${styles.prop} ${styles.propTrophy}`}>
                <path
                  className={styles.propGold}
                  d="M-11 -30 h22 v6 q0 13 -11 14 q-11 -1 -11 -14 z"
                />
                <path d="M-11 -26 q-7 0 -6 6 q1 4 6 4 M11 -26 q7 0 6 6 q-1 4 -6 4 M0 -10 v6 M-7 -4 h14" />
                <path
                  className={styles.propStar}
                  d="M0 -26 l1.6 3.4 l3.6 .4 l-2.7 2.4 l.8 3.6 l-3.3 -1.9 l-3.3 1.9 l.8 -3.6 l-2.7 -2.4 l3.6 -.4 z"
                />
              </g>
            </g>
            <g data-part="bulb">
              <g className={`${styles.prop} ${styles.propBulb}`}>
                <path
                  className={styles.propGold}
                  d="M0 -12 a9 9 0 0 1 5 16 v4 h-10 v-4 a9 9 0 0 1 5 -16 z"
                />
                <path d="M-4 11 h8 M-14 -14 l-4 -4 M14 -14 l4 -4 M0 -18 v-6 M-17 -2 h-5 M17 -2 h5" />
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
