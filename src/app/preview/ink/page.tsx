import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InkHeader } from "@/components/preview/InkHeader";
import { InkLab } from "@/components/preview/InkLab";
import { InkReveal } from "@/components/preview/InkReveal";
import { inkPreview } from "@/data/ink-preview";
import { portfolio } from "@/data/portfolio";
import styles from "./ink.module.css";

export const metadata: Metadata = {
  title: "Ink Direction Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function InkDirectionPreview() {
  const { projects, footer } = portfolio;

  return (
    <div className={styles.root} id="top">
      <InkHeader />
      <main>
        <section className={styles.introSection} aria-labelledby="ink-intro-title">
          <InkReveal className={styles.masthead}>
            <p className={styles.eyebrow}>{inkPreview.title}</p>
            <h1 id="ink-intro-title">{portfolio.person.name}</h1>
            <p className={styles.mastheadRole}>{portfolio.person.role}</p>
          </InkReveal>
          <InkReveal>
            <figure className={styles.artFigure}>
              <div className={styles.artStage}>
                <Image
                  alt="Original ink illustration of paths, people, and interface panels at an event"
                  className={styles.artImage}
                  fill
                  priority
                  sizes="(min-width: 1200px) 1120px, 100vw"
                  src="/media/preview/ink-event-ops.jpg"
                />
                <div className={styles.artCopy}>
                  <span className={styles.artIndex}>FIELD NOTE / 01</span>
                  <h2>{inkPreview.heroStatement}</h2>
                  <span className={styles.artMark} aria-hidden="true" />
                </div>
              </div>
              <figcaption>{inkPreview.heroCaption}</figcaption>
            </figure>
          </InkReveal>
        </section>

        <section className={styles.workSection} id="work" aria-labelledby="ink-work-title">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionIndex}>01 / Work</span>
            <InkReveal>
              <h2 id="ink-work-title">{inkPreview.workTitle}</h2>
              <p>{inkPreview.workIntro}</p>
            </InkReveal>
          </div>
          <ol className={styles.projectList}>
            {projects.map((project, index) => (
              <li key={project.id}>
                <Link className={styles.projectLink} href={`/preview/ink/work/${project.id}`}>
                  <span className={styles.projectNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <div className={styles.projectText}>
                    <h3>{project.title}</h3>
                    <p>{project.role}</p>
                    <span className={styles.projectAction}>Open chapter <span aria-hidden="true">↗</span></span>
                  </div>
                  <div className={styles.projectImage}>
                    <Image
                      alt={project.media.alt}
                      className={styles.projectImageAsset}
                      fill
                      sizes="(min-width: 900px) 340px, 100vw"
                      src={project.media.src}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.labSection} id="lab" aria-labelledby="ink-lab-title">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionIndex}>02 / Explore</span>
            <InkReveal>
              <h2 id="ink-lab-title">{inkPreview.labTitle}</h2>
              <p>{inkPreview.labIntro}</p>
              <p className={styles.labDisclaimer}>{inkPreview.labDisclaimer}</p>
            </InkReveal>
          </div>
          <InkReveal className={styles.labWrap}><InkLab /></InkReveal>
        </section>

        <section className={styles.aboutSection} id="about" aria-labelledby="ink-about-title">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionIndex}>03 / About</span>
            <InkReveal><h2 id="ink-about-title">{inkPreview.aboutTitle}</h2></InkReveal>
          </div>
          <div className={styles.aboutGrid}>
            <InkReveal>
              <figure className={styles.portraitFigure}>
                <div className={styles.portraitFrame}>
                  <Image
                    alt="Portrait of Khaled Abdalqader"
                    className={styles.portraitImage}
                    fill
                    sizes="(min-width: 900px) 350px, 100vw"
                    src={footer.portraitPath}
                  />
                </div>
                <figcaption>{footer.location}</figcaption>
              </figure>
            </InkReveal>
            <InkReveal className={styles.aboutText}>
              <p className={styles.aboutLead}>{footer.intro[0]}</p>
              {footer.intro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <a href={`mailto:${footer.email}`}>{footer.email}<span aria-hidden="true">↗</span></a>
            </InkReveal>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div><strong>{portfolio.person.name}</strong><span>{inkPreview.intro}</span></div>
        <Link href="/">Return to current site <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
