import type { Metadata } from "next";
import { Bagel_Fat_One, Courier_Prime, Gaegu } from "next/font/google";
import { DoodleLab } from "@/components/doodle-lab/DoodleLab";

const hand = Gaegu({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-hand", display: "swap" });
const fat = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-fat", display: "swap" });
const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-type", display: "swap" });

export const metadata: Metadata = {
  title: "Character Lab | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function DoodleLabPage() {
  return (
    <div className={`${hand.variable} ${fat.variable} ${type.variable}`}>
      <DoodleLab />
    </div>
  );
}
