"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { play } from "@/components/novel/sfx";
import { options, room, type SectionKey } from "@/data/room-site";
import styles from "./room.module.css";

/**
 * Which option each section shows. Remembered between visits.
 * A link can set them too: /preview/room?hero=2&cases=3
 */
type Picks = Record<SectionKey, number>;
const KEYS = Object.keys(options) as SectionKey[];
const START = Object.fromEntries(KEYS.map((k) => [k, 0])) as Picks;
const STORE = "room-picks";

const Ctx = createContext<{ picks: Picks; set: (k: SectionKey, i: number) => void }>({ picks: START, set: () => {} });

function load(): Picks {
  const p = { ...START };
  let saved: Partial<Picks> = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORE) ?? "{}");
  } catch {
    /* start from the first options */
  }
  const url = new URLSearchParams(window.location.search);
  for (const k of KEYS) {
    const fromUrl = url.has(k) ? Number(url.get(k)) - 1 : saved[k];
    if (typeof fromUrl === "number" && options[k].items[fromUrl]) p[k] = fromUrl;
  }
  return p;
}

export function PicksProvider({ children }: { children: ReactNode }) {
  const [picks, setPicks] = useState(START);
  useEffect(() => {
    const id = requestAnimationFrame(() => setPicks(load()));
    return () => cancelAnimationFrame(id);
  }, []);
  const set = useCallback((k: SectionKey, i: number) => {
    setPicks((p) => {
      const next = { ...p, [k]: i };
      try {
        localStorage.setItem(STORE, JSON.stringify(next));
      } catch {
        /* private mode: the choice lasts for this visit */
      }
      return next;
    });
    play("flip");
  }, []);
  return <Ctx.Provider value={{ picks, set }}>{children}</Ctx.Provider>;
}

export const usePick = (k: SectionKey) => useContext(Ctx).picks[k];

/** The row of choices above a section. Only for picking a direction; it goes away once Khaled decides. */
export function OptionBar({ section }: { section: SectionKey }) {
  const { picks, set } = useContext(Ctx);
  const o = options[section];
  return (
    <div aria-label={`${o.label}: pick an option`} className={styles.options} role="group">
      <span className={styles.optionsLabel}>{o.label}</span>
      {o.items.map((name, i) => (
        <button aria-pressed={picks[section] === i} key={name} onClick={() => set(section, i)} type="button">
          <b>{i + 1}</b>
          {name}
        </button>
      ))}
    </div>
  );
}

/** Everything picked so far, ready to copy. */
export function MyPicks() {
  const { picks } = useContext(Ctx);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const text = KEYS.map((k) => `${options[k].label}: ${picks[k] + 1}, ${options[k].items[picks[k]]}`).join("\n");
  return (
    <div className={styles.picks} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <button aria-expanded={open} className={styles.headBtn} onClick={() => { setOpen((v) => !v); setCopied(false); play("click"); }} type="button">
        {room.picks.title}
      </button>
      {open ? (
        <div className={styles.picksCard}>
          <ul>
            {KEYS.map((k) => (
              <li key={k}>
                <span>{options[k].label}</span>
                <b>{picks[k] + 1}. {options[k].items[picks[k]]}</b>
              </li>
            ))}
          </ul>
          <button
            onClick={() => navigator.clipboard.writeText(text).then(() => { setCopied(true); play("ding"); }, () => setCopied(false))}
            type="button"
          >
            {copied ? room.picks.copied : room.picks.copy}
          </button>
        </div>
      ) : null}
    </div>
  );
}
