/**
 * Stick guy engine: procedural run/idle animation plus a verlet ragdoll
 * for falls and drags. Draws to a 2D canvas. No React in here.
 */

type V = { x: number; y: number };
const J = [
  "head",
  "neck",
  "hip",
  "elbowB",
  "handB",
  "elbowF",
  "handF",
  "kneeB",
  "footB",
  "kneeF",
  "footF"
] as const;
type JointName = (typeof J)[number];
type Pose = Record<JointName, V>;

const INK = "#0d0d0d";
const INK_BACK = "#3a3a3a";
const PAPER = "#f6f5f1";
const ROSE = "#ff4d6d";

const v = (x: number, y: number): V => ({ x, y });
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpV = (a: V, b: V, t: number) => v(lerp(a.x, b.x, t), lerp(a.y, b.y, t));
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const approach = (cur: number, target: number, rate: number, dt: number) =>
  lerp(cur, target, 1 - Math.exp(-rate * dt));

function segDist(p: V, a: V, b: V) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}

/** Two-bone IK. Returns the middle joint and the (possibly clamped) end. */
function ik(a: V, c: V, l1: number, l2: number, bend: number) {
  let dx = c.x - a.x;
  let dy = c.y - a.y;
  let d = Math.hypot(dx, dy) || 0.001;
  const max = l1 + l2 - 0.01;
  if (d > max) {
    dx *= max / d;
    dy *= max / d;
    d = max;
  }
  const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const ang = Math.atan2(dy, dx) + bend * Math.acos(cosA);
  return { mid: v(a.x + Math.cos(ang) * l1, a.y + Math.sin(ang) * l1), end: v(a.x + dx, a.y + dy) };
}

type Mode = "alive" | "ragdoll" | "getup" | "rewind";
type Frame = { pose: Pose; cap: V; capAng: number; capOn: boolean };
type Dust = { x: number; y: number; vx: number; vy: number; life: number; r: number };

export type StickGuyLook = "classic" | "detailed" | "marey" | "ink";

export type StickGuySayKind = "refuse" | "fall" | "drag";

export type StickGuyCallbacks = {
  onKnock: () => void;
  onSay: (kind: StickGuySayKind) => void;
  /** Marey look only: true while time runs backwards. */
  onRewind?: (on: boolean) => void;
};

export type StickGuyOptions = {
  look?: StickGuyLook;
  /** Clicks he shrugs off before he can be knocked over or dragged. */
  resist?: number;
};

export class StickGuyEngine {
  private ctx: CanvasRenderingContext2D;
  private raf = 0;
  private last = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private S = 1.4;
  private floor = 0;
  private reduced = false;

  // lengths (scaled in resize)
  private L = { headR: 13, neck: 5, torso: 42, upper: 24, fore: 23, thigh: 29, shin: 30 };

  // alive state
  private mode: Mode = "alive";
  private x = -80;
  private vx = 0;
  private tx = 0;
  private facing = 1;
  private phase = 0;
  private run = 0;
  private skid = 0;
  private crouch = 0;
  private look = 0;
  private t = 0;
  private lookStyle: StickGuyLook;
  private ink = INK;
  private inkRgb = "13,13,13";
  private headFill = "#d3d3d0";
  private capFill = "#ffffff";
  private accent = ROSE;
  private ghosts: Pose[] = [];
  private ghostT = 0;
  private tape: Frame[] = [];
  private rewindI = 0;
  private resist: number;
  private pokes = 0;
  private jumpY = 0;
  private jumpV = 0;
  private faceLockT = 0;
  private dragSayT = 0;
  private gestureDur = 1.8;
  private gesture: "shades" | "watch" | "cap" | "wave" | "wag" | null = null;
  private sHandB: V | null = null;
  private sHandF: V | null = null;
  private gestureT = 0;
  private nextGesture = 4;
  private gestureFlip = false;
  private pointer: V | null = null;
  private lastStepSide = 0;

  // ragdoll
  private pos: V[] = [];
  private prev: V[] = [];
  private bones: [number, number, number][] = [];
  private grab = -1;
  private grabPt: V = v(0, 0);
  private downAt: V | null = null;
  private downTime = 0;
  private dragging = false;
  private ragT = 0;
  private stillT = 0;
  private said = false;
  private getupT = 0;
  private getupFrom: Pose | null = null;

  // cap
  private capOn = true;
  private cap = { p: v(0, 0), vel: v(0, 0), ang: 0, spin: 0, from: v(0, 0), fromAng: 0 };

  private dust: Dust[] = [];
  private lastPose: Pose | null = null;
  private ro: ResizeObserver;

  constructor(
    private canvas: HTMLCanvasElement,
    private bubble: HTMLElement | null,
    private cb: StickGuyCallbacks,
    options: StickGuyOptions = {}
  ) {
    this.lookStyle = options.look ?? "detailed";
    if (this.lookStyle === "marey") {
      this.ink = "#ece8df";
      this.inkRgb = "236,232,223";
      this.headFill = "#000000";
      this.capFill = "#ece8df";
      this.accent = "#e8a33d";
    } else if (this.lookStyle === "ink") {
      this.ink = "#1d1611";
      this.inkRgb = "29,22,17";
      this.headFill = "#eadcc0";
      this.capFill = "#f4ecdc";
      this.accent = "#8e2a1e";
    }
    this.resist = options.resist ?? 0;
    this.ctx = canvas.getContext("2d")!;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.resize();
    this.tx = this.homeX();
    if (this.reduced) this.x = this.tx;
    canvas.addEventListener("pointerdown", this.onDown);
    window.addEventListener("pointermove", this.onMove);
    window.addEventListener("pointerup", this.onUp);
    canvas.addEventListener("pointerleave", this.onLeave);
    canvas.addEventListener("keydown", this.onKey);
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  destroy = () => {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.canvas.removeEventListener("pointerdown", this.onDown);
    window.removeEventListener("pointermove", this.onMove);
    window.removeEventListener("pointerup", this.onUp);
    this.canvas.removeEventListener("pointerleave", this.onLeave);
    this.canvas.removeEventListener("keydown", this.onKey);
  };

  private homeX() {
    return this.w < 720 ? this.w * 0.5 : this.w * 0.74;
  }

  private resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.round(r.width * this.dpr);
    this.canvas.height = Math.round(r.height * this.dpr);
    this.S = this.w < 720 ? 1.15 : 1.55;
    const S = this.S;
    this.L =
      this.lookStyle !== "detailed"
        ? { headR: 25 * S, neck: -4 * S, torso: 30 * S, upper: 20 * S, fore: 19 * S, thigh: 26 * S, shin: 27 * S }
        : { headR: 17 * S, neck: 4 * S, torso: 38 * S, upper: 23 * S, fore: 22 * S, thigh: 28 * S, shin: 29 * S };
    this.floor = this.h - (this.w < 720 ? 44 : 64);
    this.x = clamp(this.x, -100, this.w + 100);
    this.tx = clamp(this.tx || this.homeX(), 40, this.w - 40);
    const L = this.L;
    const idx = (n: JointName) => J.indexOf(n);
    this.bones = [
      [idx("neck"), idx("head"), L.neck + L.headR],
      [idx("neck"), idx("hip"), L.torso],
      [idx("neck"), idx("elbowB"), L.upper],
      [idx("elbowB"), idx("handB"), L.fore],
      [idx("neck"), idx("elbowF"), L.upper],
      [idx("elbowF"), idx("handF"), L.fore],
      [idx("hip"), idx("kneeB"), L.thigh],
      [idx("kneeB"), idx("footB"), L.shin],
      [idx("hip"), idx("kneeF"), L.thigh],
      [idx("kneeF"), idx("footF"), L.shin],
      [idx("head"), idx("hip"), L.torso + L.neck + L.headR]
    ];
  }

  // ---------- input ----------

  private local(e: PointerEvent): V {
    const r = this.canvas.getBoundingClientRect();
    return v(e.clientX - r.left, e.clientY - r.top);
  }

  private hitBody(p: V) {
    const pose = this.lastPose;
    if (!pose) return false;
    const pad = 12 * this.S;
    if (Math.hypot(p.x - pose.head.x, p.y - pose.head.y) < this.L.headR + pad) return true;
    const segs: [JointName, JointName][] = [
      ["neck", "hip"],
      ["neck", "elbowB"],
      ["elbowB", "handB"],
      ["neck", "elbowF"],
      ["elbowF", "handF"],
      ["hip", "kneeB"],
      ["kneeB", "footB"],
      ["hip", "kneeF"],
      ["kneeF", "footF"]
    ];
    return segs.some(([a, b]) => segDist(p, pose[a], pose[b]) < pad);
  }

  private onDown = (e: PointerEvent) => {
    const p = this.local(e);
    if (this.mode === "rewind") return;
    if (this.hitBody(p)) {
      this.downAt = p;
      this.downTime = performance.now();
      this.dragging = false;
      this.canvas.setPointerCapture?.(e.pointerId);
    } else if (this.mode === "alive") {
      this.tx = clamp(p.x, 40, this.w - 40);
    }
  };

  private onMove = (e: PointerEvent) => {
    const p = this.local(e);
    const inside = p.x >= 0 && p.y >= 0 && p.x <= this.w && p.y <= this.h;
    this.pointer = inside ? p : null;
    if (this.downAt && !this.dragging && Math.hypot(p.x - this.downAt.x, p.y - this.downAt.y) > 6) {
      if (this.locked()) {
        this.refuse(this.downAt);
        this.downAt = null;
      } else {
        this.dragging = true;
        if (this.mode !== "ragdoll") this.startRagdoll(0);
        this.grab = this.nearestJoint(this.downAt);
        this.said = true;
        this.dragSayT = 0;
        this.cb.onSay("drag");
      }
    }
    if (this.dragging) this.grabPt = p;
    if (inside) this.canvas.style.cursor = this.dragging ? "grabbing" : this.hitBody(p) ? "grab" : "pointer";
  };

  private onUp = () => {
    if (!this.downAt) return;
    if (this.dragging) {
      this.grab = -1;
      this.ragT = 0.2;
      this.stillT = 0;
    } else {
      this.knock(this.downAt);
    }
    this.downAt = null;
    this.dragging = false;
  };

  private onLeave = () => {
    this.pointer = null;
  };

  private onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const pose = this.lastPose;
      if (pose) this.knock(v(pose.neck.x - this.facing * 20, pose.neck.y));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      if (this.mode === "alive") this.tx = clamp(this.x + (e.key === "ArrowLeft" ? -160 : 160), 40, this.w - 40);
    }
  };

  private nearestJoint(p: V) {
    let best = 0;
    let bd = Infinity;
    this.pos.forEach((q, i) => {
      const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  }

  // ---------- ragdoll ----------

  private locked() {
    return this.mode === "alive" && this.pokes < this.resist;
  }

  /** He won't go down yet: hop away from the click and wag a finger. */
  private refuse(at: V) {
    const pose = this.lastPose;
    if (!pose) return;
    this.pokes++;
    const away = at.x < pose.hip.x ? 1 : -1;
    if (this.jumpY === 0) this.jumpV = -430 * this.S * 0.75;
    this.tx = clamp(this.x + away * 70 * this.S, 40, this.w - 40);
    this.facing = -away;
    this.faceLockT = 1.4;
    this.gesture = "wag";
    this.gestureT = 0;
    this.gestureDur = 1.4;
    this.cb.onSay("refuse");
  }

  private knock(at: V) {
    const pose = this.lastPose;
    if (!pose || this.mode === "rewind") return;
    if (this.locked()) {
      this.refuse(at);
      return;
    }
    const side = at.x < pose.hip.x ? 1 : -1; // push away from the click
    const power = (this.mode === "ragdoll" ? 0.8 : 1) * (0.9 + Math.random() * 0.25);
    this.startRagdoll(side * power);
  }

  private startRagdoll(push: number) {
    const pose = this.lastPose!;
    const S = this.S;
    const dt = 1 / 60;
    if (this.mode !== "ragdoll") {
      if (this.lookStyle === "marey") {
        this.tape = [];
        this.cap.p = { ...pose.head };
        this.cap.ang = Math.atan2(pose.head.y - pose.neck.y, pose.head.x - pose.neck.x) + Math.PI / 2;
        this.record(pose);
      }
      this.pos = J.map((n) => ({ ...pose[n] }));
      this.prev = J.map((n, i) => {
        const p = this.pos[i];
        return v(p.x - this.vx * dt, p.y);
      });
    }
    const hipY = pose.hip.y;
    this.pos.forEach((p, i) => {
      const height = clamp((hipY - p.y) / (this.L.torso + this.L.headR * 2), -0.6, 1.4);
      const kick = push * (260 + 520 * Math.max(0, height)) * S * 0.75;
      const up = (420 + 120 * Math.random()) * S * 0.75 * (push === 0 ? 0 : 1);
      const vel = v(kick - push * Math.max(0, -height) * 300 * S, -up * (0.6 + 0.4 * Math.max(0, height)));
      this.prev[i] = v(p.x - vel.x * dt, p.y - vel.y * dt);
    });
    if (this.capOn && push !== 0) {
      this.capOn = false;
      const head = pose.head;
      this.cap.p = v(head.x, head.y);
      this.cap.vel = v(push * 380 * S * 0.8, -760 * S * 0.75);
      this.cap.ang = Math.atan2(head.y - pose.neck.y, head.x - pose.neck.x) + Math.PI / 2;
      this.cap.spin = push * (9 + Math.random() * 6);
    }
    this.mode = "ragdoll";
    this.ragT = 0;
    this.stillT = 0;
    if (push !== 0) {
      this.said = false;
      this.cb.onKnock();
      this.puff(pose.hip.x, this.floor, 4);
    }
  }

  private stepRagdoll(dt: number) {
    const steps = 3;
    const h = dt / steps;
    const g = 2400 * this.S * 0.75;
    let motion = 0;
    for (let s = 0; s < steps; s++) {
      for (let i = 0; i < this.pos.length; i++) {
        const p = this.pos[i];
        const q = this.prev[i];
        const vx = (p.x - q.x) * 0.996;
        const vy = (p.y - q.y) * 0.996;
        this.prev[i] = v(p.x, p.y);
        p.x += vx;
        p.y += vy + g * h * h;
        motion += Math.abs(vx) + Math.abs(vy);
      }
      if (this.grab >= 0) {
        const p = this.pos[this.grab];
        p.x = lerp(p.x, this.grabPt.x, 0.5);
        p.y = lerp(p.y, this.grabPt.y, 0.5);
      }
      for (let k = 0; k < 10; k++) {
        for (const [a, b, len] of this.bones) {
          const pa = this.pos[a];
          const pb = this.pos[b];
          const dx = pb.x - pa.x;
          const dy = pb.y - pa.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const diff = (d - len) / d / 2;
          pa.x += dx * diff;
          pa.y += dy * diff;
          pb.x -= dx * diff;
          pb.y -= dy * diff;
        }
        this.collide();
      }
    }
    return motion / steps;
  }

  private collide() {
    const headI = 0;
    for (let i = 0; i < this.pos.length; i++) {
      const p = this.pos[i];
      const q = this.prev[i];
      const r = i === headI ? this.L.headR + 1 : 3 * this.S;
      if (p.y > this.floor - r) {
        const vy = p.y - q.y;
        p.y = this.floor - r;
        q.x = lerp(q.x, p.x, 0.25); // friction
        if (vy > 4) {
          q.y = p.y + vy * 0.25; // bounce
          if (vy > 9 && i === headI) this.puff(p.x, this.floor, 3);
        }
      }
      if (p.x < r) {
        p.x = r;
        q.x = p.x + (p.x - q.x) * 0.4;
      }
      if (p.x > this.w - r) {
        p.x = this.w - r;
        q.x = p.x + (p.x - q.x) * 0.4;
      }
    }
  }

  private ragPose(): Pose {
    const out = {} as Pose;
    J.forEach((n, i) => (out[n] = { ...this.pos[i] }));
    return out;
  }

  // ---------- alive pose ----------

  private alivePose(): Pose {
    const { L, S, facing: f } = this;
    const legLen = L.thigh + L.shin;
    const p = this.phase;
    const run = this.run;
    const breathe = this.reduced ? 0 : Math.sin(this.t * 2.1);
    const bob = run * Math.abs(Math.sin(p)) * 6 * S;
    // idle loop: a slow knee bounce, the body never fully stops
    const still = (1 - run) * (1 - this.skid) * (this.reduced ? 0 : 1);
    const beat = this.t * 3.2;
    const idleBob = still * (0.5 - 0.5 * Math.cos(beat)) * 3.2 * S;
    const air = clamp(-this.jumpY / (40 * S), 0, 1);
    const hip = v(
      this.x,
      this.floor - legLen * (0.95 - this.crouch * 0.3) - bob + breathe * 0.6 + idleBob + this.jumpY
    );
    const lean = run * 0.3 - this.skid * 0.32 + this.crouch * 0.25;
    const torsoAng = -Math.PI / 2 + f * lean;
    const neck = v(hip.x + Math.cos(torsoAng) * L.torso, hip.y + Math.sin(torsoAng) * L.torso + breathe * 0.8);

    // head
    let tilt = this.look * 0.35 * (1 - run) + still * Math.sin(beat - 0.9) * 0.05;
    const gw = this.gestureWeight();
    if (this.gesture === "watch") tilt = lerp(tilt, 0.45, gw);
    const headAng = torsoAng + f * tilt;
    const head = v(neck.x + Math.cos(headAng) * (L.neck + L.headR), neck.y + Math.sin(headAng) * (L.neck + L.headR));

    // legs
    const A = 22 * S;
    const lift = 20 * S;
    const footFor = (ph: number, idle: number, skidOff: number) => {
      const runX = -Math.cos(ph) * A * f;
      const runY = -Math.max(0, Math.sin(ph)) * lift;
      const x = hip.x + lerp(lerp(idle * f, runX, run), skidOff * f, this.skid);
      const y = this.floor + lerp(runY * run, 0, this.skid);
      return v(x, Math.min(y, hip.y + legLen * 0.92 - air * 8 * S));
    };
    const footB = footFor(p, -11 * S, -4 * S);
    const footF = footFor(p + Math.PI, 12 * S, 24 * S);
    const legB = ik(hip, footB, L.thigh, L.shin, -f);
    const legF = ik(hip, footF, L.thigh, L.shin, -f);

    // arms: hand targets, then IK
    const armLen = L.upper + L.fore;
    const swing = (s: number) => {
      const a = Math.PI / 2 - f * s * 1.05 * run - f * lean * 0.6;
      return v(neck.x + Math.cos(a) * armLen * 0.72, neck.y + Math.sin(a) * armLen * 0.72);
    };
    const sway = this.reduced ? 0 : Math.sin(this.t * 1.3) * 2 * S;
    const lag = still * (0.5 - 0.5 * Math.cos(beat - 0.8)) * 2.5 * S;
    // back hand rests on the hip, elbow out: the cool stance
    const idleB =
      this.lookStyle !== "detailed"
        ? v(hip.x - f * 5 * S, hip.y - 3 * S)
        : v(neck.x - f * 8 * S + sway, neck.y + armLen - 6 * S);
    let handB = lerpV(idleB, swing(Math.cos(p)), run);
    let handF = lerpV(v(neck.x + f * 7 * S + sway, neck.y + armLen - 5 * S + lag), swing(-Math.cos(p)), run);
    // skid: arms fling forward
    handB = lerpV(handB, v(neck.x + f * armLen * 0.6, neck.y - armLen * 0.2), this.skid * 0.8);
    handF = lerpV(handF, v(neck.x + f * armLen * 0.85, neck.y - armLen * 0.05), this.skid);
    if (this.gesture === "wag") {
      const wob = Math.sin(this.gestureT * 20) * 5 * S;
      handF = lerpV(handF, v(neck.x + f * armLen * 0.55 + wob, neck.y - armLen * 0.35), gw);
    } else if (this.gesture === "cap") {
      handF = lerpV(handF, v(head.x + f * L.headR * 1.2, head.y - L.headR * 0.7), gw);
    } else if (this.gesture === "wave") {
      const wob = Math.sin(this.gestureT * 14) * 9 * S;
      handF = lerpV(handF, v(neck.x + f * armLen * 0.45 + wob, neck.y - armLen * 0.75), gw);
    } else if (this.gesture === "shades") {
      handF = lerpV(handF, v(head.x + f * L.headR * 0.7, head.y - L.headR * 0.05), gw);
    } else if (this.gesture === "watch") {
      handF = lerpV(handF, v(neck.x + f * armLen * 0.5, neck.y + armLen * 0.3), gw);
      handB = lerpV(handB, v(neck.x + f * armLen * 0.35, neck.y + armLen * 0.38), gw * 0.9);
    }
    if (this.lookStyle !== "detailed") {
      // follow-through: hands trail their targets a touch, relative to the neck
      const k = 1 - Math.exp(-20 * this.dtLast);
      const relB = v(handB.x - neck.x, handB.y - neck.y);
      const relF = v(handF.x - neck.x, handF.y - neck.y);
      this.sHandB = this.sHandB ? lerpV(this.sHandB, relB, k) : relB;
      this.sHandF = this.sHandF ? lerpV(this.sHandF, relF, k) : relF;
      handB = v(neck.x + this.sHandB.x, neck.y + this.sHandB.y);
      handF = v(neck.x + this.sHandF.x, neck.y + this.sHandF.y);
    }
    const armB = ik(neck, handB, L.upper, L.fore, f);
    const armF = ik(neck, handF, L.upper, L.fore, f);

    return {
      head,
      neck,
      hip,
      elbowB: armB.mid,
      handB: armB.end,
      elbowF: armF.mid,
      handF: armF.end,
      kneeB: legB.mid,
      footB: legB.end,
      kneeF: legF.mid,
      footF: legF.end
    };
  }

  private gestureWeight() {
    if (!this.gesture) return 0;
    const dur = this.gestureDur;
    const t = this.gestureT;
    if (t < 0.35) return ease(t / 0.35);
    if (t > dur - 0.35) return ease(clamp((dur - t) / 0.35, 0, 1));
    return 1;
  }

  private updateAlive(dt: number) {
    const S = this.S;
    const maxV = 560 * S * 0.75;
    const dx = this.tx - this.x;
    const want = Math.abs(dx) < 3 ? 0 : clamp(dx * 5, -maxV, maxV);
    const accel = 2600 * S * 0.75;
    const before = this.vx;
    this.vx += clamp(want - this.vx, -accel * dt, accel * dt);
    this.x += this.vx * dt;
    const speed = Math.abs(this.vx);

    // skid when braking hard
    const braking = Math.abs(before) > maxV * 0.55 && Math.abs(want) < Math.abs(before) * 0.6;
    this.skid = approach(this.skid, braking ? 1 : 0, braking ? 14 : 6, dt);
    if (braking && Math.random() < 0.6) this.puff(this.x + this.facing * 18 * S, this.floor, 1);

    this.faceLockT = Math.max(0, this.faceLockT - dt);
    if (this.jumpY < 0 || this.jumpV < 0) {
      this.jumpV += 2600 * S * 0.75 * dt;
      this.jumpY += this.jumpV * dt;
      if (this.jumpY >= 0) {
        this.jumpY = 0;
        this.jumpV = 0;
        this.crouch = 0.6;
        this.puff(this.x, this.floor, 3);
      }
    }
    if (this.faceLockT > 0) {
      // keep facing whoever poked him
    } else if (speed > 40) this.facing = Math.sign(this.vx);
    else if (this.pointer && Math.abs(this.pointer.x - this.x) > 30 && !this.gesture) {
      this.facing = this.pointer.x > this.x ? 1 : -1;
    }

    this.run = approach(this.run, clamp(speed / maxV, 0, 1) * (1 - this.skid), 10, dt);
    const A = 22 * S;
    this.phase += (speed * dt * Math.PI) / (2 * A);
    const side = Math.floor(this.phase / Math.PI);
    if (side !== this.lastStepSide && this.run > 0.4) {
      this.lastStepSide = side;
      this.puff(this.x - this.facing * 10 * S, this.floor, 1);
    }

    // head look at pointer
    if (this.pointer) {
      const head = this.lastPose?.head ?? v(this.x, this.floor - 150);
      const a = Math.atan2(this.pointer.y - head.y, Math.abs(this.pointer.x - head.x) + 1);
      this.look = approach(this.look, clamp(a, -0.8, 0.8), 6, dt);
    } else this.look = approach(this.look, 0, 3, dt);

    this.crouch = approach(this.crouch, 0, 5, dt);

    // idle gestures
    if (!this.reduced && speed < 20) {
      if (this.gesture) {
        this.gestureT += dt;
        if (this.gestureT > this.gestureDur) {
          this.gesture = null;
          this.gestureDur = 1.8;
          this.nextGesture = 5 + Math.random() * 3;
        }
      } else {
        this.nextGesture -= dt;
        if (this.nextGesture <= 0) {
          this.gestureDur = 1.8;
          this.gesture =
            this.lookStyle !== "detailed"
              ? this.gestureFlip
                ? "wave"
                : "cap"
              : this.gestureFlip
                ? "watch"
                : "shades";
          this.gestureFlip = !this.gestureFlip;
          this.gestureT = 0;
        }
      }
    } else if (this.gesture === "wag") {
      this.gestureT += dt;
      if (this.gestureT > this.gestureDur) this.gesture = null;
    } else if (this.gesture) {
      this.gesture = null;
      this.nextGesture = 4;
    }
  }

  // ---------- frame ----------

  private frame = (now: number) => {
    const dt = Math.min(0.033, (now - this.last) / 1000);
    this.last = now;
    this.tick(dt);
    this.raf = requestAnimationFrame(this.frame);
  };

  /** Dev helper: run the simulation forward synchronously. */
  simulate(seconds: number) {
    for (let t = 0; t < seconds; t += 1 / 60) this.tick(1 / 60);
  }

  /** Dev helper: knock him over as if clicked from the left. */
  poke() {
    const pose = this.lastPose;
    if (pose) this.knock(v(pose.hip.x - 30, pose.hip.y));
  }

  private dtLast = 1 / 60;

  private tick(dt: number) {
    this.t += dt;
    this.dtLast = dt;
    let pose: Pose;

    if (this.mode === "alive") {
      this.updateAlive(dt);
      pose = this.alivePose();
    } else if (this.mode === "ragdoll") {
      this.ragT += dt;
      const motion = this.stepRagdoll(dt);
      pose = this.ragPose();
      if (!this.said && this.ragT > 0.45) {
        this.said = true;
        this.cb.onSay("fall");
      }
      if (this.grab >= 0) {
        this.dragSayT += dt;
        if (this.dragSayT > 2.4) {
          this.dragSayT = 0;
          this.cb.onSay("drag");
        }
      }
      if (this.grab < 0) {
        this.stillT = motion < 0.35 * this.S ? this.stillT + dt : 0;
        if ((this.stillT > 0.5 && this.ragT > 1.1) || this.ragT > 3.6) {
          if (this.lookStyle === "marey") this.beginRewind();
          else this.beginGetup(pose);
        }
      }
    } else if (this.mode === "rewind") {
      // play the fall back, a bit faster than it happened
      this.rewindI = Math.max(0, this.rewindI - 1.7);
      const fr = this.tape[Math.floor(this.rewindI)];
      pose = fr.pose;
      this.capOn = fr.capOn;
      this.cap.p = { ...fr.cap };
      this.cap.ang = fr.capAng;
      if (this.rewindI <= 0) {
        this.mode = "alive";
        this.capOn = true;
        this.tape = [];
        this.vx = 0;
        this.tx = this.x;
        this.cb.onRewind?.(false);
      }
    } else {
      this.getupT += dt;
      const u = clamp(this.getupT / 0.8, 0, 1);
      this.updateAlive(dt);
      const target = this.alivePose();
      const from = this.getupFrom!;
      const e = ease(u);
      pose = {} as Pose;
      J.forEach((n) => {
        const arc = n === "head" || n === "neck" ? Math.sin(Math.PI * e) * 10 * this.S : 0;
        const p = lerpV(from[n], target[n], e);
        pose[n] = v(p.x, p.y - arc);
      });
      if (u >= 1) {
        this.mode = "alive";
        this.capOn = true;
      }
    }

    if (this.mode !== "rewind") this.updateCap(dt, pose);
    if (this.mode === "ragdoll" && this.lookStyle === "marey" && this.tape.length < 1500) this.record(pose);
    if (this.lookStyle === "marey" && !this.reduced) {
      this.ghostT += dt;
      if (this.ghostT > 0.06) {
        this.ghostT = 0;
        this.ghosts.push(pose);
        if (this.ghosts.length > 6) this.ghosts.shift();
      }
    }
    this.updateDust(dt);
    this.lastPose = pose;
    this.draw(pose);
    this.placeBubble(pose);
  }

  private record(pose: Pose) {
    this.tape.push({ pose, cap: { ...this.cap.p }, capAng: this.cap.ang, capOn: this.capOn });
  }

  private beginRewind() {
    if (this.tape.length < 2) {
      this.beginGetup(this.lastPose!);
      return;
    }
    this.mode = "rewind";
    this.rewindI = this.tape.length - 1;
    this.cb.onRewind?.(true);
  }

  private beginGetup(pose: Pose) {
    this.mode = "getup";
    this.getupT = 0;
    this.getupFrom = pose;
    this.x = clamp(pose.hip.x, 40, this.w - 40);
    this.tx = this.x;
    this.vx = 0;
    this.crouch = 1;
    this.skid = 0;
    this.run = 0;
    this.facing = pose.head.x >= pose.hip.x ? 1 : -1;
    this.cap.from = { ...this.cap.p };
    this.cap.fromAng = this.cap.ang;
  }

  private updateCap(dt: number, pose: Pose) {
    if (this.capOn) return;
    const c = this.cap;
    if (this.mode === "getup") {
      const u = ease(clamp(this.getupT / 0.8, 0, 1));
      const headAng = Math.atan2(pose.head.y - pose.neck.y, pose.head.x - pose.neck.x) + Math.PI / 2;
      c.p = v(lerp(c.from.x, pose.head.x, u), lerp(c.from.y, pose.head.y, u) - Math.sin(Math.PI * u) * 90 * this.S);
      let target = headAng;
      while (target - c.fromAng > Math.PI) target -= Math.PI * 2;
      while (target - c.fromAng < -Math.PI) target += Math.PI * 2;
      c.ang = lerp(c.fromAng, target, u);
      return;
    }
    const g = 2400 * this.S * 0.75;
    c.vel.y += g * dt;
    c.p.x += c.vel.x * dt;
    c.p.y += c.vel.y * dt;
    c.ang += c.spin * dt;
    const r = this.L.headR * 0.55;
    if (c.p.y > this.floor - r) {
      c.p.y = this.floor - r;
      c.vel.y *= -0.3;
      c.vel.x *= 0.6;
      c.spin *= 0.4;
      // settle flat (brim down)
      const twoPi = Math.PI * 2;
      const flat = Math.round(c.ang / twoPi) * twoPi;
      c.ang = lerp(c.ang, flat, 0.25);
    }
    if (c.p.x < r || c.p.x > this.w - r) {
      c.p.x = clamp(c.p.x, r, this.w - r);
      c.vel.x *= -0.5;
    }
  }

  private puff(x: number, y: number, n: number) {
    if (this.reduced) return;
    for (let i = 0; i < n; i++) {
      this.dust.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y - 2,
        vx: (Math.random() - 0.5) * 120,
        vy: -40 - Math.random() * 80,
        life: 1,
        r: (2 + Math.random() * 3) * this.S
      });
    }
  }

  private updateDust(dt: number) {
    this.dust = this.dust.filter((d) => {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vy += 60 * dt;
      d.life -= dt * 1.8;
      return d.life > 0;
    });
  }

  private placeBubble(pose: Pose) {
    if (!this.bubble) return;
    const x = clamp(pose.head.x, 132, this.w - 132);
    const top = Math.min(pose.head.y, pose.neck.y) - this.L.headR * 2.6;
    this.bubble.style.transform = `translate(${x.toFixed(1)}px, ${Math.max(8, top).toFixed(1)}px) translate(-50%, -100%)`;
  }

  // ---------- drawing ----------

  private draw(pose: Pose) {
    const { ctx, S, L } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // floor line, a little hand-drawn wobble
    ctx.strokeStyle = this.ink;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= this.w; x += 24) {
      const y = this.floor + Math.sin(x * 0.05) * 0.8 + Math.sin(x * 0.013) * 1.2;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // shadow
    if (this.mode !== "ragdoll") {
      const lift = clamp((this.floor - Math.max(pose.footB.y, pose.footF.y)) / (40 * S), 0, 1);
      ctx.fillStyle = `rgba(${this.inkRgb},0.12)`;
      ctx.beginPath();
      ctx.ellipse(pose.hip.x, this.floor + 3, 26 * S * (1 - lift * 0.3), 4 * S, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // dust
    for (const d of this.dust) {
      ctx.strokeStyle = `rgba(${this.inkRgb},${(d.life * 0.55).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * (1.6 - d.life * 0.6), 0, Math.PI * 2);
      ctx.stroke();
    }

    const f =
      this.mode === "ragdoll" || this.mode === "rewind" ? (pose.head.x >= pose.hip.x ? 1 : -1) : this.facing;
    if (this.lookStyle === "marey") {
      // chronophotograph: earlier instants of the same body, fading out
      this.ghosts.forEach((g, i) => {
        ctx.globalAlpha = ((i + 1) / (this.ghosts.length + 1)) * (this.mode === "rewind" ? 0.5 : 0.28);
        const gf = this.mode === "ragdoll" || this.mode === "rewind" ? (g.head.x >= g.hip.x ? 1 : -1) : f;
        this.drawClassic(g, gf, true);
      });
      ctx.globalAlpha = 1;
    }
    if (this.lookStyle !== "detailed") {
      this.drawClassic(pose, f);
      return;
    }
    const limb = (a: V, b: V, c: V, w: number, color: string, sleeve: boolean) => {
      ctx.strokeStyle = color;
      if (sleeve) {
        ctx.lineWidth = 10 * S;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
    };

    // back limbs
    limb(pose.neck, pose.elbowB, pose.handB, 4 * S, INK_BACK, true);
    this.hand(pose.handB, INK_BACK);
    limb(pose.hip, pose.kneeB, pose.footB, 4.5 * S, INK_BACK, false);
    this.shoe(pose.kneeB, pose.footB, f, true);

    // front leg
    limb(pose.hip, pose.kneeF, pose.footF, 4.5 * S, INK, false);
    this.shoe(pose.kneeF, pose.footF, f, false);

    // jacket
    this.jacket(pose, f);

    // head + cap
    this.head(pose, f);

    // front arm (sleeve over the jacket)
    limb(pose.neck, pose.elbowF, pose.handF, 4 * S, INK, true);
    this.hand(pose.handF, INK);
    // jacket sleeve highlight
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1.5 * S;
    ctx.beginPath();
    ctx.moveTo(pose.neck.x, pose.neck.y - 2 * S);
    ctx.lineTo(lerp(pose.neck.x, pose.elbowF.x, 0.85), lerp(pose.neck.y, pose.elbowF.y, 0.85) - 2 * S);
    ctx.stroke();

    if (!this.capOn) this.drawCap(this.cap.p, this.cap.ang, f);

    // dizzy stars while down
    if (this.mode === "ragdoll" && this.ragT > 0.6) {
      for (let i = 0; i < 3; i++) {
        const a = this.t * 5 + (i * Math.PI * 2) / 3;
        this.star(pose.head.x + Math.cos(a) * L.headR * 1.5, pose.head.y - L.headR * 1.2 + Math.sin(a) * L.headR * 0.45, 4 * S);
      }
    }
  }

  /**
   * Flash-cartoon stick style: noodle limbs drawn as tapered brush strokes
   * (curved through each joint), a big pale oval head with a heavy uneven
   * outline, one sharp pair of shades, small white cap.
   */
  private drawClassic(pose: Pose, f: number, ghost = false) {
    const { ctx, S, L } = this;
    if (this.lookStyle === "ink" && !ghost) this.wash(pose);
    ctx.fillStyle = this.ink;
    const w = 3.4 * S;
    // back limbs, then front leg + torso
    this.brush(pose.neck, pose.elbowB, pose.handB, w, w * 0.7);
    this.brush(pose.hip, pose.kneeB, pose.footB, w * 1.05, w * 0.8);
    this.brush(pose.hip, pose.kneeF, pose.footF, w * 1.05, w * 0.8);
    const mid = lerpV(pose.hip, pose.neck, 0.5);
    this.brush(pose.hip, v(mid.x - f * 1.5 * S, mid.y), pose.neck, w * 1.15, w);

    // head
    const ang = Math.atan2(pose.head.y - pose.neck.y, pose.head.x - pose.neck.x) + Math.PI / 2;
    const r = L.headR;
    ctx.save();
    ctx.translate(pose.head.x, pose.head.y);
    ctx.rotate(ang);
    ctx.scale(f, 1);
    ctx.rotate(-0.12);
    // heavy outline: a black oval nudged down and back, so the line thickens at the jaw
    ctx.fillStyle = this.ink;
    ctx.beginPath();
    ctx.ellipse(-0.9 * S, 1.2 * S, r * 1.1 + 3.6 * S, r * 0.92 + 3.8 * S, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.1, r * 0.92, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.headFill;
    ctx.fill();
    ctx.save();
    ctx.clip();
    // shades: a long sharp blade across the face, thick at the front lens
    ctx.fillStyle = this.ink;
    ctx.beginPath();
    ctx.moveTo(-r * 1.2, r * 0.42);
    ctx.quadraticCurveTo(-r * 0.2, r * 0.18, r * 0.42, -r * 0.3);
    ctx.lineTo(r * 0.92, -r * 0.62);
    ctx.lineTo(r * 0.86, -r * 0.2);
    ctx.quadraticCurveTo(r * 0.62, r * 0.12, r * 0.3, r * 0.2);
    ctx.lineTo(r * 0.18, r * 0.14);
    ctx.quadraticCurveTo(-r * 0.3, r * 0.4, -r * 1.2, r * 0.56);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // front arm over the head's edge
    this.brush(pose.neck, pose.elbowF, pose.handF, w, w * 0.7);
    if (this.gesture === "wag" && this.mode === "alive") {
      const d = v(pose.handF.x - pose.elbowF.x, pose.handF.y - pose.elbowF.y);
      const n = Math.hypot(d.x, d.y) || 1;
      const tip = v(pose.handF.x + (d.x / n) * 9 * S, pose.handF.y + (d.y / n) * 9 * S);
      this.brush(pose.handF, lerpV(pose.handF, tip, 0.5), tip, w * 0.7, w * 0.45);
    }
    if (ghost) return;
    if (this.capOn) this.drawCap(pose.head, ang, f);
    else this.drawCap(this.cap.p, this.cap.ang, f);

    if (this.mode === "ragdoll" && this.ragT > 0.6 && this.grab < 0 && this.lookStyle !== "marey") {
      for (let i = 0; i < 3; i++) {
        const a = this.t * 5 + (i * Math.PI * 2) / 3;
        this.star(pose.head.x + Math.cos(a) * r * 1.5, pose.head.y - r * 1.3 + Math.sin(a) * r * 0.4, 4 * S);
      }
    }
  }

  /** A soft blood-red watercolor wash behind the body, like a painted panel. */
  private wash(pose: Pose) {
    const { ctx, S } = this;
    const cx = (pose.hip.x + pose.neck.x) / 2;
    const cy = (pose.hip.y + pose.neck.y) / 2;
    const r = 70 * S;
    const g = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    g.addColorStop(0, "rgba(142,42,30,0.22)");
    g.addColorStop(0.6, "rgba(142,42,30,0.09)");
    g.addColorStop(1, "rgba(142,42,30,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.8, r * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  /** A tapered brush stroke that curves through `mid`. */
  private brush(a: V, mid: V, c: V, w0: number, w1: number) {
    const ctx = this.ctx;
    const ctrl = v(2 * mid.x - (a.x + c.x) / 2, 2 * mid.y - (a.y + c.y) / 2);
    const N = 16;
    const left: V[] = [];
    const right: V[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const u = 1 - t;
      const x = u * u * a.x + 2 * u * t * ctrl.x + t * t * c.x;
      const y = u * u * a.y + 2 * u * t * ctrl.y + t * t * c.y;
      const dx = 2 * u * (ctrl.x - a.x) + 2 * t * (c.x - ctrl.x);
      const dy = 2 * u * (ctrl.y - a.y) + 2 * t * (c.y - ctrl.y);
      const n = Math.hypot(dx, dy) || 1;
      // slight swell in the middle, like a pressure-sensitive pen
      let hw = (lerp(w0, w1, t) * (1 + 0.18 * Math.sin(Math.PI * t))) / 2;
      if (this.lookStyle === "ink") {
        // line boil: the stroke is redrawn slightly differently 8 times a second
        const seed = Math.floor(this.t * 8) * 13.7 + a.x * 0.01 + c.y * 0.013;
        hw *= 1 + 0.32 * Math.sin(seed + t * 9.1) * Math.sin(seed * 1.7 + t * 4.3);
      }
      left.push(v(x - (dy / n) * hw, y + (dx / n) * hw));
      right.push(v(x + (dy / n) * hw, y - (dx / n) * hw));
    }
    ctx.fillStyle = this.ink;
    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    for (const q of left) ctx.lineTo(q.x, q.y);
    for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i].x, right[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(a.x, a.y, w0 / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(c.x, c.y, w1 / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  private hand(p: V, color: string) {
    const { ctx, S } = this;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.4 * S, 0, Math.PI * 2);
    ctx.fill();
  }

  private shoe(knee: V, foot: V, f: number, back: boolean) {
    const { ctx, S } = this;
    const shin = Math.atan2(foot.y - knee.y, foot.x - knee.x);
    const a = shin - f * (Math.PI / 2);
    ctx.save();
    ctx.translate(foot.x, foot.y);
    ctx.rotate(a);
    ctx.fillStyle = back ? "#d63c5b" : ROSE;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2 * S;
    ctx.beginPath();
    ctx.roundRect(-4 * S, -4.5 * S, 15 * S, 8 * S, 4 * S);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PAPER;
    ctx.fillRect(-4 * S, 1.2 * S, 15 * S, 1.6 * S);
    ctx.restore();
  }

  private jacket(pose: Pose, f: number) {
    const { ctx, S } = this;
    const { neck, hip } = pose;
    const ax = neck.x - hip.x;
    const ay = neck.y - hip.y;
    const len = Math.hypot(ax, ay) || 1;
    const ux = ax / len;
    const uy = ay / len;
    const nx = -uy;
    const ny = ux;
    const P = (along: number, side: number) => v(hip.x + ux * along + nx * side, hip.y + uy * along + ny * side);
    const sw = 10 * S;
    const hw = 9 * S;
    const shoulderL = P(len - 2 * S, sw);
    const shoulderR = P(len - 2 * S, -sw);
    const hemL = P(-4 * S, hw);
    const hemR = P(-4 * S, -hw);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo(shoulderL.x, shoulderL.y);
    ctx.quadraticCurveTo(P(len + 4 * S, 0).x, P(len + 4 * S, 0).y, shoulderR.x, shoulderR.y);
    ctx.lineTo(hemR.x, hemR.y);
    ctx.lineTo(hemL.x, hemL.y);
    ctx.closePath();
    ctx.fill();
    // tee peeking at the collar
    const v1 = P(len, 4 * S);
    const v2 = P(len, -4 * S);
    const v3 = P(len - 11 * S, -f * 1 * S);
    ctx.fillStyle = PAPER;
    ctx.beginPath();
    ctx.moveTo(v1.x, v1.y);
    ctx.lineTo(v2.x, v2.y);
    ctx.lineTo(v3.x, v3.y);
    ctx.closePath();
    ctx.fill();
    // lapels + zip
    ctx.strokeStyle = "#5a5a5a";
    ctx.lineWidth = 1.4 * S;
    ctx.beginPath();
    const l1 = P(len, 5.5 * S);
    const l2 = P(len - 14 * S, 1 * S);
    const r1 = P(len, -5.5 * S);
    const r2 = P(len - 14 * S, -1 * S);
    ctx.moveTo(l1.x, l1.y);
    ctx.lineTo(l2.x, l2.y);
    ctx.moveTo(r1.x, r1.y);
    ctx.lineTo(r2.x, r2.y);
    const z1 = P(len - 12 * S, -f * 2 * S);
    const z2 = P(-3 * S, -f * 2 * S);
    ctx.moveTo(z1.x, z1.y);
    ctx.lineTo(z2.x, z2.y);
    ctx.stroke();
    // leather shine
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.6 * S;
    const s1 = P(len - 8 * S, f * 6.5 * S);
    const s2 = P(4 * S, f * 6 * S);
    ctx.beginPath();
    ctx.moveTo(s1.x, s1.y);
    ctx.lineTo(s2.x, s2.y);
    ctx.stroke();
  }

  private head(pose: Pose, f: number) {
    const { ctx, L, S } = this;
    const r = L.headR;
    const ang = Math.atan2(pose.head.y - pose.neck.y, pose.head.x - pose.neck.x) + Math.PI / 2;
    ctx.save();
    ctx.translate(pose.head.x, pose.head.y);
    ctx.rotate(ang);
    ctx.scale(f, 1);

    // face
    ctx.fillStyle = PAPER;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6 * S;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.clip();
    // beard
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo(-r * 0.25, r * 0.15);
    ctx.quadraticCurveTo(r * 0.1, r * 0.5, r * 1.1, r * 0.4);
    ctx.lineTo(r * 1.1, r * 1.2);
    ctx.lineTo(-r * 0.6, r * 1.2);
    ctx.closePath();
    ctx.fill();
    // faded sides at the back
    ctx.fillStyle = "rgba(13,13,13,0.28)";
    ctx.beginPath();
    ctx.ellipse(-r * 0.95, -r * 0.2, r * 0.35, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!this.capOn) {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.moveTo(-r * 1.1, -r * 0.35);
      ctx.quadraticCurveTo(0, -r * 0.75, r * 1.1, -r * 0.45);
      ctx.lineTo(r * 1.1, -r * 1.2);
      ctx.lineTo(-r * 1.1, -r * 1.2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    // mouth (a smirk)
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(r * 0.4, r * 0.62);
    ctx.quadraticCurveTo(r * 0.62, r * 0.66, r * 0.8, r * 0.52);
    ctx.stroke();

    // shades
    ctx.fillStyle = INK;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6 * S;
    ctx.beginPath();
    ctx.moveTo(-r * 0.75, -r * 0.08);
    ctx.lineTo(r * 0.1, -r * 0.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(r * 0.08, -r * 0.2, r * 1.0, r * 0.38, [r * 0.06, r * 0.06, r * 0.2, r * 0.2]);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 1.3 * S;
    ctx.beginPath();
    ctx.moveTo(r * 0.32, -r * 0.12);
    ctx.lineTo(r * 0.5, r * 0.06);
    ctx.stroke();

    ctx.restore();

    if (this.capOn) this.drawCap(pose.head, ang, f);
  }

  /** Cap drawn in head space: origin = head centre. */
  private drawCap(at: V, ang: number, f: number) {
    const { ctx, L, S } = this;
    const r = L.headR;
    ctx.save();
    ctx.translate(at.x, at.y);
    ctx.rotate(ang);
    ctx.scale(f, 1);
    if (this.lookStyle !== "detailed") {
      ctx.translate(-r * 0.1, -r * 0.42);
      ctx.scale(0.78, 0.78);
    }
    ctx.fillStyle = this.capFill;
    ctx.strokeStyle = this.ink;
    ctx.lineWidth = 2.4 * S;
    // brim
    ctx.beginPath();
    ctx.moveTo(r * 0.4, -r * 0.42);
    ctx.quadraticCurveTo(r * 1.4, -r * 0.62, r * 1.85, -r * 0.34);
    ctx.lineTo(r * 1.8, -r * 0.2);
    ctx.quadraticCurveTo(r * 1.2, -r * 0.34, r * 0.4, -r * 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // crown
    ctx.beginPath();
    ctx.moveTo(-r * 1.05, -r * 0.3);
    ctx.bezierCurveTo(-r * 1.1, -r * 1.45, r * 1.0, -r * 1.55, r * 1.05, -r * 0.36);
    ctx.quadraticCurveTo(0, -r * 0.5, -r * 1.05, -r * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (this.lookStyle !== "detailed") {
      ctx.restore();
      return;
    }
    // panel seam + rose button
    ctx.lineWidth = 1.2 * S;
    ctx.beginPath();
    ctx.moveTo(r * 0.05, -r * 1.22);
    ctx.quadraticCurveTo(r * 0.3, -r * 0.8, r * 0.25, -r * 0.42);
    ctx.stroke();
    ctx.fillStyle = ROSE;
    ctx.beginPath();
    ctx.arc(r * 0.02, -r * 1.24, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private star(x: number, y: number, s: number) {
    const ctx = this.ctx;
    ctx.fillStyle = this.accent;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const rr = i % 2 === 0 ? s : s * 0.4;
      if (i === 0) ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      else ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  }
}

