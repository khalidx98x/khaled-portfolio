"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type ReactNode } from "react";
import { ComicDefs } from "@/components/comic/ComicDefs";
import { ComicGuy } from "@/components/comic/ComicGuy";
import { novelFrames } from "@/components/novel/frames";
import { ScrollFx } from "@/components/novel/Header";
import { Award, Bag, BriefForm, GitHubLog, Laptop, LinksFolder, Photos, Platforms, Playground, Stats } from "@/components/novel/Interactive";
import ink from "@/components/novel/novel.module.css";
import { play, setSound, soundOn } from "@/components/novel/sfx";
import { novel } from "@/data/novel-site";
import { room } from "@/data/room-site";
import { About } from "./About";
import { Cases } from "./Cases";
import { Dock } from "./Dock";
import { Hero } from "./Hero";
import { MyPicks, OptionBar, PicksProvider, usePick } from "./Options";
import { Process } from "./Process";
import styles from "./room.module.css";

const n = novel;
/** Scenes that already have him in the picture: the small runner waits outside. */
const HIDE_ON = ["hero", "cases", "story", "about", "contact"];

function Head({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className={styles.head}>
      <h2 className={styles.h2}>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </header>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className={styles.section} data-section={id} id={id}>
      <Head intro={intro} title={title} />
      {children}
    </section>
  );
}

function SoundButton() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOn(soundOn()));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <button aria-pressed={on} className={styles.headBtn} onClick={() => { setSound(!on); setOn(!on); if (!on) play("pop"); }} type="button">
      Sound {on ? "on" : "off"}
    </button>
  );
}

function Achievements() {
  if (usePick("stats") === 0) return <Stats />;
  return (
    <dl className={styles.credits}>
      {n.stats.items.map((s) => (
        <div key={s.title}>
          <dt>{s.title}<small>{s.text}</small></dt>
          <dd>{s.value ? `${s.prefix ?? ""}${s.value}${s.suffix ?? ""}` : s.big}</dd>
        </div>
      ))}
    </dl>
  );
}

function Contact() {
  const pick = usePick("contact");
  return pick === 0 ? (
    <div className={styles.contactTable} style={{ backgroundImage: `url(${room.art.table})` }}>
      <div className={styles.blankFile}>
        <div className={styles.blankHead}>
          <p className={styles.typed}>{room.contact.fileNo}</p>
          <p className={styles.typed}>{room.contact.client}</p>
          <span aria-hidden="true" className={styles.stamp}>still open</span>
        </div>
        <h2 className={styles.h2}>{n.contact.title}</h2>
        <p>{n.contact.intro}</p>
        <BriefForm />
      </div>
    </div>
  ) : (
    <div className={styles.contactPhone}>
      <div>
        <h2 className={styles.h2}>{n.contact.title}</h2>
        <p>{n.contact.intro}</p>
      </div>
      <div className={ink.phoneFrame}>
        <span aria-hidden="true" className={ink.phoneTop} />
        <BriefForm />
      </div>
    </div>
  );
}

/** The office scene stays, unless the opening is already his whole room. */
function Play() {
  if (usePick("hero") === 0) return null;
  return (
    <Section id="play" intro={n.play.intro} title={n.play.title}>
      <Playground office="/media/novel/office.webp" />
    </Section>
  );
}

/** The runner stays off the opening, so he never stands on the main button. */
function Runner() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (on) return;
    const check = () => { if (window.scrollY > window.innerHeight * 0.6) setOn(true); };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [on]);
  return on ? <ComicGuy beats={n.beats} bonks={n.bonks} contentWidth={1160} drag={n.drag} frames={novelFrames} hideOn={HIDE_ON} sound /> : null;
}

export function RoomSite() {
  // this look is night only: hold the shared ink pieces in dark while the page is open
  useEffect(() => {
    const d = document.documentElement.dataset;
    const was = { novelMode: d.novelMode, novelStyle: d.novelStyle, novelTheme: d.novelTheme };
    Object.assign(d, { novelMode: "dark", novelStyle: "room", novelTheme: "ink" });
    return () => {
      for (const [k, v] of Object.entries(was)) {
        if (v === undefined) delete d[k];
        else d[k] = v;
      }
    };
  }, []);

  return (
    <PicksProvider>
      <div className={`${ink.root} ${styles.room}`} id="top">
        <header className={styles.bar}>
          <a className={styles.brand} href="#top" onClick={() => play("click")}>
            <img alt="" height="40" src="/media/novel/logo-avatar.webp" width="40" />
            {n.name}
          </a>
          <div>
            <MyPicks />
            <SoundButton />
            <a className={styles.btn} href="#contact" onClick={() => play("pop")}>Hire the guy</a>
          </div>
        </header>

        <main>
          <section aria-label="Opening" data-section="hero">
            <OptionBar section="hero" />
            <Hero />
          </section>

          <section className={styles.section} data-section="stats" id="stats">
            <OptionBar section="stats" />
            <Head title={n.stats.title} />
            <Achievements />
            <p className={styles.fine}>{n.stats.footnote}</p>
          </section>

          <section className={styles.wide} data-section="cases" id="cases">
            <OptionBar section="cases" />
            <Head title={n.cases.title} />
            <Cases />
          </section>

          <Section id="platforms" intro={n.platforms.note} title={n.platforms.title}>
            <Platforms />
          </Section>

          <section className={styles.wide} data-section="story" id="story">
            <OptionBar section="story" />
            <Head intro={n.story.intro} title={room.story.title} />
            <Process />
          </section>

          <section className={styles.section} data-section="award" id="award">
            <div className={styles.award}>
              <Head intro={n.award.body} title={n.award.title} />
              <Award art="/media/novel/trophy.webp" />
            </div>
          </section>

          <section className={styles.wide} data-section="about" id="about">
            <OptionBar section="about" />
            <About />
          </section>

          <Section id="bag" intro={n.bag.intro} title={n.bag.title}><Bag /></Section>
          <Section id="laptop" intro={n.laptop.intro} title={n.laptop.title}><Laptop /></Section>
          <Section id="photos" intro={n.photos.intro} title={n.photos.title}><Photos /></Section>
          <Play />
          <Section id="github" intro={n.github.intro} title={n.github.title}>
            <GitHubLog />
            <LinksFolder />
          </Section>

          <section className={styles.wide} data-section="contact" id="contact">
            <OptionBar section="contact" />
            <Contact />
          </section>
        </main>

        <Dock />
        <ScrollFx />
        <Runner />
        <ComicDefs />
      </div>
    </PicksProvider>
  );
}
