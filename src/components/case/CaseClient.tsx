"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { Img } from "@/data/case-types";
import { play } from "@/components/novel/sfx";
import styles from "./case.module.css";

/**
 * Chapter rail: where am I, jump anywhere.
 * Desktop: a quiet list beside the text. Phone: a sticky "Chapters" menu.
 */
export function ChapterNav({ backHref, chapters }: { backHref: string; chapters: { id: string; label: string }[] }) {
  const [active, setActive] = useState(chapters[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const [reading, setReading] = useState(false);
  const ids = chapters.map((c) => c.id).join(",");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    for (const id of ids.split(",")) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);

  // Past the first screen: on phones the hanging lamp hides so it doesn't cover the text.
  useEffect(() => {
    const onScroll = () => setReading(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const idx = Math.max(0, chapters.findIndex((c) => c.id === active));

  return (
    <nav aria-label="Chapters" className={styles.rail} data-reading={reading}>
      <Link className={styles.back} href={backHref}>
        ← All cases
      </Link>
      <button aria-controls="chapter-list" aria-expanded={open} className={styles.railToggle} onClick={() => setOpen((o) => !o)} type="button">
        {chapters[idx]?.label}
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      <ol className={styles.railList} data-open={open} id="chapter-list">
        {chapters.map((c) => (
          <li key={c.id}>
            <a
              aria-current={active === c.id ? "true" : undefined}
              href={`#${c.id}`}
              onClick={() => {
                setOpen(false);
                play("tick");
              }}
            >
              {c.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Drag (or use arrow keys) to compare a before and after screen. */
export function Compare({ before, after, caption }: { before: Img; after: Img; caption: string }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);

  const fromEvent = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <figure className={styles.compare}>
      <div
        aria-label="Before and after. Use the left and right arrow keys to compare."
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={Math.round(pos)}
        className={styles.compareBox}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          drag.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromEvent(e.clientX);
        }}
        onPointerMove={(e) => drag.current && fromEvent(e.clientX)}
        onPointerUp={() => (drag.current = false)}
        ref={box}
        role="slider"
        tabIndex={0}
      >
        <img alt={after.alt} className={styles.compareImg} draggable={false} height={after.h} loading="lazy" src={after.src} width={after.w} />
        <div className={styles.compareBefore} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img alt={before.alt} className={styles.compareImg} draggable={false} height={before.h} loading="lazy" src={before.src} width={before.w} />
        </div>
        <span className={styles.compareTag} data-side="before">
          Before
        </span>
        <span className={styles.compareTag} data-side="after">
          After
        </span>
        <span aria-hidden="true" className={styles.compareHandle} style={{ left: `${pos}%` }}>
          <span>◀ ▶</span>
        </span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** An image you can open full size, because screens are worth inspecting. */
export function ZoomImage({ img, eager = false }: { img: Img; eager?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        aria-label={`Open full size: ${img.alt}`}
        className={styles.zoomBtn}
        onClick={() => {
          dialog.current?.showModal();
          play("pop");
        }}
        type="button"
      >
        <img alt={img.alt} height={img.h} loading={eager ? "eager" : "lazy"} src={img.src} width={img.w} />
        <span aria-hidden="true" className={styles.zoomHint}>
          open full size
        </span>
      </button>
      <dialog
        aria-label={img.alt}
        className={styles.zoomDialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        ref={dialog}
      >
        <img alt={img.alt} height={img.h} loading="lazy" src={img.src} width={img.w} />
        <button aria-label="Close" className={styles.zoomClose} onClick={() => dialog.current?.close()} type="button">
          ×
        </button>
      </dialog>
    </>
  );
}
