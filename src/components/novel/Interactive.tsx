"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { novel } from "@/data/novel-site";
import { complete } from "./quests";
import { play, toggleMode } from "./sfx";
import styles from "./novel.module.css";

const tilt = (deg: number) => ({ "--t": `${deg}deg` }) as CSSProperties;

/* ------------------------------------------------------------------ */
/* Achievement badges: icon, number that counts up, a short label.     */
/* ------------------------------------------------------------------ */

function BadgeIcon({ name }: { name: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      {name === "cup" && <path {...p} d="M10 6h12v6a6 6 0 0 1-12 0z M10 8H6c0 4 2 6 4 6 M22 8h4c0 4-2 6-4 6 M16 18v5 M11 26h10" />}
      {name === "team" && <path {...p} d="M11 13a4 4 0 1 0 0-.1z M22 12a3 3 0 1 0 0-.1z M4 26c1-5 4-7 7-7s6 2 7 7 M18 21c1-2 3-3 4-3 3 0 5 2 6 6" />}
      {name === "coin" && <path {...p} d="M16 5a11 11 0 1 0 .1 0z M20 11c-1-1-6-2-6 1s6 2 6 5-5 3-7 1 M16 9v14" />}
      {name === "badge" && <path {...p} d="M9 5h14v22H9z M13 5v4h6V5 M16 14a3 3 0 1 0 .1 0z M12 23c1-3 7-3 8 0" />}
      {name === "globe" && <path {...p} d="M16 5a11 11 0 1 0 .1 0z M5 16h22 M16 5c-4 4-4 18 0 22 M16 5c4 4 4 18 0 22" />}
    </svg>
  );
}

export function Stats() {
  const ref = useRef<HTMLUListElement>(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) { setT(1); return; }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1100);
        setT(1 - Math.pow(1 - p, 3));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <ul className={styles.stats} ref={ref}>
      {novel.stats.items.map((s, i) => (
        <li key={s.title} onMouseEnter={() => play("tick")} style={tilt([-2, 1.5, -1, 2, -1.5][i])}>
          <span className={styles.statIcon}>
            <BadgeIcon name={s.icon} />
          </span>
          <span className={styles.statBig}>{s.value ? `${s.prefix ?? ""}${Math.round(s.value * t)}${s.suffix ?? ""}` : s.big}</span>
          <span className={styles.statTitle}>{s.title}</span>
          <span className={styles.statText}>{s.text}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Case files as a comic page: big and small panels; a panel opens a   */
/* case file with the mess, the move and the end.                      */
/* ------------------------------------------------------------------ */

type Case = (typeof novel.cases.items)[number];

export function CaseStrip({ covers }: { covers: Record<string, string> }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = novel.cases.items;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const show = (i: number) => { setOpen(i); play("flip"); complete("case"); };
  const cur: Case | null = open === null ? null : items[open];

  return (
    <>
      <ol className={styles.folders}>
        {items.map((c, i) => {
          const full = "full" in c && c.full;
          return (
            <li className={styles.folder} key={c.id} style={tilt([-1.5, 1, -0.5, 1.5, -1, 0.5, -1.5, 1, -0.5][i % 9])}>
              <button aria-label={`${c.title}, ${c.client}. Open the case file`} className={styles.folderBtn} onClick={() => show(i)} onMouseEnter={() => play("tick")} type="button">
                <span aria-hidden="true" className={styles.folderTab}>
                  case {c.n}
                </span>
                {/* the real screens in front, the illustration peeking out behind */}
                <span className={styles.folderPrints} data-pair={covers[c.cover] ? "true" : "false"}>
                  {covers[c.cover] ? (
                    <span className={styles.folderBack}>
                      <img alt="" loading="lazy" src={covers[c.cover]} />
                    </span>
                  ) : null}
                  <span className={styles.folderPhoto}>
                    <img alt="" loading="lazy" src={c.thumb} />
                  </span>
                </span>
                <span aria-hidden="true" className={styles.clip} />
                <span className={styles.folderTitle}>{c.title}</span>
                <span className={styles.folderClient}>{c.client}</span>
                <span className={styles.folderEnd}>{c.end}</span>
                <span className={styles.folderStamp} data-tone={full ? "full" : c.open ? "open" : "closed"}>
                  {full ? "full case" : c.open ? "open" : "closed"}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <dialog aria-labelledby="case-title" className={styles.dossier} onClose={() => setOpen(null)} ref={dialog}>
        {cur ? (
          <div className={styles.dossierInner}>
            <span className={styles.stamp}>{cur.open ? "still open" : "case closed"}</span>
            <p className={styles.kicker}>
              case #{cur.n} · {cur.client}
            </p>
            <h3 className={styles.h3} id="case-title">
              {cur.title}
            </h3>
            <p className={styles.dossierQ}>{cur.q}</p>
            <figure className={styles.dossierShot}>
              <img alt={`${cur.title}: screens from the project`} src={cur.thumb} />
            </figure>
            <ol className={styles.dossierBeats}>
              <li>
                <b>The mess</b>
                {cur.mess}
              </li>
              <li>
                <b>My move</b>
                {cur.move}
              </li>
              <li>
                <b>The end</b>
                {cur.end}
              </li>
            </ol>
            <footer className={styles.dossierFoot}>
              {"full" in cur && cur.full ? (
                <a className={`${styles.cbtn} ${styles.cbtnBig}`} data-sfx="READ!" href={cur.full} onClick={() => play("whoosh")}>
                  Read the full case
                </a>
              ) : (
                <span className={styles.doodleNote}>full case study coming soon</span>
              )}
              <button className={`${styles.cbtn} ${styles.cbtnGhost}`} data-sfx="BACK" onClick={() => show(((open ?? 0) - 1 + items.length) % items.length)} type="button">
                Previous
              </button>
              <button className={styles.cbtn} data-sfx="NEXT!" onClick={() => show(((open ?? 0) + 1) % items.length)} type="button">
                Next case
              </button>
            </footer>
            <button aria-label="Close the case file" className={styles.close} onClick={() => { setOpen(null); play("click"); }} type="button">
              ×
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Platforms: two rows of big die-cut logo stickers drifting opposite. */
/* ------------------------------------------------------------------ */

export function Platforms() {
  const { logos, clients, clientsTitle } = novel.platforms;
  return (
    <div className={styles.passBoard}>
      <ul className={styles.passes}>
        {logos.map((logo, i) => (
          <li className={styles.pass} key={logo.name} onMouseEnter={() => play("tick")} style={tilt([-3, 2, -1.5, 3, -2][i % 5])}>
            <span aria-hidden="true" className={styles.passHole} />
            <span className={styles.passLogo}>{logo.assetPath ? <img alt={logo.name} loading="lazy" src={logo.assetPath} /> : logo.display}</span>
            <span className={styles.passName}>{logo.name}</span>
            <span aria-hidden="true" className={styles.passBar} />
          </li>
        ))}
      </ul>
      <div className={styles.clientNote} style={tilt(1.5)}>
        <p className={styles.clientTitle}>{clientsTitle}</p>
        <ul>
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Award: big trophy with doodles, confetti on tap, badges that talk.  */
/* ------------------------------------------------------------------ */

const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
  x: ((i * 47) % 100) - 50,
  y: -40 - ((i * 31) % 60),
  r: (i * 67) % 360,
  c: ["#d9692f", "#f0b24a", "#4f7a78", "#9c3b22", "#faf5ea"][i % 5],
  d: (i % 6) * 0.03
}));

export function Award({ art }: { art: string }) {
  const [burst, setBurst] = useState(0);
  const [badge, setBadge] = useState<number | null>(null);
  const badges = novel.award.badges;
  return (
    <div className={styles.awardStage}>
      <button
        aria-label="Celebrate the award"
        className={styles.trophyBtn}
        onClick={() => { setBurst((b) => b + 1); play("ding"); complete("award"); }}
        type="button"
      >
        <img alt="A trophy surrounded by hand-drawn doodles" className={styles.trophyArt} src={art} />
        <span aria-hidden="true" className={styles.confetti} key={burst}>
          {burst > 0
            ? CONFETTI.map((p, i) => (
                <i key={i} style={{ "--x": `${p.x * 4}px`, "--y": `${p.y * 3}px`, "--r": `${p.r}deg`, "--d": `${p.d}s`, background: p.c } as CSSProperties} />
              ))
            : null}
        </span>
        <span className={styles.trophyHint}>{burst > 0 ? "again!" : novel.award.hint}</span>
      </button>
      <ul className={styles.badges}>
        {badges.map((b, i) => (
          <li key={b.src}>
            <button
              aria-describedby={badge === i ? `badge-${i}` : undefined}
              onBlur={() => setBadge(null)}
              onFocus={() => setBadge(i)}
              onMouseEnter={() => { setBadge(i); play("pop"); }}
              onMouseLeave={() => setBadge(null)}
              style={tilt([-8, 5, -4, 9][i % 4])}
              type="button"
            >
              <img alt={b.name} loading="lazy" src={b.src} />
            </button>
            {badge === i ? (
              <span className={styles.bubble} id={`badge-${i}`} role="tooltip">
                <b>{b.name}</b>
                <span>{b.note}</span>
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About: the real photo, a few facts, and the tools in the bag.       */
/* ------------------------------------------------------------------ */

export function About() {
  const a = novel.about;
  return (
    <div className={styles.about}>
      <div className={styles.aboutCollage}>
        <figure className={styles.portrait}>
          <img alt={a.photoAlt} loading="lazy" src={a.photo} />
          <figcaption>{a.photoCap}</figcaption>
          <span aria-hidden="true" className={styles.tape} />
        </figure>
      </div>
      <div className={styles.aboutCopy}>
        <p className={styles.tag}>{a.kicker}</p>
        <h2 className={styles.h2}>{a.title}</h2>
        <p className={styles.lede}>{a.body}</p>
        <ol className={styles.path}>
          {a.path.map((p, i) => (
            <li data-now={i === a.path.length - 1} key={p.t}>
              <b>{p.t}</b>
              <span>{p.d}</span>
            </li>
          ))}
        </ol>
        <p className={styles.yearsNote}>{a.years}</p>
        <ul className={styles.notes}>
          {a.facts.map((f, i) => (
            <li key={f.k} style={tilt([-1.5, 1, -1, 1.5][i % 4])}>
              <b>{f.k}</b>
              {f.v}
            </li>
          ))}
        </ul>
        <nav aria-label={a.findMe} className={styles.findMe}>
          <span>{a.findMe}</span>
          {a.links.map((l) => {
            const away = l.href.startsWith("http") || l.href.endsWith(".pdf");
            return (
              <a href={l.href} key={l.k} onClick={() => play("tick")} rel={away ? "noreferrer" : undefined} target={away ? "_blank" : undefined}>
                {l.k}
                {l.k === "Email" || l.k === "Phone" ? <small>{l.v}</small> : null}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* In the bag: a flat lay of gear and software. The phone rings and    */
/* opens the brief.                                                    */
/* ------------------------------------------------------------------ */

/** The designer ID badge, with its lanyard. Lives in the bag. */
function IdCard() {
  const a = novel.about;
  return (
    <span className={styles.idCard}>
      <span aria-hidden="true" className={styles.idLanyard} />
      <span aria-hidden="true" className={styles.idClip} />
      <span className={styles.idHead}>
        <span>Designer ID</span>
        <b>KA-01</b>
      </span>
      <span className={styles.idBody}>
        <img alt="" className={styles.idPhoto} loading="lazy" src={a.photo} />
        <span className={styles.idRows}>
          <span><small>Name</small>{a.id.name}</span>
          <span><small>Role</small>{a.id.role}</span>
          <span><small>Org</small>{a.id.org}</span>
          <span><small>Based</small>{a.id.based}</span>
          <span><small>Speaks</small>{a.id.langs}</span>
        </span>
      </span>
      <span aria-hidden="true" className={styles.idBarcode} />
    </span>
  );
}

export function Bag() {
  const { gear } = novel.bag;
  const [pick, setPick] = useState(gear[0].id);
  const [ring, setRing] = useState(false);
  const call = useRef<HTMLDialogElement>(null);
  const cur = gear.find((g) => g.id === pick);
  const tap = (g: (typeof gear)[number]) => {
    setPick(g.id);
    if (g.call) {
      setRing(true);
      play("ding");
      window.setTimeout(() => {
        setRing(false);
        call.current?.showModal();
        complete("game");
      }, 700);
    } else play("pop");
  };
  return (
    <div className={styles.bag}>
      <ul className={styles.flatlay}>
        {gear.map((g) => (
          <li data-id={g.id} key={g.id}>
            <button aria-label={g.call ? "Ring the phone: start a project" : g.n} aria-pressed={pick === g.id} className={styles.gearBtn} data-ring={g.call && ring ? "true" : undefined} onClick={() => tap(g)} type="button">
              {g.card ? <IdCard /> : <img alt="" loading="lazy" src={`/media/novel/gear/${g.id}.webp`} />}
            </button>
          </li>
        ))}
      </ul>
      <aside className={styles.bagSide}>
        <p aria-live="polite" className={styles.gearNote}>
          <b>{cur?.n}.</b> {cur?.note}
        </p>
      </aside>
      <dialog aria-labelledby="call-title" className={styles.callDialog} onClick={(e) => { if (e.target === call.current) call.current?.close(); }} ref={call}>
        <p className={styles.tag}>he picked up</p>
        <h3 className={styles.visuallyHidden} id="call-title">
          {novel.contact.greeting}
        </h3>
        <BriefForm compact />
        <button aria-label="Hang up" className={styles.close} onClick={() => call.current?.close()} type="button">
          ×
        </button>
      </dialog>
    </div>
  );
}

/** On the laptop: the lid, covered in stickers, one row per kind of tool. */
export function Laptop() {
  const { groups, note } = novel.laptop;
  return (
    <div className={styles.lid}>
      {groups.map((g, i) => (
        <section className={styles.stickerRow} key={g.t}>
          <h3 className={styles.stickerLabel}>{g.t}</h3>
          <ul className={styles.stickers}>
            {g.items.map((t, j) => (
              <li className={styles.sticker} key={t.n} style={tilt([-4, 3, -2, 5, -3, 2][(i * 3 + j) % 6])}>
                <span className={styles.kitIcon}>{t.src ? <img alt="" loading="lazy" src={t.src} /> : <b>{t.mono}</b>}</span>
                <span className={styles.kitName}>{t.n}</span>
                <span className={styles.kitNote}>{t.note}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className={styles.sticky}>{note}</p>
      <span aria-hidden="true" className={styles.lidLogo} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The commit log: a year of GitHub contributions as ink stamps on a   */
/* logbook page. Fetched in the browser; nothing is typed in by hand.  */
/* ------------------------------------------------------------------ */

type Day = { date: string; count: number; level: number };
type Log = { days: Day[]; total: number; repos: number | null };

const WEEKS = 53;
const CONTRIB_API = "https://github-contributions-api.jogruber.de/v4/";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const utc = (date: string) => new Date(`${date}T00:00:00Z`);
const prettyDay = (date: string) => utc(date).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });

/** Lay the days out in Monday-first columns, one per week. */
function toWeeks(days: Day[]) {
  const offset = (utc(days[0].date).getUTCDay() + 6) % 7;
  const cells: (Day | null)[] = [...Array<null>(offset).fill(null), ...days];
  const cols: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) cols.push(cells.slice(i, i + 7));
  return cols;
}

/** One label where a month starts, skipping a label squeezed against the next. */
function monthLabels(cols: (Day | null)[][]) {
  const out: { col: number; label: string }[] = [];
  let last = -1;
  cols.forEach((c, i) => {
    const d = c.find(Boolean);
    if (!d) return;
    const m = utc(d.date).getUTCMonth();
    if (m === last) return;
    last = m;
    out.push({ col: i, label: MONTHS[m] });
  });
  return out.filter((x, i) => i === out.length - 1 || out[i + 1].col - x.col > 2);
}

export function GitHubLog() {
  const g = novel.github;
  const [log, setLog] = useState<Log | null>(null);
  const [failed, setFailed] = useState(false);
  const [on, setOn] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const r = await fetch(`${CONTRIB_API}${g.user}?y=last`, { signal: ctrl.signal });
        if (!r.ok) throw new Error(r.statusText);
        const d = (await r.json()) as { total: Record<string, number>; contributions: Day[] };
        let repos: number | null = null;
        try {
          const u = await fetch(`https://api.github.com/users/${g.user}`, { signal: ctrl.signal });
          if (u.ok) repos = ((await u.json()) as { public_repos?: number }).public_repos ?? null;
        } catch {
          /* the rate limit hit: the tally just skips repos */
        }
        setLog({ days: d.contributions, total: d.total.lastYear ?? d.contributions.reduce((n, x) => n + x.count, 0), repos });
      } catch {
        if (!ctrl.signal.aborted) setFailed(true);
      }
    })();
    return () => ctrl.abort();
  }, [g.user]);

  /* stamps land when the page scrolls into view; the strip starts at this week */
  useEffect(() => {
    const el = pageRef.current;
    if (!el || !log) return;
    const strip = stripRef.current;
    if (strip) strip.scrollLeft = strip.scrollWidth;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setOn(true);
      play("tick");
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [log]);

  const cols = log ? toWeeks(log.days) : Array.from({ length: WEEKS }, () => Array<null>(7).fill(null));
  const months = log ? monthLabels(cols) : [];
  const best = log ? log.days.reduce((a, b) => (b.count > a.count ? b : a), log.days[0]) : null;
  const active = log ? log.days.filter((d) => d.count > 0).length : 0;
  const gridStyle = { "--cols": cols.length } as CSSProperties;

  return (
    <div className={styles.logPage} data-on={on} data-state={log ? "ready" : failed ? "error" : "loading"} ref={pageRef}>
      <span aria-hidden="true" className={styles.logStamp}>live from github</span>

      <div className={styles.log}>
        <ul aria-hidden="true" className={styles.weekdays}>
          {g.weekdays.map((d, i) => <li key={d} style={{ gridRow: i * 2 + 1 }}>{d}</li>)}
        </ul>
        <div className={styles.strip} ref={stripRef}>
          <ol aria-hidden="true" className={styles.months} style={gridStyle}>
            {months.map((m) => <li key={m.col} style={{ gridColumn: m.col + 1 }}>{m.label}</li>)}
          </ol>
          <div
            aria-label={log ? `${log.total} contributions on ${active} days in the last year` : g.loading}
            className={styles.days}
            role="img"
            style={gridStyle}
          >
            {cols.map((week, c) =>
              week.map((d, r) => (
                <i
                  data-l={d ? d.level : 0}
                  key={`${c}-${r}`}
                  style={{ "--i": c, "--r": ((c * 7 + r) % 5) - 2 } as CSSProperties}
                  title={d ? `${d.count} on ${prettyDay(d.date)}` : undefined}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <div className={styles.logFoot}>
        <p aria-hidden="true" className={styles.legend}>
          <span>{g.legend.less}</span>
          {[0, 1, 2, 3, 4].map((l) => <i data-l={l} key={l} />)}
          <span>{g.legend.more}</span>
        </p>

        {log && best ? (
          <dl className={styles.tally}>
            <div><dd>{log.total}</dd><dt>{g.tally.total}</dt></div>
            {log.repos !== null && <div><dd>{log.repos}</dd><dt>{g.tally.repos}</dt></div>}
            <div><dd>{best.count}</dd><dt>{g.tally.best}{best.count > 0 ? `, ${prettyDay(best.date)}` : ""}</dt></div>
          </dl>
        ) : (
          <p className={styles.logMsg} role="status">{failed ? g.error : g.loading}</p>
        )}

        <a className={`${styles.cbtn} ${styles.cbtnGhost}`} data-sfx="PUSH!" href={g.url} rel="noreferrer" target="_blank">
          {g.cta}
        </a>
      </div>
      <p className={styles.logNote}>{g.note}</p>
    </div>
  );
}

/** The folder with everything on him: GitHub, LinkedIn, the resume, email. */
export function LinksFolder() {
  const { tab, items } = novel.github.folder;
  return (
    <div className={styles.fileFolder} style={tilt(-1)}>
      <span aria-hidden="true" className={styles.folderTab}>{tab}</span>
      <ul className={styles.fileList}>
        {items.map((it) => {
          const out = it.href.startsWith("http");
          return (
            <li key={it.k}>
              <a href={it.href} onMouseEnter={() => play("tick")} rel={out ? "noreferrer" : undefined} target={out || it.href.endsWith(".pdf") ? "_blank" : undefined}>
                <span className={styles.fileKey}>{it.k}</span>
                <span className={styles.fileVal}>{it.v}</span>
                <span aria-hidden="true" className={styles.fileGo}>&rarr;</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Photos he took: prints pinned to the wall. Empty frames until the files arrive. */
export function Photos() {
  const { items, slots, empty } = novel.photos;
  const frames = items.length ? items : Array.from({ length: slots }, (_, i) => ({ src: "", cap: `${empty} (${i + 1})` }));
  return (
    <ul className={styles.prints} data-empty={items.length === 0}>
      {frames.map((p, i) => (
        <li className={styles.print} key={p.src || i} style={tilt([-3, 2, -1.5, 2.5, -2, 1][i % 6])}>
          <span aria-hidden="true" className={styles.pin} />
          {p.src ? <img alt={p.cap} loading="lazy" src={p.src} /> : <span className={styles.printBlank} />}
          <span className={styles.printCap}>{p.cap}</span>
        </li>
      ))}
    </ul>
  );
}

/** The brief form, used on the phone in the playground and in the final chapter. */
export function BriefForm({ compact = false }: { compact?: boolean }) {
  const types = novel.contact.types;
  const [type, setType] = useState(types[1]);
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    const body = `Hi Khaled,\n\nWe're building: ${type}\n\n${about || "A bit about it:"}\n\n${name ? `- ${name}` : ""}`;
    window.location.href = `mailto:${novel.email}?subject=${encodeURIComponent(`New case: ${type}`)}&body=${encodeURIComponent(body)}`;
    play("ding");
    complete("brief");
  };
  return (
    <form className={styles.brief} data-compact={compact} onSubmit={send}>
      <p className={styles.chatIn}>
        <img alt="" className={styles.chatFace} src="/media/novel/logo-avatar.webp" />
        <span>{novel.contact.greeting}</span>
      </p>
      <fieldset className={styles.briefTypes}>
        <legend>Pick one</legend>
        {types.map((t, i) => (
          <label data-on={type === t} key={t}>
            <input checked={type === t} name="type" onChange={() => { setType(t); play("tick"); }} type="radio" value={t} />
            <span>{i + 1}</span>
            {t}
          </label>
        ))}
      </fieldset>
      <label className={styles.field}>
        <span>Your name</span>
        <input autoComplete="name" onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" value={name} />
      </label>
      <label className={styles.field}>
        <span>One line about it</span>
        <textarea onChange={(e) => setAbout(e.target.value)} placeholder="It's an app for..." rows={compact ? 2 : 3} value={about} />
      </label>
      <button className={`${styles.cbtn} ${styles.cbtnBig}`} data-sfx="SEND!" type="submit">
        {novel.contact.cta}
      </button>
      <p className={styles.formNote}>{novel.contact.reply} Or write to {novel.email}.</p>
    </form>
  );
}

/** The playground: his office after hours. Tap the hotspots. */
export function Playground({ office }: { office: string }) {
  const spots = novel.play.spots;
  const [spot, setSpot] = useState(spots[0].id);
  const cur = spots.find((x) => x.id === spot);
  const pickSpot = (x: (typeof spots)[number]) => {
    setSpot(x.id);
    play("pop");
    if (x.secret) complete("office");
    if (x.lamp) {
      toggleMode();
      play("cord");
    }
  };
  return (
    <div className={styles.officeScene}>
      <div className={styles.officePicture}>
        <img alt="His office after hours: two screens, a lamp, a sketchbook, a film reel beside a PS5, a globe and a football" loading="lazy" src={office} />
        {spots.map((x) => (
          <button
            aria-label={x.label}
            aria-pressed={spot === x.id}
            className={styles.spot}
            data-secret={x.secret ? "true" : "false"}
            key={x.id}
            onClick={() => pickSpot(x)}
            style={{ left: `${x.x}%`, top: `${x.y}%` }}
            type="button"
          />
        ))}
      </div>
      <p aria-live="polite" className={styles.spotNote}>
        <b>{cur?.label}.</b> {cur?.text}
      </p>
    </div>
  );
}
