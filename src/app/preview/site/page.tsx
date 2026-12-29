import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { LocalClock, SoundToggle } from "@/components/adventure/HeroChrome";
import { Companies, Contact, Hero, KindWords, Playground, Work } from "@/components/site/Sections";
import { sitePreview } from "@/data/site-preview";
import styles from "./site.module.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Site Mockup | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function SitePreviewPage() {
  return (
    <div className={`${styles.root} ${archivo.variable}`}>
      <header className={styles.header}>
        <a className={styles.brand} href="#top">
          {sitePreview.brand}
        </a>
        <nav aria-label="Main" className={styles.nav}>
          {sitePreview.nav.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.tools}>
          <LocalClock className={styles.clock} />
          <SoundToggle className={styles.soundToggle} />
        </div>
      </header>
      <main className={styles.main} id="top">
        <Hero />
        <Work />
        <Companies />
        <Playground />
        <KindWords />
        <Contact />
      </main>
      <footer className={styles.footer}>
        <p>{sitePreview.mockupNote}</p>
      </footer>
    </div>
  );
}
