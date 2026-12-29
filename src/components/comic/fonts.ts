import { Anton, Courier_Prime, Kalam, Permanent_Marker } from "next/font/google";

const marker = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--font-marker", display: "swap" });
const body = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });
const poster = Anton({ subsets: ["latin"], weight: "400", variable: "--font-poster", display: "swap" });
const type = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-type", display: "swap" });

/** Font variables shared by both comic previews. */
export const comicFonts = `${marker.variable} ${body.variable} ${poster.variable} ${type.variable}`;
