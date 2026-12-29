import type { Metadata } from "next";
import { Archivo, Young_Serif } from "next/font/google";
import { WalkSite } from "@/components/walk/WalkSite";

const head = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-walk-head", display: "swap" });
const body = Archivo({ subsets: ["latin"], variable: "--font-walk-body", display: "swap" });

export const metadata: Metadata = {
  title: "The Long Walk Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function WalkPreviewPage() {
  return (
    <div className={`${head.variable} ${body.variable}`}>
      <WalkSite />
    </div>
  );
}
