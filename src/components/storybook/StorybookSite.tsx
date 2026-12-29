/* eslint-disable @next/next/no-img-element */
import { storybookSite as site } from "@/data/storybook-preview";
import styles from "./storybookSite.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.brand}>Khaled</span>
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

function Heading({ chapter, title, id }: { chapter?: string; title: string; id: string }) {
  return (
    <div className={styles.heading}>
      {chapter && <p className={styles.chapter}>{chapter}</p>}
      <h2 className={styles.h2} id={id}>
        {title}
      </h2>
    </div>
  );
}

function Hero() {
  const { hero } = site;
  return (
    <section className={styles.spread}>
      <div className={`${styles.panel} ${styles.heroTitle}`}>
        <p className={styles.chapter}>{hero.chapter}</p>
        <h1 className={styles.h1}>{hero.title}</h1>
      </div>
      <div className={`${styles.panel} ${styles.heroTale}`}>
        <p className={styles.tale}>
          <span aria-hidden="true" className={styles.dropCap}>
            {hero.dropCap}
          </span>
          <span className="sr-only">{hero.dropCap}</span>
          {hero.tale}
        </p>
      </div>
      <div className={`${styles.panel} ${styles.panelDark} ${styles.heroAside}`}>
        <p className={styles.caption}>{hero.aside}</p>
        <a className={styles.link} href={hero.cta.href}>
          {hero.cta.label}
        </a>
      </div>
    </section>
  );
}

function Contracts() {
  const { contracts } = site;
  return (
    <section aria-labelledby="contracts-title" className={styles.section} id="contracts">
      <Heading chapter={contracts.chapter} id="contracts-title" title={contracts.title} />
      <p className={styles.intro}>{contracts.intro}</p>
      <ul className={styles.board}>
        {contracts.items.map((p, i) => (
          <li className={styles.notice} key={p.id} style={{ ["--tilt" as string]: `${[-1.6, 1.2, -0.6, 1.8, -1.2, 0.8][i % 6]}deg` }}>
            <span aria-hidden="true" className={styles.pin} />
            <div className={styles.sketch}>
              <img alt={p.media.alt} loading="lazy" src={p.media.src} />
            </div>
            <h3 className={styles.h3}>{p.title}</h3>
            <dl className={styles.terms}>
              {p.client && (
                <div>
                  <dt>{contracts.postedBy}</dt>
                  <dd>{p.client}</dd>
                </div>
              )}
              <div>
                <dt>{contracts.role}</dt>
                <dd>{p.role}</dd>
              </div>
              <div>
                <dt>{contracts.when}</dt>
                <dd>{p.period}</dd>
              </div>
            </dl>
            <details className={styles.details}>
              <summary>{contracts.more}</summary>
              <p>{p.brief}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Way() {
  const { way } = site;
  return (
    <section aria-labelledby="way-title" className={styles.section} id="way">
      <Heading chapter={way.chapter} id="way-title" title={way.title} />
      <ol className={styles.strip}>
        {way.steps.map((step, i) => (
          <li className={`${styles.panel} ${i === way.steps.length - 1 ? styles.panelDark : ""}`} key={step.title}>
            <span className={styles.stepNo}>{["I", "II", "III", "IV", "V"][i]}</span>
            <h3 className={styles.h3}>{step.title}</h3>
            <p className={styles.caption}>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Trophy() {
  const { trophy } = site;
  return (
    <section aria-labelledby="trophy-title" className={styles.section}>
      <div className={`${styles.panel} ${styles.panelDark} ${styles.trophy}`}>
        <div>
          <p className={styles.chapter}>{trophy.chapter}</p>
          <h2 className={styles.h2} id="trophy-title">
            {trophy.title}
          </h2>
          <p className={styles.caption}>{trophy.body}</p>
        </div>
        <ul className={styles.medals}>
          {trophy.images.map((src) => (
            <li key={src}>
              <img alt={trophy.imageAlt} loading="lazy" src={src} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Allies() {
  const { allies } = site;
  return (
    <section aria-labelledby="allies-title" className={styles.section}>
      <Heading id="allies-title" title={allies.title} />
      <p className={styles.intro}>{allies.intro}</p>
      <ul className={styles.seals}>
        {allies.logos.map((logo) => (
          <li key={logo.name}>{logo.assetPath ? <img alt={logo.name} loading="lazy" src={logo.assetPath} /> : logo.display}</li>
        ))}
      </ul>
    </section>
  );
}

function Inventory() {
  const { inventory } = site;
  return (
    <section aria-labelledby="inv-title" className={styles.section} id="inventory">
      <Heading chapter={inventory.chapter} id="inv-title" title={inventory.title} />
      <p className={styles.intro}>{inventory.intro}</p>
      <div className={styles.satchels}>
        {inventory.categories.map((cat) => (
          <div className={styles.satchel} key={cat.title}>
            <h3 className={styles.h3}>{cat.title}</h3>
            <ul className={styles.slots}>
              {cat.tools.map((tool) => (
                <li key={tool.name}>
                  {tool.iconPath ? <img alt="" src={tool.iconPath} /> : <span aria-hidden="true">{tool.icon}</span>}
                  <span className={styles.slotName}>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Bard() {
  const { bard } = site;
  return (
    <section aria-labelledby="bard-title" className={styles.section}>
      <div className={styles.bard}>
        <figure className={`${styles.panel} ${styles.portrait}`}>
          <img alt={bard.portraitAlt} loading="lazy" src={bard.portrait} />
        </figure>
        <div>
          <Heading chapter={bard.chapter} id="bard-title" title={bard.title} />
          {bard.body.map((para) => (
            <p className={styles.bardText} key={para}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { contact } = site;
  return (
    <section aria-labelledby="contact-title" className={styles.section} id="contact">
      <div className={styles.letter}>
        <p className={styles.chapter}>{contact.chapter}</p>
        <h2 className={styles.h2} id="contact-title">
          {contact.title}
        </h2>
        <p className={styles.caption}>{contact.body}</p>
        <a className={styles.email} href={contact.href}>
          {contact.email}
        </a>
        <span aria-hidden="true" className={styles.seal}>
          K
        </span>
      </div>
      <p className={styles.end}>{contact.end}</p>
    </section>
  );
}

export function StorybookSite() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Contracts />
        <Way />
        <Trophy />
        <Allies />
        <Inventory />
        <Bard />
        <Contact />
      </main>
      <svg aria-hidden="true" className={styles.defs} focusable="false">
        <filter id="rough-ink">
          <feTurbulence baseFrequency="0.035" numOctaves="2" seed="7" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </svg>
    </>
  );
}
