/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { doodlePreview } from "@/data/doodle-preview";
import { Doodler } from "./Doodler";
import { Arrow, Can, HERO_PANELS, Sprout, STEP_SCENES, TinCans, Wires } from "./Doodles";
import styles from "./doodle.module.css";

const { pages } = doodlePreview;

/** Small helper so each sticky, photo or sticker gets its own slight tilt. */
const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;

/** The black marker label used for headings, like a journal title stamp. */
function Pill({ as: Tag = "h2", children }: { as?: "h1" | "h2" | "h3"; children: string }) {
  return <Tag className={styles.pill}>{children}</Tag>;
}

/** A date-style line: "page 02 | the work", underlined in pen. */
function Dateline({ left, right }: { left: string; right?: string }) {
  return (
    <p className={styles.dateline}>
      <span>{left}</span>
      {right ? <span className={styles.datelineRight}>{right}</span> : null}
    </p>
  );
}

function Tape({ tone = "kraft", style }: { tone?: "kraft" | "grid" | "dots"; style?: CSSProperties }) {
  return <span aria-hidden="true" className={styles.tape} data-tone={tone} style={style} />;
}

/* ---------------- page 01: crossed wires (riso comic page) ---------------- */

function Hero() {
  const p = pages.hero;
  return (
    <section className={`${styles.page} ${styles.riso}`} data-page="hero">
      <p className={styles.typeLabel}>{p.label}</p>
      <div className={styles.heroGrid}>
        <div className={`${styles.frame} ${styles.toneFill} ${styles.wiresPanel}`}>
          <Wires className={styles.wires} />
          <span aria-hidden="true" className={styles.blackBar} />
          <ul className={styles.typeBox}>
            {p.hats.map((hat) => (
              <li key={hat}>{hat}</li>
            ))}
          </ul>
        </div>
        <div className={styles.sprouts}>
          <Sprout className={styles.sprout} />
          <Sprout className={styles.sprout} />
          <Sprout className={styles.sprout} />
        </div>
        <ol className={styles.sidePanels}>
          {HERO_PANELS.map((Panel, i) => (
            <li className={styles.frame} key={p.sideNotes[i]}>
              <Panel className={styles.sideArt} />
              <span className={styles.typeTiny}>{p.sideNotes[i]}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.heroText}>
        <h1 className={styles.h1}>
          {p.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <div className={styles.heroNote}>
          <p className={styles.hand}>{p.body}</p>
          <p className={styles.redPen}>
            <Arrow className={styles.arrowInline} /> {p.aside}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- page 02: the work (journal entries + stickies) ---------------- */

const STICKY = ["marigold", "lemon"] as const;

function Work() {
  const p = pages.work;
  return (
    <section className={`${styles.page} ${styles.journal}`} data-page="work" id="work">
      <Dateline left={p.label} />
      <Pill>{p.pill}</Pill>
      <p className={`${styles.hand} ${styles.intro}`}>{p.intro}</p>
      <ol className={styles.entries}>
        {p.items.map((item, i) => (
          <li className={styles.entry} data-flip={i % 2 === 1 ? "true" : "false"} key={item.id}>
            <figure className={styles.sticky} data-color={STICKY[i % 2]} style={tilt(i % 2 ? 2.2 : -2)}>
              <Tape style={tilt(i % 2 ? -6 : 5)} tone={i % 3 === 0 ? "grid" : "kraft"} />
              <div className={styles.shot}>
                <img alt={item.alt} loading="lazy" src={item.src} />
              </div>
              <figcaption className={styles.stickyNote}>{p.asides[i]}</figcaption>
            </figure>
            <div className={styles.entryText}>
              <p className={styles.entryDate}>
                {item.period}
                {item.client ? <span> | {item.client}</span> : null}
              </p>
              <h3 className={styles.entryTitle}>{item.title}</h3>
              <p className={styles.hand}>{item.line}</p>
              <p className={styles.redPen}>{item.role}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- page 03: how it goes (game-board cards) ---------------- */

function Process() {
  const p = pages.process;
  return (
    <section className={`${styles.page} ${styles.blank}`} data-page="process">
      <Dateline left={p.label} />
      <Pill>{p.pill}</Pill>
      <ol className={styles.cards}>
        {p.steps.map((step, i) => {
          const Scene = STEP_SCENES[i];
          return (
            <li className={styles.card} key={step.title} style={tilt([-1.2, 0.8, -0.6, 1, -0.8][i])}>
              <div className={styles.cardStats}>
                <span className={styles.cardNo}>
                  <span aria-hidden="true">✎</span>×{i + 1}
                </span>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.small}>{step.body}</p>
              </div>
              <div className={styles.cardScene}>
                <Scene className={styles.scene} />
                <span className={styles.says}>{step.says}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------------- page 04: a good day (shout lettering + stickers) ---------------- */

function Award() {
  const p = pages.award;
  return (
    <section className={`${styles.page} ${styles.journal}`} data-page="award">
      <Dateline left={p.label} />
      <div className={styles.awardWrap}>
        <p aria-hidden="true" className={styles.shout}>
          {p.shout}
        </p>
        <Pill>{p.pill}</Pill>
        <p className={`${styles.hand} ${styles.awardBody}`}>{p.body}</p>
        <p className={styles.redPen}>{p.aside}</p>
        <ul className={styles.stickers}>
          {p.images.map((src, i) => (
            <li key={src} style={tilt([-6, 4, -3, 7][i % 4])}>
              <img alt={p.imageAlt} loading="lazy" src={src} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- page 05: pencil case (flat-lay panel) ---------------- */

function Tools() {
  const p = pages.tools;
  return (
    <section className={`${styles.page} ${styles.riso}`} data-page="tools">
      <Dateline left={p.label} />
      <Pill>{p.pill}</Pill>
      <p className={`${styles.hand} ${styles.intro}`}>{p.intro}</p>
      <div className={`${styles.frame} ${styles.flatlay}`}>
        {p.categories.map((cat) => (
          <div className={styles.flatGroup} key={cat.title}>
            <p className={styles.typeTiny}>{cat.title}</p>
            <ul className={styles.things}>
              {cat.tools.map((tool) => (
                <li key={tool.name}>
                  <span className={styles.thingIcon}>
                    {tool.iconPath ? <img alt="" src={tool.iconPath} /> : <span aria-hidden="true">{tool.icon}</span>}
                  </span>
                  <span className={styles.thingName}>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className={`${styles.typeTiny} ${styles.clientsTitle}`}>{p.clientsTitle}</p>
      <ul className={styles.logoStrip}>
        {p.logos.map((logo, i) => (
          <li key={logo.name} style={tilt([-3, 2, -1, 3, -2][i % 5])}>
            {logo.assetPath ? <img alt={logo.name} loading="lazy" src={logo.assetPath} /> : logo.display}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- page 06: this week (bullet journal) ---------------- */

function About() {
  const p = pages.about;
  return (
    <section className={`${styles.page} ${styles.journal}`} data-page="about">
      <Dateline left={p.label} />
      <div className={styles.week}>
        <div>
          <h2 className={styles.weekTitle}>{p.title}</h2>
          <dl className={styles.days}>
            {p.entries.map((entry) => (
              <div key={entry.day}>
                <dt className={styles.entryDate}>{entry.day}</dt>
                <dd>
                  <p className={styles.hand}>{entry.text}</p>
                  <p className={styles.redPen}>{entry.aside}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.photoCol}>
          <figure className={styles.photo} style={tilt(3)}>
            <Tape style={tilt(-8)} tone="dots" />
            <img alt={p.portraitAlt} loading="lazy" src={p.portrait} />
          </figure>
          <p className={styles.sticky} data-color="marigold" style={tilt(-4)}>
            <span className={styles.stickyBig}>{p.note}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- page 07: your turn (dark band, tin-can phone) ---------------- */

function Contact() {
  const p = pages.contact;
  return (
    <section className={`${styles.page} ${styles.blank}`} data-page="contact" id="contact">
      <Dateline left={p.label} />
      <div className={styles.band}>
        <Can className={styles.canL} />
        <TinCans className={styles.string} />
        <Can className={styles.canR} flip />
        <div className={styles.bandText}>
          <Pill>{p.pill}</Pill>
          <p className={styles.bandTitle}>{p.title}</p>
          <p className={styles.bandBody}>{p.body}</p>
          <a className={styles.email} href={`mailto:${doodlePreview.email}`}>
            {doodlePreview.email}
          </a>
        </div>
      </div>
      <p className={`${styles.typeTiny} ${styles.end}`}>{p.end}</p>
    </section>
  );
}

export function DoodleSite() {
  return (
    <>
      <header className={styles.header}>
        <span className={styles.brand}>{doodlePreview.name}</span>
        <a className={styles.headerLink} href="#contact">
          say hi
        </a>
      </header>
      <main className={styles.column}>
        <Hero />
        <Work />
        <Process />
        <Award />
        <Tools />
        <About />
        <Contact />
      </main>
      <Doodler />
      <svg aria-hidden="true" className={styles.defs} focusable="false">
        <defs>
          <pattern height="5" id="hatch" patternTransform="rotate(45)" patternUnits="userSpaceOnUse" width="5">
            <line stroke="#1c1b19" strokeWidth="1.3" x1="0" x2="0" y1="0" y2="5" />
          </pattern>
          {/* riso tone: speckled grey */}
          <pattern height="6" id="tone" patternUnits="userSpaceOnUse" width="6">
            <rect fill="#c9c5b8" height="6" width="6" />
            <circle cx="1.5" cy="1.5" fill="#1c1b19" opacity="0.28" r="0.7" />
            <circle cx="4.5" cy="4.5" fill="#1c1b19" opacity="0.2" r="0.6" />
          </pattern>
        </defs>
      </svg>
    </>
  );
}
