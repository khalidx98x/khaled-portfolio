import Image from "next/image";
import type { ReactNode } from "react";
import { sitePreview } from "@/data/site-preview";
import styles from "@/app/preview/site/site.module.css";
import { CopyEmail } from "./CopyEmail";
import { PortraitSticker } from "./PortraitSticker";
import { Sticker } from "./Sticker";
import { WorkCard } from "./WorkCard";

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className={styles.section} id={id}>
      <h2 className={styles.sectionTitle} id={`${id}-title`}>
        {title}
      </h2>
      {intro && <p className={styles.sectionIntro}>{intro}</p>}
      {children}
    </section>
  );
}

export function Hero() {
  const { hero } = sitePreview;
  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.heroText}>
        <h1 className={styles.greeting} id="hero-title">
          {hero.greeting}
        </h1>
        {hero.intro.map((paragraph, index) => (
          <p className={styles.intro} key={index}>
            {paragraph.map((part, partIndex) => (
              <span key={partIndex}>
                {part.text}
                {"sticker" in part && part.sticker && (
                  <Sticker className={styles.inline} label={part.stickerLabel} name={part.sticker} tilt={partIndex % 2 ? 8 : -8} />
                )}
              </span>
            ))}
          </p>
        ))}
        <div className={styles.heroActions}>
          <a className={styles.button} href="#contact">
            {hero.cta}
          </a>
          <span className={styles.status}>
            <span aria-hidden="true" className={styles.statusDot} />
            {hero.status}
          </span>
        </div>
      </div>
      <PortraitSticker />
    </section>
  );
}

export function Work() {
  const { work } = sitePreview;
  return (
    <Section id="work" intro={work.intro} title={work.title}>
      <ol className={styles.cards}>
        {work.projects.map((project, index) => (
          <WorkCard index={index} key={project.id} project={project} />
        ))}
      </ol>
    </Section>
  );
}

export function Companies() {
  const { companies } = sitePreview;
  return (
    <Section id="companies" title={companies.title}>
      <ul className={styles.logos}>
        {companies.names.map((name) => (
          <li className={styles.wordmark} key={name}>
            {name}
          </li>
        ))}
        {companies.logos.map((logo) => (
          <li className={styles.logo} key={logo.src}>
            <Image alt={logo.alt} height={40} src={logo.src} width={120} />
          </li>
        ))}
        <li className={styles.openSlot}>
          <a href="#contact">{companies.openSlot}</a>
        </li>
      </ul>
      <p className={styles.fineNote}>{companies.logoNote}</p>
    </Section>
  );
}

export function Playground() {
  const { playground } = sitePreview;
  return (
    <Section id="playground" title={playground.title}>
      <div className={styles.game}>
        <div aria-hidden="true" className={styles.gameScreen}>
          <span className={styles.gameWindow}>
            <span />
            <span />
            <span />
          </span>
          <Sticker className={styles.gameTool} name="wrench" tilt={-14} />
          <Sticker className={styles.gameTool} name="pencil" tilt={6} />
          <Sticker className={styles.gameTool} name="potion" tilt={10} />
        </div>
        <div className={styles.gameText}>
          <h3 className={styles.cardTitle}>{playground.gameTitle}</h3>
          <p>{playground.gameBody}</p>
          <span className={styles.badge}>{playground.status}</span>
        </div>
      </div>
    </Section>
  );
}

export function KindWords() {
  const { kindWords } = sitePreview;
  return (
    <Section id="kind-words" title={kindWords.title}>
      <p className={styles.emptyQuote}>{kindWords.empty}</p>
    </Section>
  );
}

export function Contact() {
  const { contact } = sitePreview;
  return (
    <section aria-labelledby="contact-title" className={styles.contact} id="contact">
      <div>
        <h2 className={styles.contactTitle} id="contact-title">
          {contact.title}
        </h2>
        <p className={styles.contactBody}>{contact.body}</p>
        <CopyEmail />
      </div>
      <div className={styles.contactPortrait}>
        <Image alt={contact.portraitAlt} height={844} src={contact.portraitSrc} width={600} />
        <Sticker className={styles.contactSeal} name="seal" tilt={14} />
      </div>
    </section>
  );
}
