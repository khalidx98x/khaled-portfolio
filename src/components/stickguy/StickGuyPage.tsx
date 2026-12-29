import { Gochi_Hand } from "next/font/google";
import { StickGuy } from "./StickGuy";
import type { StickGuyLook } from "./engine";
import { stickguyPreview as copy } from "@/data/stickguy-preview";
import styles from "./stickguy.module.css";

const gochi = Gochi_Hand({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" });

export function StickGuyPage({ look }: { look: StickGuyLook }) {
  return (
    <div className={`${styles.root} ${gochi.variable}`}>
      <header className={styles.header}>
        <span className={styles.brand}>{copy.brand}</span>
        <span className={styles.tagline}>{copy.tagline}</span>
        <a className={styles.cta} href={copy.cta.href}>
          {copy.cta.label}
        </a>
      </header>

      <main>
        <section className={styles.hero}>
          <StickGuy
            bubbleClassName={styles.bubble}
            className={styles.stage}
            hint={copy.stage.hint}
            hintClassName={styles.hint}
            keyHint={copy.stage.keyHint}
            label={copy.stage.label}
            dragLines={copy.dragLines}
            lines={copy.lines}
            refuseLines={copy.refuseLines}
            resist={look === "classic" ? copy.resist : 0}
            look={look}
          />
          <div className={styles.copy}>
            <p className={styles.note}>{copy.hero.note}</p>
            <h1 className={styles.title}>
              {copy.hero.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className={styles.body}>{copy.hero.body}</p>
          </div>
        </section>

        <section aria-labelledby="clients-title" className={styles.clients}>
          <h2 className={styles.clientsTitle} id="clients-title">
            {copy.clients.title}
          </h2>
          <ul className={styles.logos}>
            {copy.clients.logos.map((logo) => (
              <li key={logo.name}>
                {logo.assetPath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt={logo.name} src={logo.assetPath} />
                ) : (
                  <span>{logo.display}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
