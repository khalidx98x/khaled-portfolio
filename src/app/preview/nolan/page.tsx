import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { NolanHero } from "@/components/nolan/NolanHero";
import { nolanPreview as copy } from "@/data/nolan-preview";
import styles from "@/components/nolan/nolan.module.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wide", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-tc", display: "swap" });

export const metadata: Metadata = {
  title: "Nolan Mood Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function NolanPreviewPage() {
  return (
    <div className={`${styles.root} ${archivo.variable} ${plex.variable}`}>
      <header className={styles.header}>
        <span className={styles.credit}>{copy.credit}</span>
        <a className={styles.cta} href={copy.cta.href}>
          {copy.cta.label}
        </a>
      </header>
      <main>
        <NolanHero />
      </main>
    </div>
  );
}
