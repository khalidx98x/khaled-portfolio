import type { Metadata } from "next";
import { Bagel_Fat_One, Courier_Prime, Gaegu } from "next/font/google";
import { DoodleSite } from "@/components/doodle/DoodleSite";
import styles from "@/components/doodle/doodle.module.css";

const hand = Gaegu({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-hand", display: "swap" });
const fat = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-fat", display: "swap" });
const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-type", display: "swap" });

export const metadata: Metadata = {
  title: "Doodle Journal Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function DoodlePreviewPage() {
  return (
    <div className={`${styles.root} ${hand.variable} ${fat.variable} ${type.variable}`}>
      <DoodleSite />
    </div>
  );
}
