/**
 * Tiny synthesized UI sounds (Web Audio API). No audio files, no licensing,
 * nothing downloaded until a sound actually plays. Browsers only allow audio
 * after a user gesture, so the first sound comes after the visitor's first click or key.
 */

type SoundName = "blip" | "pop" | "select" | "poke";

const STORAGE_KEY = "ka-sound";
const listeners = new Set<() => void>();
let enabled = true;
let loaded = false;
let context: AudioContext | null = null;

function readStored() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    enabled = window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    enabled = true;
  }
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSoundEnabled() {
  readStored();
  return enabled;
}

export function getServerSoundEnabled() {
  return true;
}

export function setSoundEnabled(next: boolean) {
  enabled = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Storage blocked: the setting just won't persist.
  }
  listeners.forEach((listener) => listener());
}

function getContext() {
  if (typeof window === "undefined") return null;
  if (!context) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

function tone(
  ctx: AudioContext,
  { type, from, to, duration, volume, delay = 0 }: {
    type: OscillatorType;
    from: number;
    to: number;
    duration: number;
    volume: number;
    delay?: number;
  }
) {
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSound(name: SoundName) {
  readStored();
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== "running") return;

  switch (name) {
    case "blip": {
      // Dialogue voice: short square blips with slight pitch wobble.
      const base = 300 + Math.random() * 90;
      tone(ctx, { type: "square", from: base, to: base * 0.92, duration: 0.045, volume: 0.025 });
      break;
    }
    case "pop":
      tone(ctx, { type: "sine", from: 520, to: 980, duration: 0.09, volume: 0.08 });
      break;
    case "select":
      tone(ctx, { type: "triangle", from: 660, to: 660, duration: 0.06, volume: 0.06 });
      tone(ctx, { type: "triangle", from: 990, to: 990, duration: 0.08, volume: 0.05, delay: 0.06 });
      break;
    case "poke":
      tone(ctx, { type: "sine", from: 420, to: 180, duration: 0.16, volume: 0.09 });
      break;
  }
}

/** Call from a user gesture so later sounds are allowed to play. */
export function unlockSound() {
  getContext();
}
