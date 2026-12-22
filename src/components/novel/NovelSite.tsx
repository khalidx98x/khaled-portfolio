/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { ComicDefs } from "@/components/comic/ComicDefs";
import { ComicGuy } from "@/components/comic/ComicGuy";
import type { ComicFrames } from "@/data/comic-preview";
import { novel } from "@/data/novel-site";
import { FloatNav, Header, ScrollFx } from "./Header";
import { About, Award, Bag, BriefForm, CaseStrip, GitHubLog, Laptop, LinksFolder, Photos, Platforms, Playground, Stats } from "./Interactive";
import { StyleImg } from "./StyleArt";
import styles from "./novel.module.css";

export type NovelArt = {
  hero: string;
  office: string;
  trophy: string;
  /** header logo; falls back to a K badge */
  logo?: string;
  /** case cover art by case `cover` key */
  covers: Record<string, string>;
};

/** The hero art already shows him, so the runner waits until you scroll. */
const HIDE_ON = ["hero"];

/** Chapter header: kicker tag plus comic-lettered title. */
function Chapter({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <header className={styles.chapter} data-reveal="">
      <p className={styles.tag}>{kicker}</p>
      <h2 className={styles.h2}>{title}</h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </header>
  );
}

/** A hand-written note with an arrow, instead of plain fine print. */
function Doodle({ children, flip = false }: { children: ReactNode; flip?: boolean }) {
  return (
    <p className={styles.doodle} data-flip={flip}>
      <svg aria-hidden="true" viewBox="0 0 60 40">
        <path d="M4 34 C 14 10, 34 6, 52 12 M44 4 l9 8 -11 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
      </svg>
      {children}
    </p>
  );
}

export function NovelSite({ frames, art }: { frames: ComicFrames; art: NovelArt }) {
  const n = novel;
  const pose = (p: string) => frames.poses[p] ?? frames.poses.idle;

  return (
    <div className={styles.root} id="top">
      <Header logo={art.logo} />

      <main>
        {/* ---------- hero ---------- */}
        <section className={styles.hero} data-section="hero">
          <div className={styles.heroArtWrap}>
            <StyleImg alt="He leans in his studio: drawing tablet, consoles, game shelf and screens" className={styles.heroArt} fallback={art.hero} name="hero" />
          </div>
          <div className={styles.wrap}>
            <div className={styles.heroCopy} data-reveal="">
              <h1 className={styles.h1}>
                {n.hero.title.map((line, i) => (
                  <span key={line} style={{ "--i": i } as CSSProperties}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className={styles.lede}>{n.hero.sub}</p>
              <div className={styles.ctas}>
                <a className={`${styles.cbtn} ${styles.cbtnBig}`} data-sfx="POW!" href={n.hero.primary.href}>
                  {n.hero.primary.label}
                </a>
                <a className={`${styles.cbtn} ${styles.cbtnGhost} ${styles.cbtnBig}`} data-sfx="RING!" href={n.hero.secondary.href}>
                  {n.hero.secondary.label}
                </a>
              </div>
              <p className={styles.role}>{n.hero.role}</p>
            </div>
          </div>
        </section>

        <div className={styles.wrap}>
          {/* ---------- proof first ---------- */}
          <section className={styles.section} data-section="stats" id="stats">
            <h2 className={styles.h2small} data-reveal="">
              {n.stats.title}
            </h2>
            <Stats />
            <p className={styles.footnote}>{n.stats.footnote}</p>
          </section>

          {/* ---------- the work ---------- */}
          <section className={styles.section} data-section="cases" id="cases">
            <Chapter intro={n.cases.intro} kicker={n.cases.kicker} title={n.cases.title} />
            <CaseStrip covers={art.covers} />
          </section>
        </div>

        <div className={styles.wrap}>
          {/* ---------- platforms: a calm logo wall ---------- */}
          <section className={styles.section} data-section="platforms" id="platforms">
            <Chapter kicker={n.platforms.note} title={n.platforms.title} />
            <Platforms />
          </section>
        </div>

        <div className={styles.wrap}>
          {/* ---------- how a case goes: a comic page from real work ---------- */}
          <section className={styles.section} data-section="story" id="story">
            <Chapter intro={n.story.intro} kicker={n.story.kicker} title={n.story.title} />
            <div className={styles.sketchbook}>
              <ol className={styles.steps}>
                {n.story.panels.map((p, i) => {
                  const f = pose(p.pose);
                  return (
                    <li className={styles.step} data-reveal="" key={p.k} style={{ "--i": i % 3 } as CSSProperties}>
                      <span aria-hidden="true" className={styles.stepNo}>
                        {p.k}
                      </span>
                      <div className={styles.stepBody}>
                        <h3 className={styles.stepTitle}>{p.t}</h3>
                        <p>{p.cap}</p>
                      </div>
                      <figure className={styles.stepShot}>
                        <img alt="" loading="lazy" src={p.img} />
                      </figure>
                      <img alt="" className={styles.stepGuy} loading="lazy" src={f.src} style={{ "--h": (f.h / f.unit).toFixed(2) } as CSSProperties} />
                      <span aria-hidden="true" className={styles.stepSfx}>
                        {p.sfx}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* ---------- the award ---------- */}
          <section className={`${styles.section} ${styles.awardSection}`} data-section="award" id="award">
            <div data-reveal="">
              <p className={styles.tag}>{n.award.kicker}</p>
              <h2 className={styles.h2}>{n.award.title}</h2>
              <p className={styles.lede}>{n.award.body}</p>
            </div>
            <Award art={art.trophy} />
          </section>

          {/* ---------- about me ---------- */}
          <section className={styles.section} data-section="about" id="about">
            <About />
          </section>

          {/* ---------- in the bag: tools and the phone ---------- */}
          <section className={styles.section} data-section="bag" id="bag">
            <Chapter intro={n.bag.intro} kicker={n.bag.kicker} title={n.bag.title} />
            <Bag />
          </section>

          {/* ---------- on the laptop: design, code, AI ---------- */}
          <section className={styles.section} data-section="laptop" id="laptop">
            <Chapter intro={n.laptop.intro} kicker={n.laptop.kicker} title={n.laptop.title} />
            <Laptop />
          </section>

          {/* ---------- photos he took ---------- */}
          <section className={styles.section} data-section="photos" id="photos">
            <Chapter intro={n.photos.intro} kicker={n.photos.kicker} title={n.photos.title} />
            <Photos />
            <Doodle flip>{"files go in public/media/photos/"}</Doodle>
          </section>

          {/* ---------- the playground ---------- */}
          <section className={styles.section} data-section="play" id="play">
            <Chapter intro={n.play.intro} kicker={n.play.kicker} title={n.play.title} />
            <Playground office={art.office} />
          </section>

          {/* ---------- the paper trail: commit log and the folder ---------- */}
          <section className={styles.section} data-section="github" id="github">
            <Chapter intro={n.github.intro} kicker={n.github.kicker} title={n.github.title} />
            <GitHubLog />
            <LinksFolder />
          </section>

          {/* ---------- contact ---------- */}
          <section className={`${styles.section} ${styles.contact}`} data-section="contact" id="contact">
            <div className={styles.contactPage} data-reveal="">
              <div>
                <p className={styles.tag}>{n.contact.kicker}</p>
                <h2 className={styles.h2}>{n.contact.title}</h2>
                <p className={styles.intro}>{n.contact.intro}</p>
                <p aria-hidden="true" className={styles.theEnd}>
                  {n.contact.end}
                </p>
              </div>
              <div className={styles.phoneFrame}>
                <span aria-hidden="true" className={styles.phoneTop} />
                <BriefForm />
              </div>
            </div>
          </section>
        </div>
      </main>

      <FloatNav />
      <ScrollFx />
      <ComicGuy beats={n.beats} bonks={n.bonks} contentWidth={1160} drag={n.drag} frames={frames} hideOn={HIDE_ON} sound />
      <ComicDefs />
    </div>
  );
}
