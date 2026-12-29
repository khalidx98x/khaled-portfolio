/* eslint-disable @next/next/no-img-element */
import { nolanPreview, nolanSite as site } from "@/data/nolan-preview";
import { Timecode } from "./Timecode";
import styles from "./nolanSite.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.credit}>{nolanPreview.credit}</span>
      <nav aria-label="Sections">
        <ul className={styles.nav}>
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.heroTitle}>
        <span>{site.hero.title}</span>
      </h1>
      <div className={styles.heroLines}>
        {site.hero.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className={styles.horizon} aria-hidden="true" />
      <p className={styles.heroFoot}>
        <span>{nolanPreview.reel}</span>
        <Timecode className={styles.tc} />
        <span className={styles.scroll}>{site.hero.scroll}</span>
      </p>
    </section>
  );
}

function Work() {
  const { work } = site;
  return (
    <section aria-labelledby="work-title" className={styles.section} id="work">
      <div className={styles.sectionHead}>
        <h2 className={styles.h2} id="work-title">
          {work.title}
        </h2>
        <p className={styles.lede}>{work.intro}</p>
      </div>
      <ol className={styles.reels}>
        {work.items.map((p, i) => (
          <li className={styles.reel} key={p.id}>
            <div className={styles.frame}>
              <img alt={p.media.alt} loading={i < 2 ? "eager" : "lazy"} src={p.media.src} />
            </div>
            <div className={styles.slate}>
              <h3 className={styles.h3}>{p.title}</h3>
              <p className={styles.brief}>{p.brief}</p>
              <dl className={styles.meta}>
                {p.client && (
                  <div>
                    <dt>{work.clientLabel}</dt>
                    <dd>{p.client}</dd>
                  </div>
                )}
                <div>
                  <dt>{work.roleLabel}</dt>
                  <dd>{p.role}</dd>
                </div>
                <div>
                  <dt>{work.periodLabel}</dt>
                  <dd>{p.period}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Timelines() {
  const { timelines } = site;
  return (
    <section aria-labelledby="tl-title" className={`${styles.section} ${styles.timelines}`} id="timelines">
      <div className={styles.sectionHead}>
        <h2 className={styles.h2} id="tl-title">
          {timelines.title}
        </h2>
        <p className={styles.lede}>{timelines.intro}</p>
      </div>
      <div className={styles.clocks}>
        {timelines.items.map((t, i) => (
          <article className={styles.clock} key={t.clock} style={{ ["--speed" as string]: `${[18, 9, 3][i]}s` }}>
            <div className={styles.track} aria-hidden="true">
              <span />
            </div>
            <h3 className={styles.h3}>{t.clock}</h3>
            <p className={styles.pace}>{t.pace}</p>
            <p className={styles.brief}>{t.body}</p>
            <p className={styles.small}>{t.items}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Award() {
  const { award } = site;
  return (
    <section aria-labelledby="award-title" className={`${styles.section} ${styles.award}`}>
      <h2 className={styles.awardTitle} id="award-title">
        {award.title}
      </h2>
      <p className={styles.lede}>{award.body}</p>
      <ul className={styles.badges}>
        {award.images.map((src) => (
          <li key={src}>
            <img alt={award.imageAlt} loading="lazy" src={src} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  const { about } = site;
  return (
    <section aria-labelledby="about-title" className={`${styles.section} ${styles.about}`}>
      <div className={styles.portrait}>
        <img alt={about.portraitAlt} loading="lazy" src={about.portrait} />
      </div>
      <div>
        <h2 className={styles.h2} id="about-title">
          {about.title}
        </h2>
        {about.body.map((para) => (
          <p className={styles.aboutText} key={para}>
            {para}
          </p>
        ))}
      </div>
    </section>
  );
}

function Credits() {
  const { credits } = site;
  return (
    <section aria-labelledby="credits-title" className={`${styles.section} ${styles.credits}`} id="credits">
      <h2 className={styles.h2} id="credits-title">
        {credits.title}
      </h2>
      <h3 className={styles.creditsLabel}>{credits.clientsLabel}</h3>
      <ul className={styles.logos}>
        {credits.logos.map((logo) => (
          <li key={logo.name}>
            {logo.assetPath ? <img alt={logo.name} loading="lazy" src={logo.assetPath} /> : logo.display}
          </li>
        ))}
      </ul>
      <h3 className={styles.creditsLabel}>{credits.toolsLabel}</h3>
      <div className={styles.toolCols}>
        {credits.tools.map((cat) => (
          <div key={cat.title}>
            <p className={styles.toolRole}>{cat.title}</p>
            <ul>
              {cat.tools.map((tool) => (
                <li key={tool.name}>{tool.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const { contact } = site;
  return (
    <section aria-labelledby="contact-title" className={`${styles.section} ${styles.contact}`} id="contact">
      <h2 className={styles.contactTitle} id="contact-title">
        {contact.title}
      </h2>
      <p className={styles.lede}>{contact.body}</p>
      <a className={styles.email} href={contact.href}>
        {contact.email}
      </a>
      <p className={styles.end}>{contact.end}</p>
    </section>
  );
}

export function NolanSite() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Timelines />
        <Award />
        <About />
        <Credits />
        <Contact />
      </main>
      <div aria-hidden="true" className={styles.grain} />
    </>
  );
}
