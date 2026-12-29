"use client";

/**
 * Tiny synthesized sound effects (Web Audio, no files).
 * They only play after a user gesture, stay quiet, and respect the mute toggle.
 */

export type Sfx = "click" | "pop" | "bonk" | "ding" | "cord" | "whoosh" | "flip" | "right" | "wrong" | "tick";

const KEY = "novel-sound";
let ctx: AudioContext | null = null;

export function soundOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSound(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    /* private mode: fine, it just won't persist */
  }
  window.dispatchEvent(new CustomEvent("novel-sound", { detail: on }));
}

function tone(c: AudioContext, type: OscillatorType, from: number, to: number, dur: number, vol = 0.08, delay = 0) {
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(c: AudioContext, dur: number, freq: number, vol = 0.06) {
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.setValueAtTime(freq, c.currentTime);
  f.frequency.exponentialRampToValueAtTime(freq * 3, c.currentTime + dur);
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(c.destination);
  src.start();
}

export function play(name: Sfx) {
  if (typeof window === "undefined" || !soundOn()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const c = ctx;
    switch (name) {
      case "click": tone(c, "square", 900, 600, 0.05, 0.03); break;
      case "tick": tone(c, "triangle", 1400, 1200, 0.04, 0.04); break;
      case "pop": tone(c, "sine", 300, 900, 0.12, 0.08); break;
      case "flip": noise(c, 0.12, 1800, 0.05); break;
      case "whoosh": noise(c, 0.35, 400, 0.05); break;
      case "cord": tone(c, "triangle", 220, 180, 0.25, 0.09); tone(c, "sine", 660, 640, 0.15, 0.04, 0.02); break;
      case "bonk": tone(c, "sine", 420, 70, 0.28, 0.16); noise(c, 0.08, 900, 0.06); break;
      case "ding": tone(c, "sine", 880, 880, 0.5, 0.07); tone(c, "sine", 1320, 1320, 0.6, 0.05, 0.12); break;
      case "right": tone(c, "triangle", 520, 520, 0.12, 0.07); tone(c, "triangle", 780, 780, 0.2, 0.07, 0.1); break;
      case "wrong": tone(c, "sawtooth", 220, 140, 0.3, 0.05); break;
    }
  } catch {
    /* audio blocked or unsupported: stay silent */
  }
}

/** Flip day/night for the whole page; the header cord listens and stays in sync. */
export function toggleMode(): "dark" | "light" {
  const root = document.documentElement;
  const next = root.dataset.novelMode === "dark" ? "light" : "dark";
  applyMode(next);
  return next;
}

export function applyMode(mode: "dark" | "light") {
  document.documentElement.dataset.novelMode = mode;
  try {
    localStorage.setItem("novel-mode", mode);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("novel-mode", { detail: mode }));
}

