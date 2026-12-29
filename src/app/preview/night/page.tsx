import type { Metadata } from "next";
import { Archivo, Federo } from "next/font/google";
import { NightSite } from "@/components/night/NightSite";

const head = Federo({ subsets: ["latin"], weight: "400", variable: "--font-night-head", display: "swap" });
const body = Archivo({ subsets: ["latin"], variable: "--font-night-body", display: "swap" });

export const metadata: Metadata = {
  title: "Night Shift Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function NightPreviewPage() {
  return (
    <div className={`${head.variable} ${body.variable}`}>
      <NightSite />
    </div>
  );
}
