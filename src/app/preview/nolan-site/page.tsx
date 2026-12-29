import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { NolanSite } from "@/components/nolan/NolanSite";
import styles from "@/components/nolan/nolanSite.module.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wide", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-tc", display: "swap" });

export const metadata: Metadata = {
  title: "Nolan Mood Full Site | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function NolanSitePage() {
  return (
    <div className={`${styles.root} ${archivo.variable} ${plex.variable}`}>
      <NolanSite />
    </div>
  );
}
