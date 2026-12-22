import type { ComicFrames } from "@/data/comic-preview";

/** The drawn character, shared by the novel home and the case pages. */
const F = "/media/novel/frames/";
/** unit = his standing height, in px, on the sheet each frame was cut from (so every frame shows him the same size). */
const RUN = 690;
const BIG = 715;
const SMALL = 370;
const MID = 475;

export const novelFrames: ComicFrames = {
  run: [
    { src: `${F}run-1.webp`, w: 363, h: 681, unit: RUN },
    { src: `${F}run-2.webp`, w: 312, h: 634, unit: RUN },
    { src: `${F}run-3.webp`, w: 290, h: 686, unit: RUN },
    { src: `${F}run-4.webp`, w: 355, h: 659, unit: RUN }
  ],
  poses: {
    idle: { src: `${F}idle.webp`, w: 265, h: 713, unit: BIG },
    wave: { src: `${F}g-wave.webp`, w: 283, h: 713, unit: BIG },
    point: { src: `${F}point.webp`, w: 151, h: 369, unit: SMALL },
    shrug: { src: `${F}shrug.webp`, w: 233, h: 371, unit: SMALL },
    think: { src: `${F}think.webp`, w: 146, h: 369, unit: SMALL },
    skid: { src: `${F}skid.webp`, w: 326, h: 344, unit: SMALL },
    jump: { src: `${F}jump.webp`, w: 261, h: 365, unit: SMALL },
    land: { src: `${F}land.webp`, w: 327, h: 326, unit: SMALL },
    surprise: { src: `${F}surprise.webp`, w: 218, h: 316, unit: SMALL },
    // bonk reactions
    dizzy: { src: `${F}dizzy.webp`, w: 315, h: 726, unit: BIG },
    fall: { src: `${F}fall.webp`, w: 371, h: 336, unit: MID },
    laugh: { src: `${F}laugh.webp`, w: 168, h: 362, unit: MID },
    rub: { src: `${F}rub.webp`, w: 209, h: 475, unit: MID }
  },
  // he wears glasses now and then
  glasses: {
    idle: { src: `${F}g-idle.webp`, w: 147, h: 375, unit: SMALL },
    think: { src: `${F}g-think.webp`, w: 142, h: 376, unit: SMALL },
    wave: { src: `${F}g-wave.webp`, w: 283, h: 713, unit: BIG }
  }
};

