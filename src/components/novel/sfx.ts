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

/** Colour themes to try the site in. The swatch picker in the header sets one; it is remembered. */
export const THEMES = [
  { id: "ink", label: "Ink and red", swatch: "#161514" },
  { id: "orange", label: "Orange", swatch: "#e0642a" },
  { id: "red", label: "Web red", swatch: "#e4322b" },
  { id: "blue", label: "Electric blue", swatch: "#2f6bff" },
  { id: "violet", label: "Violet", swatch: "#7b4dff" },
  { id: "lime", label: "Lime", swatch: "#9bd400" },
  { id: "pink", label: "Pink", swatch: "#ff4f9a" }
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

export function savedTheme(): ThemeId {
  try {
    const t = localStorage.getItem("novel-theme");
    if (t && THEMES.some((x) => x.id === t)) return t as ThemeId;
  } catch {
    /* ignore */
  }
  return "ink";
}

export function applyTheme(id: ThemeId) {
  document.documentElement.dataset.novelTheme = id;
  try {
    localStorage.setItem("novel-theme", id);
  } catch {
    /* ignore */
  }
}

/** Headline fonts to try. */
export const FONTS = [
  { id: "sketch", label: "Sketch", css: "var(--font-sketch)" },
  { id: "marker", label: "Marker", css: "var(--font-marker)" },
  { id: "clean", label: "Clean", css: "var(--font-head)" }
] as const;
export type FontId = (typeof FONTS)[number]["id"];

export function savedFont(): FontId {
  try {
    const f = localStorage.getItem("novel-font");
    if (f && FONTS.some((x) => x.id === f)) return f as FontId;
  } catch {
    /* ignore */
  }
  return "sketch";
}

export function applyFont(id: FontId) {
  document.documentElement.dataset.novelFont = id;
  try {
    localStorage.setItem("novel-font", id);
  } catch {
    /* ignore */
  }
}

/** Whole-site styles: fonts, surfaces, widgets and art change together. */
export const STYLES = [
  { id: "ink", label: "Ink", hint: "sketchbook, one red pen", swatch: "#161514" },
  { id: "zine", label: "Zine", hint: "yellow grid paper, stickers", swatch: "#ffbe1f" },
  { id: "codex", label: "Codex", hint: "parchment, wax and ink", swatch: "#8a4b2a" },
  { id: "retro", label: "Retro", hint: "80s magazine, blue and red", swatch: "#1f2a6b" },
  { id: "journal", label: "Journal", hint: "amber gouache desk", swatch: "#e39b3a" }
] as const;
export type StyleId = (typeof STYLES)[number]["id"];

export function savedStyle(): StyleId {
  try {
    const s = localStorage.getItem("novel-style");
    if (s && STYLES.some((x) => x.id === s)) return s as StyleId;
  } catch {
    /* ignore */
  }
  return "ink";
}

let swapTimer: ReturnType<typeof setTimeout> | undefined;

export function applyStyle(id: StyleId) {
  const root = document.documentElement;
  if (root.dataset.novelStyle && root.dataset.novelStyle !== id) {
    /* a short page-swap blur, retriggered on every change */
    delete root.dataset.novelSwap;
    void root.offsetWidth;
    root.dataset.novelSwap = "1";
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => delete root.dataset.novelSwap, 600);
  }
  root.dataset.novelStyle = id;
  try {
    localStorage.setItem("novel-style", id);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("novel-style", { detail: id }));
}
