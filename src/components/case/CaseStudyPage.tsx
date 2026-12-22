/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Link from "next/link";
import { ComicDefs } from "@/components/comic/ComicDefs";
import { novelFrames } from "@/components/novel/frames";
import { Header, ScrollFx } from "@/components/novel/Header";
import type { Block, CaseStudy, Device, Img } from "@/data/case-types";
import { sized } from "@/lib/image-size";
import { ChapterNav, Compare, ZoomImage } from "./CaseClient";
import styles from "./case.module.css";
import novel from "@/components/novel/novel.module.css";

/* ---------------- visuals ---------------- */

function DeviceStage({ devices, eager = false }: { devices: Device[]; eager?: boolean }) {
  return (
    <div className={styles.stage}>
      {devices.map((d) => {
        const { w, h } = sized(d);
        return (
          <div className={styles.device} data-kind={d.kind} key={d.src}>
            <img alt={d.alt} height={h} loading={eager ? "eager" : "lazy"} src={d.src} width={w} />
          </div>
        );
      })}
    </div>
  );
}

function Figure({ img, eager = false }: { img: Img; eager?: boolean }) {
  return (
    <figure className={styles.figure} data-tall={img.tall ? "true" : undefined}>
      <ZoomImage eager={eager} img={sized(img)} />
      {img.caption ? <figcaption>{img.caption}</figcaption> : null}
    </figure>
  );
}

/** A kept place for a screen that can't be shown yet. */
function Slot({ text }: { text: string }) {
  return (
    <p className={styles.slot}>
      <span>{text}</span>
    </p>
  );
}

/* ---------------- one renderer per block type ---------------- */

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p>{b.text}</p>;
    case "list":
      return (
        <ul className={styles.list}>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case "rows":
      return (
        <dl className={styles.rows}>
          {b.items.map((r) => (
            <div key={r.k}>
              <dt>{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      );
    case "stats":
      return (
        <div>
          <dl className={styles.stats}>
            {b.items.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          {b.note ? <p className={styles.note}>{b.note}</p> : null}
        </div>
      );
    case "quote":
      return <p className={styles.quote}>{b.text}</p>;
    case "slot":
      return <Slot text={b.text} />;
    case "image":
      return <Figure img={b.img} />;
    case "gallery":
      return (
        <div className={styles.gallery}>
          {b.imgs.map((img) => (
            <Figure img={img} key={img.src} />
          ))}
        </div>
      );
    case "compare":
      return <Compare after={sized(b.after)} before={sized(b.before)} caption={b.caption} />;
    case "changes":
      return (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  <td data-label="Before">{r[1]}</td>
                  <td data-label="After">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "decisions":
      return (
        <ol className={styles.decisions}>
          {b.items.map((d) => (
            <li key={d.q}>
              <h3>{d.q}</h3>
              <p className={styles.choice}>{d.choice}</p>
              <p>{d.why}</p>
              {d.tradeoff ? (
                <p className={styles.note}>
                  <b>The cost:</b> {d.tradeoff}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      );
    case "flow":
      return (
        <figure className={styles.flow}>
          <figcaption>{b.title}</figcaption>
          <ol>
            {b.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </figure>
      );
    case "more":
      return (
        <details className={styles.more}>
          <summary>{b.title}</summary>
          <div className={styles.moreBody}>
            {b.blocks.map((x, i) => (
              <BlockView b={x} key={i} />
            ))}
          </div>
        </details>
      );
  }
}

/* ---------------- the page ---------------- */

export function CaseStudyPage({ cs, homeHref }: { cs: CaseStudy; homeHref: string }) {
  const guy = novelFrames.poses.point ?? novelFrames.poses.idle;
  const nav = [
    { id: "short", label: "In short" },
    ...(cs.showcase.length ? [{ id: "work", label: "The work" }] : []),
    ...cs.chapters.map((c) => ({ id: c.id, label: c.label }))
  ];

  return (
    <div className={`${novel.root} ${styles.page}`} id="top" style={{ "--case": cs.accent } as CSSProperties}>
      <Header brandHref={homeHref} hireHref="#next" logo="/media/novel/logo-avatar.webp" />

      {cs.held ? <p className={styles.held}>Local draft. This page is not part of the built site until Blink launches.</p> : null}

      <div className={styles.layout}>
        <ChapterNav backHref="/preview/novel/case" chapters={nav} />

        <main className={styles.main}>
          <header className={styles.hero}>
            <p className={novel.tag}>{[cs.client, cs.era].filter(Boolean).join(" · ")}</p>
            <h1 className={styles.title}>{cs.title}</h1>
            <p className={styles.summary}>{cs.summary}</p>
            <div className={styles.heroVisual}>
              <img alt="" className={styles.guy} src={guy.src} />
              {cs.devices ? <DeviceStage devices={cs.devices} eager /> : cs.hero ? <Figure eager img={cs.hero} /> : <Slot text="The hero screen goes here after launch." />}
            </div>
            <dl className={styles.facts}>
              {cs.facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </header>

          <section aria-labelledby="short-h" className={styles.chapter} id="short">
            <h2 id="short-h">In short</h2>
            <BlockView b={{ type: "rows", items: cs.tldr }} />
          </section>

          {cs.strip ? (
            <ol aria-label="The process in five panels" className={styles.strip}>
              {cs.strip.map((p) => {
                const f = novelFrames.poses[p.pose] ?? novelFrames.poses.idle;
                return (
                  <li key={p.cap}>
                    <span className={styles.stripFrame}>
                      <img alt="" loading="lazy" src={f.src} style={{ "--h": (f.h / f.unit).toFixed(2) } as CSSProperties} />
                      <span aria-hidden="true" className={styles.stripSfx}>
                        {p.sfx}
                      </span>
                    </span>
                    <span>{p.cap}</span>
                  </li>
                );
              })}
            </ol>
          ) : null}

          {cs.showcase.length ? (
            <section aria-labelledby="work-h" className={styles.chapter} id="work">
              <h2 id="work-h">The work</h2>
              {cs.showcase.map((w) => (
                <div className={styles.show} key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  {w.devices ? <DeviceStage devices={w.devices} /> : w.img ? <Figure img={w.img} /> : null}
                </div>
              ))}
            </section>
          ) : null}

          {cs.chapters.map((c) => (
            <section aria-labelledby={`${c.id}-h`} className={styles.chapter} id={c.id} key={c.id}>
              <h2 id={`${c.id}-h`}>{c.title}</h2>
              {c.blocks.map((b, j) => (
                <BlockView b={b} key={j} />
              ))}
            </section>
          ))}

          {/* notes to Khaled: only while developing, never in a build */}
          {process.env.NODE_ENV === "development" && cs.todo?.length ? (
            <aside aria-labelledby="todo-h" className={styles.todo}>
              <h2 id="todo-h">Khaled, before this goes live</h2>
              <ul>
                {cs.todo.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </aside>
          ) : null}

          <nav aria-label="What's next" className={styles.next} id="next">
            <span>Next case</span>
            <Link className={styles.nextLink} href={`/preview/novel/case/${cs.next.slug}`}>
              {cs.next.label} →
            </Link>
            <Link className={novel.cbtn} data-sfx="RING!" href={`${homeHref}#contact`}>
              Start a project
            </Link>
          </nav>
        </main>
      </div>

      <ScrollFx />
      <ComicDefs />
    </div>
  );
}
