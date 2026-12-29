import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { IdentityHero } from "@/components/identity/IdentityHero";
import { WorkIndex } from "@/components/identity/WorkIndex";
import { identityPreview } from "@/data/identity-preview";
import { portfolio } from "@/data/portfolio";
import styles from "./identity.module.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Identity Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function IdentityPreviewPage() {
  const { artwork, work, tokens } = identityPreview;

  return (
    <div className={`${styles.root} ${archivo.variable}`}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/preview/identity">
          {portfolio.person.name}
        </Link>
        <nav aria-label="Identity preview" className={styles.nav}>
          <a href="#work">{work.title}</a>
          <a href="#system">{tokens.title}</a>
          <Link href="/">{identityPreview.backLink}</Link>
        </nav>
      </header>

      <main>
        <IdentityHero />

        <figure className={styles.artwork}>
          <div className={styles.artworkStage}>
            <Image
              alt={artwork.alt}
              className={styles.artworkImage}
              fill
              priority
              sizes="(min-width: 1280px) 1240px, 100vw"
              src={artwork.src}
            />
            <span className={styles.artworkCallout} aria-hidden="true">
              <span className={styles.calloutDot} />
              <span className={styles.calloutLine} />
              <span className={styles.calloutText}>{artwork.note}</span>
            </span>
          </div>
          <figcaption>{artwork.caption}</figcaption>
        </figure>

        <section className={styles.section} id="work" aria-labelledby="identity-work-title">
          <div className={styles.sectionHead}>
            <h2 id="identity-work-title">{work.title}</h2>
            <p>{work.intro}</p>
          </div>
          <WorkIndex
            hrefFor={(project) => `/preview/ink/work/${project.id}`}
            openLabel={work.openLabel}
            projects={portfolio.projects}
          />
        </section>

        <section className={styles.section} id="system" aria-labelledby="identity-system-title">
          <div className={styles.sectionHead}>
            <h2 id="identity-system-title">{tokens.title}</h2>
            <p>{tokens.intro}</p>
          </div>

          <ul className={styles.palette}>
            {tokens.palette.map((token) => (
              <li key={token.name}>
                <span className={styles.swatch} style={{ background: token.value }} />
                <strong>{token.name}</strong>
                <span className={styles.swatchValue}>{token.value}</span>
                <span className={styles.swatchUse}>{token.use}</span>
              </li>
            ))}
          </ul>

          <dl className={styles.typeScale}>
            {tokens.type.map((item) => (
              <div key={item.name} className={styles.typeRow}>
                <dt>
                  <strong>{item.name}</strong>
                  <span>{item.spec}</span>
                </dt>
                <dd className={styles[`type_${item.className}`]}>{item.sample}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>{identityPreview.footerNote}</span>
        <Link href="/">{identityPreview.backLink}</Link>
      </footer>
    </div>
  );
}
