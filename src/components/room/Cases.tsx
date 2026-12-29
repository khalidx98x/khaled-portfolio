"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { complete } from "@/components/novel/quests";
import { play } from "@/components/novel/sfx";
import { novel } from "@/data/novel-site";
import { room } from "@/data/room-site";
import { Dust } from "./Dust";
import { usePointerLight } from "./hooks";
import { usePick } from "./Options";
import styles from "./room.module.css";

const items = novel.cases.items;
type Case = (typeof items)[number];
const fullOf = (c: Case) => ("full" in c && c.full ? c.full : null);
const wrap = (i: number) => (i + items.length) % items.length;

/** The file itself: a paper folder that opens to the short version of a case. */
function CaseFile({ i, open, onToggle, titleId }: { i: number; open: boolean; onToggle?: () => void; titleId?: string }) {
  const c = items[i];
  const full = fullOf(c);
  return (
    <div className={styles.file} data-open={open}>
      <div className={styles.fileInside} inert={!open}>
        <figure className={styles.filePhoto}>
          <img alt={`${c.title}: screens from the project`} src={c.thumb} />
          <span aria-hidden="true" className={styles.paperclip} />
        </figure>
        <div className={styles.fileText}>
          <p className={styles.typed}>Case file no. {c.n} · {c.client}</p>
          <h3 id={titleId}>{c.title}</h3>
          <p className={styles.fileQ}>{c.q}</p>
          <dl>
            <div><dt>The mess</dt><dd>{c.mess}</dd></div>
            <div><dt>My move</dt><dd>{c.move}</dd></div>
            <div><dt>The end</dt><dd>{c.end}</dd></div>
          </dl>
          {full ? (
            <a className={styles.btnInk} href={full} onClick={() => play("whoosh")}>{room.cases.full}</a>
          ) : (
            <p className={styles.soon}>{room.cases.soon}</p>
          )}
        </div>
      </div>
      {onToggle ? (
        <button aria-expanded={open} className={styles.cover} onClick={onToggle} type="button">
          <span className={styles.coverFace}>
            <span className={styles.typed}>Case file no. {c.n}</span>
            <span className={styles.coverTitle}>{c.title}</span>
            <span className={styles.typed}>Client: {c.client}</span>
            <span className={styles.coverEnd}>{c.end}</span>
            <span aria-hidden="true" className={styles.stamp}>{c.open ? "still open" : "case closed"}</span>
            <span aria-hidden="true" className={styles.coverPhoto}><img alt="" src={c.thumb} /></span>
            <span className={styles.coverGo}>{open ? room.cases.close : room.cases.open}</span>
          </span>
        </button>
      ) : null}
    </div>
  );
}

/** Tap a print anywhere: its file lands on the table before the full case. */
function useFilePreview() {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  const show = (n: number) => {
    setI(n);
    setOn(true);
    ref.current?.showModal();
    play("flip");
    complete("case");
  };
  const step = (d: number) => { setI((v) => wrap(v + d)); play("flip"); };
  const close = () => ref.current?.close();
  const preview = (
    <dialog
      aria-labelledby="room-case"
      className={styles.preview}
      onClick={(e) => { if (e.target === ref.current) close(); }}
      onClose={() => { setOn(false); play("click"); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      ref={ref}
    >
      {on ? (
        <div className={styles.previewTable} key={i} style={{ backgroundImage: `url(${room.art.table})` }}>
          <CaseFile i={i} open titleId="room-case" />
        </div>
      ) : null}
      <div className={styles.previewBar}>
        <button onClick={() => step(-1)} type="button">{room.cases.prev}</button>
        <button onClick={() => step(1)} type="button">{room.cases.next}</button>
        <button className={styles.previewClose} onClick={close} type="button">{room.cases.close}</button>
      </div>
    </dialog>
  );
  return { show, preview };
}

/* ---------- option 1: the wall ---------- */

/** Where each print hangs, in % of the wall, and how crooked it is. The middle stays free for him. */
const PINS = [
  { x: 13, y: 21, t: -3 }, { x: 31.5, y: 27, t: 2 }, { x: 50, y: 24, t: -1.5 }, { x: 68.5, y: 27, t: 2.5 }, { x: 87, y: 21, t: -2 },
  { x: 11.5, y: 61, t: 2.5 }, { x: 30, y: 66, t: -2.5 }, { x: 70, y: 66, t: 2 }, { x: 88.5, y: 61, t: -3 }
];
const STRINGS = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [5, 6], [3, 7], [7, 8], [4, 8], [1, 5], [3, 8]];

function Wall() {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState<number | null>(null);
  const { show, preview } = useFilePreview();
  usePointerLight(stage);
  return (
    <>
      <div className={styles.wallStage} ref={stage} style={{ backgroundImage: `url(${room.art.wall})` }}>
        <svg aria-hidden="true" className={styles.strings} preserveAspectRatio="none" viewBox="0 0 100 100">
          {STRINGS.map(([a, b]) => (
            <line data-on={near === a || near === b} key={`${a}-${b}`} vectorEffect="non-scaling-stroke" x1={PINS[a].x} x2={PINS[b].x} y1={PINS[a].y - 12} y2={PINS[b].y - 12} />
          ))}
        </svg>
        <ol className={styles.prints}>
          {items.map((c, i) => (
            <li key={c.id} style={{ "--x": `${PINS[i].x}%`, "--y": `${PINS[i].y}%`, "--t": `${PINS[i].t}deg` } as CSSProperties}>
              <button
                aria-label={`${c.title}, ${c.client}. Open the case file`}
                onBlur={() => setNear(null)}
                onClick={() => show(i)}
                onFocus={() => setNear(i)}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { setNear(i); play("tick"); } }}
                onPointerLeave={() => setNear(null)}
                type="button"
              >
                <img alt="" loading="lazy" src={c.thumb} />
                <b>{c.title}</b>
                <span>{c.end}</span>
              </button>
            </li>
          ))}
        </ol>
        <img alt="Khaled's character seen from behind, looking at the wall" className={styles.manBack} loading="lazy" src={room.art.back} />
        <span aria-hidden="true" className={styles.torch} />
        <Dust />
      </div>
      <p className={styles.stageHint}>{room.cases.hint}</p>
      {preview}
    </>
  );
}

/* ---------- option 2: the gallery ---------- */

const COVERS = ["tix", "ds", "merge", "oha", "ops", "solar"].map((c) => `/media/novel/covers/${c}.webp`);
/** 15 frames in five columns: a number is a case, a string is a painting. The middle column stands behind him. */
const FRAMES: (number | string)[] = [
  0, COVERS[3], 1, COVERS[2], 2,
  3, 4, COVERS[0], 5, COVERS[1],
  COVERS[4], 6, COVERS[5], 7, 8
];

function Gallery() {
  const stage = useRef<HTMLDivElement>(null);
  const { show, preview } = useFilePreview();
  usePointerLight(stage);
  return (
    <>
      <div className={styles.galleryStage} ref={stage}>
        <ul className={styles.frames}>
          {FRAMES.map((f) =>
            typeof f === "number" ? (
              <li key={f}>
                <button aria-label={`${items[f].title}, ${items[f].client}. Open the case file`} onClick={() => show(f)} onPointerEnter={(e) => { if (e.pointerType === "mouse") play("tick"); }} type="button">
                  <img alt="" loading="lazy" src={items[f].thumb} />
                  <span><b>{items[f].title}</b>{items[f].client}</span>
                </button>
              </li>
            ) : (
              <li aria-hidden="true" data-art="true" key={f}><img alt="" loading="lazy" src={f} /></li>
            )
          )}
        </ul>
        <span aria-hidden="true" className={styles.backlight} />
        <img alt="Khaled's character seen from behind, in front of a wall of framed work" className={styles.manShadow} loading="lazy" src={room.art.back} />
        <Dust color="255 170 110" />
      </div>
      <p className={styles.stageHint}>{room.cases.galleryHint}</p>
      {preview}
    </>
  );
}

/* ---------- option 3: the file ---------- */

function FileOnTable() {
  const stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  usePointerLight(stage);
  const go = (n: number) => { setOpen(false); setI(wrap(n)); play("flip"); };
  return (
    <>
      <div className={styles.tableStage} data-open={open} ref={stage} style={{ backgroundImage: `url(${room.art.table})` }}>
        <div className={styles.fileDrop} key={i}>
          <CaseFile
            i={i}
            onToggle={() => { setOpen((o) => !o); play(open ? "click" : "flip"); if (!open) complete("case"); }}
            open={open}
          />
        </div>
        <span aria-hidden="true" className={styles.beam} />
        <Dust count={70} />
      </div>
      <div aria-label="Case files" className={styles.tabs} role="group">
        {items.map((c, n) => (
          <button aria-label={`${c.title}, ${c.client}`} aria-pressed={n === i} key={c.id} onClick={() => go(n)} type="button">
            <b>{c.n}</b>
            <span>{c.title}</span>
          </button>
        ))}
      </div>
      <p className={styles.stageHint}>{room.cases.fileHint}</p>
    </>
  );
}

/* ---------- option 4: the screening ---------- */

function Screening() {
  const stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const { show, preview } = useFilePreview();
  usePointerLight(stage);
  const c = items[i];
  const go = (d: number) => { setI(wrap(i + d)); play("whoosh"); };
  return (
    <>
      <div className={styles.cinema} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }} ref={stage}>
        <button aria-label={`${c.title}. Open the case file`} className={styles.projection} onClick={() => show(i)} type="button">
          <img alt="" key={c.id} src={c.thumb} />
          <span aria-hidden="true" className={styles.flicker} />
        </button>
        <div aria-live="polite" className={styles.subtitle} key={`s${c.id}`}>
          <p>{c.q}</p>
          <p><b>{c.title}.</b> {c.end}</p>
        </div>
        <span aria-hidden="true" className={styles.beamUp} />
        <img alt="Khaled's character on a chair, watching the screen" className={styles.manSit} loading="lazy" src={room.art.sit} />
        <div className={styles.reelNav}>
          <button onClick={() => go(-1)} type="button">{room.cases.prev}</button>
          <span>{i + 1} / {items.length}</span>
          <button onClick={() => go(1)} type="button">{room.cases.next}</button>
        </div>
        <Dust color="255 240 220" />
      </div>
      {preview}
    </>
  );
}

export function Cases() {
  const pick = usePick("cases");
  // the dialog and the lamp position belong to one option, so each one mounts fresh
  useEffect(() => { document.querySelector<HTMLDialogElement>("dialog[open]")?.close(); }, [pick]);
  return [<Wall key="a" />, <Gallery key="b" />, <FileOnTable key="c" />, <Screening key="d" />][pick];
}
