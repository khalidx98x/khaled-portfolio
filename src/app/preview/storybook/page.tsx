import type { Metadata } from "next";
import { IM_Fell_English, IM_Fell_English_SC } from "next/font/google";
import { StorybookHero } from "@/components/storybook/StorybookHero";
import styles from "@/components/storybook/storybook.module.css";

const fell = IM_Fell_English({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-fell", display: "swap" });
const fellSc = IM_Fell_English_SC({ subsets: ["latin"], weight: "400", variable: "--font-fell-sc", display: "swap" });

export const metadata: Metadata = {
  title: "Storybook Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function StorybookPreviewPage() {
  return (
    <div className={`${styles.root} ${fell.variable} ${fellSc.variable}`}>
      <main>
        <StorybookHero />
      </main>
    </div>
  );
}
