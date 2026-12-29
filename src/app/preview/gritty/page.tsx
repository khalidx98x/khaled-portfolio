import type { Metadata } from "next";
import { ComicSite } from "@/components/comic/ComicSite";
import { comicFonts } from "@/components/comic/fonts";
import type { ComicFrames } from "@/data/comic-preview";

export const metadata: Metadata = {
  title: "Gritty Comic Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

const F = "/media/comic/gritty/frames/";
/** unit = standing height in px on the sheet each frame was cut from. */
const RUN = 600;
const POSES = 375;

const frames: ComicFrames = {
  run: [
    { src: `${F}run-1.webp`, w: 393, h: 568, unit: RUN },
    { src: `${F}run-2.webp`, w: 231, h: 493, unit: RUN },
    { src: `${F}run-3.webp`, w: 297, h: 597, unit: RUN },
    { src: `${F}run-4.webp`, w: 359, h: 553, unit: RUN }
  ],
  poses: {
    idle: { src: `${F}p-1.webp`, w: 154, h: 392, unit: POSES },
    skid: { src: `${F}p-2.webp`, w: 286, h: 323, unit: POSES },
    // no separate wave was drawn for this style: the arms-up cheer is his hello
    wave: { src: `${F}p-3.webp`, w: 230, h: 364, unit: POSES },
    jump: { src: `${F}p-3.webp`, w: 230, h: 364, unit: POSES },
    land: { src: `${F}p-4.webp`, w: 313, h: 280, unit: POSES },
    think: { src: `${F}think-1.webp`, w: 155, h: 321, unit: POSES },
    point: { src: `${F}p-8.webp`, w: 211, h: 344, unit: POSES },
    shrug: { src: `${F}p-9.webp`, w: 243, h: 349, unit: POSES },
    surprise: { src: `${F}surp-1.webp`, w: 234, h: 366, unit: POSES }
  }
};

const A = "/media/comic/gritty/";

export default function GrittyPreviewPage() {
  return (
    <div className={comicFonts}>
      <ComicSite
        art={{
          hero: `${A}hero.webp`,
          heroAlt: "He strides forward in front of a big red brush stripe, ink splatter flying",
          panels: {
            work: `${A}work.webp`,
            process: `${A}process.webp`,
            award: `${A}award.webp`,
            tools: `${A}tools.webp`,
            about: `${A}about.webp`,
            contact: `${A}contact.webp`
          }
        }}
        frames={frames}
        theme="gritty"
      />
    </div>
  );
}
