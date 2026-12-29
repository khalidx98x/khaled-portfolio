/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { comicPreview, type ComicFrames, type ComicTheme } from "@/data/comic-preview";
import { ComicDefs } from "./ComicDefs";
import { ComicGuy } from "./ComicGuy";
import styles from "./comic.module.css";

export type ComicArt = {
  hero: string;
  heroAlt: string;
  /** One drawn panel per section, in the order work, process, award, tools, about, contact. */
  panels: { work: string; process: string; award: string; tools: string; about: string; contact: string };
};

const S = comicPreview.sections;
const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;

/** Caption box: one of the two inner voices. */
function Voice({ who, children, t = 0 }: { who: string; children: ReactNode; t?: number }) {
  return (
    <p className={styles.voice} data-who={who} style={tilt(t)}>
      <span className={styles.voiceWho}>{who}</span>
      {children}
    </p>
  );
}

function Sfx({ children, t = -4 }: { children: string; t?: number }) {
  return (
    <span aria-hidden="true" className={styles.sfx} style={tilt(t)}>
      {children}
    </span>
  );
}

/** Chapter header: issue tag plus a lettered title. */
function Chapter({ issue, title, intro }: { issue: string; title: string; intro?: string }) {
  return (
    <header className={styles.chapter}>
      <p className={styles.issue}>{issue}</p>
      <h2 className={styles.h2}>{title}</h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </header>
  );
}

/** A drawn panel image with a wobbly comic border. */
function Panel({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`${styles.panel} ${className}`}>
      <img alt={alt} loading="lazy" src={src} />
    </figure>
  );
}

export function ComicSite({ theme, frames, art }: { theme: ComicTheme; frames: ComicFrames; art: ComicArt }) {
  return (
    <div className={styles.root} data-theme={theme}>
      <header className={styles.top}>
        <span className={styles.brand}>{comicPreview.name}</span>
        <a className={styles.topLink} href="#contact">
          say hi
        </a>
      </header>

      <main className={styles.book}>
        {/* ---------- issue #01: the splash page ---------- */}
        <section className={`${styles.page} ${styles.hero}`} data-section="hero">
          <div className={styles.splash}>
            <img alt={art.heroAlt} className={styles.splashArt} src={art.hero} />
            <span aria-hidden="true" className={styles.stripe} />
            <p className={styles.issueTag}>{S.hero.issue}</p>
            <h1 className={styles.h1}>
              {S.hero.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <Sfx t={-8}>{S.hero.sfx}</Sfx>
          </div>
          <div className={styles.heroText}>
            <p className={styles.lede}>{S.hero.body}</p>
            <div className={styles.voices}>
              {S.hero.voices.map((v, i) => (
                <Voice key={v.line} t={i ? 1.4 : -1.2} who={v.who}>
                  {v.line}
                </Voice>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- chapter 1: the work ---------- */}
        <section className={styles.page} data-section="work" id="work">
          <Chapter intro={S.work.intro} issue={S.work.issue} title={S.work.title} />
          <Panel alt="He works late at a desk with two monitors" className={styles.wide} src={art.panels.work} />
          <ol className={styles.works}>
            {S.work.items.map((item, i) => (
              <li className={styles.work} key={item.id} style={tilt(i % 2 ? 0.6 : -0.6)}>
                <div className={styles.shot}>
                  <img alt={item.alt} loading="lazy" src={item.src} />
                </div>
                <div className={styles.caption}>
                  <p className={styles.meta}>
                    {item.period}
                    {item.client ? ` | ${item.client}` : ""}
                  </p>
                  <h3 className={styles.h3}>{item.title}</h3>
                  <p>{item.line}</p>
                  <p className={styles.role}>{item.role}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- chapter 2: process ---------- */}
        <section className={styles.page} data-section="process">
          <Chapter intro={S.process.intro} issue={S.process.issue} title={S.process.title} />
          <div className={styles.processGrid}>
            <Panel alt="He maps ideas on a wall of sticky notes" className={styles.tall} src={art.panels.process} />
            <ol className={styles.steps}>
              {S.process.steps.map((step, i) => (
                <li className={styles.step} key={step.title}>
                  <span className={styles.stepNo}>{i + 1}</span>
                  <div>
                    <h3 className={styles.h3}>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                  <Sfx t={[-6, 5, -3, 7, -5][i]}>{step.sfx}</Sfx>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- chapter 3: the award ---------- */}
        <section className={styles.page} data-section="award">
          <p className={styles.issue}>{S.award.issue}</p>
          <p aria-hidden="true" className={styles.shout}>
            {S.award.sfx}
          </p>
          <div className={styles.awardGrid}>
            <Panel alt="He holds up an award, surprised" src={art.panels.award} />
            <div>
              <h2 className={styles.h2}>{S.award.title}</h2>
              <p className={styles.lede}>{S.award.body}</p>
              <div className={styles.voices}>
                {S.award.voices.map((v, i) => (
                  <Voice key={v.line} t={i ? 1.2 : -1} who={v.who}>
                    {v.line}
                  </Voice>
                ))}
              </div>
              <ul className={styles.badges}>
                {S.award.images.map((src, i) => (
                  <li key={src} style={tilt([-6, 4, -3, 7][i % 4])}>
                    <img alt={S.award.imageAlt} loading="lazy" src={src} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- chapter 4: the kit ---------- */}
        <section className={styles.page} data-section="tools">
          <Chapter intro={S.tools.intro} issue={S.tools.issue} title={S.tools.title} />
          <div className={styles.toolsGrid}>
            <Panel alt="His tools laid out on a table" src={art.panels.tools} />
            <div className={styles.kit}>
              {S.tools.categories.map((cat) => (
                <div key={cat.title}>
                  <p className={styles.meta}>{cat.title}</p>
                  <ul className={styles.things}>
                    {cat.tools.map((tool) => (
                      <li key={tool.name}>
                        <span className={styles.thingIcon}>
                          {tool.iconPath ? <img alt="" src={tool.iconPath} /> : <span aria-hidden="true">{tool.icon}</span>}
                        </span>
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <p className={`${styles.meta} ${styles.clients}`}>{S.tools.clientsTitle}</p>
          <ul className={styles.logos}>
            {S.tools.logos.map((logo) => (
              <li key={logo.name}>{logo.assetPath ? <img alt={logo.name} loading="lazy" src={logo.assetPath} /> : logo.display}</li>
            ))}
          </ul>
        </section>

        {/* ---------- chapter 5: about ---------- */}
        <section className={styles.page} data-section="about">
          <Chapter issue={S.about.issue} title={S.about.title} />
          <div className={styles.aboutGrid}>
            <Panel alt="He sits on a rooftop at sunset with a coffee" src={art.panels.about} />
            <figure className={styles.photo} style={tilt(2)}>
              <img alt={S.about.portraitAlt} loading="lazy" src={S.about.portrait} />
            </figure>
            <dl className={styles.facts}>
              {S.about.entries.map((e) => (
                <div key={e.label}>
                  <dt className={styles.meta}>{e.label}</dt>
                  <dd>{e.text}</dd>
                </div>
              ))}
            </dl>
            {S.about.voices.map((v) => (
              <Voice key={v.line} t={-1.5} who={v.who}>
                {v.line}
              </Voice>
            ))}
          </div>
        </section>

        {/* ---------- final chapter: contact ---------- */}
        <section className={`${styles.page} ${styles.contact}`} data-section="contact" id="contact">
          <Panel alt="He waves next to a tin-can telephone" className={styles.contactArt} src={art.panels.contact} />
          <div className={styles.contactText}>
            <p className={styles.issue}>{S.contact.issue}</p>
            <h2 className={styles.h2}>{S.contact.title}</h2>
            <p className={styles.lede}>{S.contact.body}</p>
            <a className={styles.email} href={`mailto:${comicPreview.email}`}>
              {comicPreview.email}
            </a>
          </div>
          <p aria-hidden="true" className={styles.theEnd}>
            {S.contact.end}
          </p>
        </section>
      </main>

      <ComicGuy frames={frames} />
      <ComicDefs />
    </div>
  );
}
