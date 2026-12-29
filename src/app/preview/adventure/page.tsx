import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { AdventureHero } from "@/components/adventure/AdventureHero";
import { LocalClock, SoundToggle } from "@/components/adventure/HeroChrome";
import { portfolio } from "@/data/portfolio";
import styles from "./adventure.module.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Adventure Hero Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function AdventurePreviewPage() {
  return (
    <div className={`${styles.root} ${archivo.variable}`}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/preview/adventure">
          {portfolio.person.name}
        </Link>
        <div className={styles.headerTools}>
          <LocalClock />
          <SoundToggle />
        </div>
      </header>
      <main>
        <AdventureHero />
      </main>
    </div>
  );
}
