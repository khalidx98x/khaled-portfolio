"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { complete, doneQuests, XP_MAX, xpOf } from "@/components/novel/quests";
import { play } from "@/components/novel/sfx";
import { novel, type QuestId } from "@/data/novel-site";
import { room } from "@/data/room-site";
import styles from "./room.module.css";

/** The star: a ring that fills with XP, and the list of side quests behind it. */
function QuestRing() {
  const [done, setDone] = useState<QuestId[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{ label: string; xp: number } | null>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDone(doneQuests()));
    let t = 0;
    const on = (e: Event) => {
      setDone(doneQuests());
      setToast((e as CustomEvent<{ label: string; xp: number }>).detail);
      window.clearTimeout(t);
      t = window.setTimeout(() => setToast(null), 2600);
    };
    const bonk = () => complete("bonk");
    const carry = () => complete("carry");
    window.addEventListener("novel-quest", on);
    window.addEventListener("comic-bonk", bonk);
    window.addEventListener("comic-carry", carry);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(t);
      window.removeEventListener("novel-quest", on);
      window.removeEventListener("comic-bonk", bonk);
      window.removeEventListener("comic-carry", carry);
    };
  }, []);
  const xp = xpOf(done);
  return (
    <div className={styles.questWrap} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <button
        aria-expanded={open}
        aria-label={`Side quests: ${done.length} of ${novel.quests.length} done, ${xp} XP`}
        className={styles.ring}
        onClick={() => { setOpen((o) => !o); play("click"); }}
        style={{ "--xp": xp / XP_MAX } as CSSProperties}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 44 44">
          <circle cx="22" cy="22" pathLength="1" r="19" />
          <circle cx="22" cy="22" data-fill="true" pathLength="1" r="19" />
          <path d="M22 12.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5-4.8-4.6 6.6-.9z" />
        </svg>
      </button>
      {open ? (
        <ul className={styles.questList}>
          <li><b>Side quests</b><b>{xp} XP</b></li>
          {novel.quests.map((q) => (
            <li data-done={done.includes(q.id)} key={q.id}>
              <span>{done.includes(q.id) ? "✔ " : ""}{q.label}</span>
              <span>+{q.xp}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <p aria-live="polite" className={styles.toast} data-on={toast !== null}>
        {toast ? <><b>Quest complete.</b> {toast.label} <span>+{toast.xp} XP</span></> : null}
      </p>
    </div>
  );
}

/**
 * The floating bar. Icons swell toward the pointer, the current section gets
 * one sliding highlight, and the line under the bar shows how far down you are.
 */
type NavItem = { id: string; label: string; img?: string };

export function Dock({ nav = room.nav, top = false }: { nav?: NavItem[]; top?: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const [active, setActive] = useState("top");

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // the last section whose top has passed the middle of the screen
      const mid = window.innerHeight / 2;
      setActive(nav.findLast((n) => (document.getElementById(n.id)?.getBoundingClientRect().top ?? Infinity) <= mid)?.id ?? "top");
      bar.current?.style.setProperty("--read", (max > 0 ? window.scrollY / max : 0).toFixed(4));
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [nav]);

  // slide the highlight under the current item; above the first section there is none
  useEffect(() => {
    const el = bar.current;
    const move = () => {
      if (!el) return;
      const a = el.querySelector<HTMLElement>('[aria-current="true"]');
      el.style.setProperty("--hx", `${a?.offsetLeft ?? 0}px`);
      el.style.setProperty("--hw", `${a?.offsetWidth ?? 0}px`);
    };
    move();
    void document.fonts.ready.then(move);
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  const swell = (x: number | null) => {
    bar.current?.querySelectorAll<HTMLElement>("a:not([aria-label])").forEach((a) => {
      const b = a.getBoundingClientRect();
      const d = x === null ? 1 : Math.min(1, Math.abs(x - (b.left + b.width / 2)) / 120);
      a.style.setProperty("--s", (1 + (1 - d) * (1 - d) * 0.5).toFixed(3));
    });
  };

  return (
    <nav
      aria-label="Quick navigation"
      className={styles.dock}
      onPointerLeave={() => swell(null)}
      onPointerMove={(e) => { if (e.pointerType === "mouse") swell(e.clientX); }}
      ref={bar}
    >
      <QuestRing />
      <span aria-hidden="true" className={styles.dockMark} />
      {nav.map((n) => (
        <a aria-current={active === n.id ? "true" : undefined} href={`#${n.id}`} key={n.id} onClick={() => play("tick")}>
          <img alt="" height="32" src={n.img} width="32" />
          <span>{n.label}</span>
        </a>
      ))}
      {top ? (
        <a aria-label="Back to top" className={styles.dockTop} href="#top" onClick={() => play("tick")}>
          <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M12 19V5m-7 7 7-7 7 7" />
          </svg>
        </a>
      ) : null}
      <span aria-hidden="true" className={styles.dockRead} />
    </nav>
  );
}
