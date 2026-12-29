/**
 * Copy and art manifest for the character lab (/preview/doodle-lab).
 * A working board: the character, his motion, the style options and the brand voice.
 */

/** One drawn frame, cut from a Gemini sheet. `set` decides its scale so every sheet matches. */
export type FrameSet = "pose" | "run" | "sheet";
export type FrameName =
  | "idle" | "idleFront" | "run1" | "run2" | "run3"
  | "skid" | "jump" | "land" | "wave" | "think" | "point" | "shrug" | "surprise";

const F = "/media/beanie/frames/";

export const beanieFrames: Record<FrameName, { src: string; w: number; h: number; set: FrameSet }> = {
  idle: { src: `${F}sheet-2.webp`, w: 213, h: 653, set: "sheet" },
  idleFront: { src: `${F}sheet-1.webp`, w: 280, h: 709, set: "sheet" },
  run1: { src: `${F}run-1.webp`, w: 401, h: 601, set: "run" },
  run2: { src: `${F}run-2.webp`, w: 221, h: 543, set: "run" },
  run3: { src: `${F}run-3.webp`, w: 292, h: 631, set: "run" },
  skid: { src: `${F}pose-1.webp`, w: 332, h: 312, set: "pose" },
  jump: { src: `${F}pose-2.webp`, w: 225, h: 345, set: "pose" },
  land: { src: `${F}pose-3.webp`, w: 326, h: 266, set: "pose" },
  wave: { src: `${F}pose-4.webp`, w: 183, h: 339, set: "pose" },
  think: { src: `${F}pose-5.webp`, w: 154, h: 325, set: "pose" },
  point: { src: `${F}pose-6.webp`, w: 215, h: 325, set: "pose" },
  shrug: { src: `${F}pose-7.webp`, w: 227, h: 326, set: "pose" },
  surprise: { src: `${F}pose-8.webp`, w: 215, h: 330, set: "pose" }
};

/** Pixels of source art per "standing height" in each sheet (measured from beanie width). */
export const beanieSetScale: Record<FrameSet, number> = { pose: 1, run: 0.68, sheet: 0.59 };

export const doodleLab = {
  title: "Meet the kid in the beanie",
  intro:
    "An original character, drawn in the ink-and-screentone look from your references. He's not you, but he borrowed your mustache, short beard and swept-up hair. Below: him moving, him in other styles, and how the site talks.",

  sheetTitle: "Model sheet",
  sheet: { src: "/media/beanie/all/sheet-ink-beard.webp", alt: "Model sheet: the beanie kid from the front, three-quarter, side and back, plus four expressions" },

  stageTitle: "Him, moving",
  stageIntro: "Drawn frames, played on twos. Hit a button, or click him. Leave him alone and he gets bored.",
  actions: [
    { id: "run", label: "run across" },
    { id: "jump", label: "jump" },
    { id: "wave", label: "wave" },
    { id: "think", label: "think" },
    { id: "point", label: "point" },
    { id: "shrug", label: "shrug" },
    { id: "surprise", label: "surprise" }
  ] as const,

  stylesTitle: "Same kid, other styles",
  stylesIntro: "The same design in very different hands. Pick one and every frame gets redrawn in it. (The first five have the current face. The rest are older versions of it.)",
  styles: [
    { id: "ink", name: "Ink & screentone", src: "/media/beanie/all/sheet-ink-v5.webp", note: "Manga blacks, dot tone. The current design, animated above." },
    { id: "novel", name: "Graphic-novel (lanky)", src: "/media/beanie/all/sheet-lanky.webp", note: "Realistic tall build, scratchy ink, painterly sunset colour. Matches your last references." },
    { id: "scene", name: "Graphic-novel scene", src: "/media/beanie/all/scene-workshop.webp", note: "Same style as a full illustration: golden hour in a workshop." },
    { id: "redstripe", name: "Gritty + red stripe", src: "/media/beanie/all/sheet-redstripe.webp", note: "Black hoodie, ecru jeans, one signal red. Brush splatter over comic colour." },
    { id: "gritty", name: "Gritty comic", src: "/media/beanie/all/sheet-gritty-v4.webp", note: "Scratchy ink, halftone, rust and orange paint. Light skin, short beard." },
    { id: "pen", name: "Raw pen sketch", src: "/media/beanie/all/sheet-pen.webp", note: "Fast black pen, scribbled fills, nothing cleaned up." },
    { id: "grey", name: "Grey-tone cartoon", src: "/media/beanie/all/sheet-grey.webp", note: "Loose line, flat greys, one yellow accent." },
    { id: "sticker", name: "Flat sticker", src: "/media/beanie/all/sheet-sticker.webp", note: "Bold shapes, white cut edge, a pink block behind." },
    { id: "marker", name: "Sketchbook marker", src: "/media/beanie/all/sheet-marker.webp", note: "Hatching, red pencil underdrawing, orange blocks." },
    { id: "riso", name: "Riso two-ink", src: "/media/beanie/all/sheet-riso.webp", note: "Blue and yellow, slightly out of register." },
    { id: "brush", name: "Brush & red stripe", src: "/media/beanie/all/sheet-brush.webp", note: "Dry brush, ink splatter, one red band." }
  ],

  archiveTitle: "Every drawing so far",
  archiveIntro: "Nothing thrown away. Oldest first, so you can see how he changed.",
  /** Every generated sheet, in the order it was made. Newest at the end. */
  archive: [
    { src: "/media/beanie/all/sheet-ink.webp", label: "1. First ink sheet, no beard" },
    { src: "/media/beanie/all/sheet-marker.webp", label: "2. Sketchbook marker" },
    { src: "/media/beanie/all/sheet-riso.webp", label: "3. Riso two-ink" },
    { src: "/media/beanie/all/sheet-brush.webp", label: "4. Brush and red stripe" },
    { src: "/media/beanie/all/run-nobeard.webp", label: "5. First run try (poses came out too alike)" },
    { src: "/media/beanie/all/sheet-ink-beard.webp", label: "6. Faded beard" },
    { src: "/media/beanie/all/run-a.webp", label: "7. Run cycle, used in the animation" },
    { src: "/media/beanie/all/poses-a.webp", label: "8. Action poses, used in the animation" },
    { src: "/media/beanie/all/sheet-gritty.webp", label: "9. Gritty comic, mustache (skin too dark)" },
    { src: "/media/beanie/all/sheet-pen.webp", label: "10. Raw pen sketch, mustache" },
    { src: "/media/beanie/all/sheet-grey.webp", label: "11. Grey-tone cartoon, mustache" },
    { src: "/media/beanie/all/sheet-sticker.webp", label: "12. Flat sticker, mustache (skin too dark)" },
    { src: "/media/beanie/all/sheet-ink-v3.webp", label: "13. Full beard, chin point (too long)" },
    { src: "/media/beanie/all/sheet-gritty-v3.webp", label: "14. Gritty, light skin (beard too long)" },
    { src: "/media/beanie/all/sheet-ink-v4.webp", label: "15. Short trimmed beard, short hair" },
    { src: "/media/beanie/all/sheet-gritty-v4.webp", label: "16. Gritty, light skin, short beard" },
    { src: "/media/beanie/all/sheet-ink-v5.webp", label: "17. More hair showing (current design)" },
    { src: "/media/beanie/all/run-b.webp", label: "18. Run cycle on the current design (last frame: beanie flies off)" },
    { src: "/media/beanie/all/poses-b.webp", label: "19. Action poses on the current design" },
    { src: "/media/beanie/all/sheet-redstripe.webp", label: "20. Gritty + red stripe: black hoodie, ecru jeans" },
    { src: "/media/beanie/all/sheet-novel.webp", label: "21. Graphic-novel colour try (kept cartoon proportions)" },
    { src: "/media/beanie/all/scene-workshop.webp", label: "22. Scene: golden hour in the workshop (graphic-novel style)" },
    { src: "/media/beanie/all/sheet-lanky.webp", label: "23. Graphic-novel build: lanky, realistic (beanie missing in places, beard a bit long)" }
  ],

  voiceTitle: "How the site talks",
  voiceIntro:
    "Borrowed attitude, not words: the cheek of a fourth-wall-breaking comic, the bounce of a Flash platformer, the deadpan of a stick-figure adventure.",
  voiceRules: [
    { rule: "Talk to the reader", body: "Break the fourth wall. Yes, you, scrolling." },
    { rule: "Short. Then a beat.", body: "Punchy line, then a deadpan pause. The pause is the joke." },
    { rule: "Two voices", body: "The designer (fussy) and the builder (impatient) argue in caption boxes." },
    { rule: "Sounds do the verbs", body: "SKRRT for a stop, FWIP for a page turn, BONK for a mistake." },
    { rule: "Self-aware, never mean", body: "Jokes land on him, never on clients or teammates." },
    { rule: "Facts stay facts", body: "The jokes wrap the real work. They never invent it." }
  ],
  /** Sample section lines in the voice. Drafts for review, not final copy. */
  voiceSamples: [
    { where: "work", line: "Stuff I shipped. Scroll slower, I worked hard on this." },
    { where: "process", line: "Yes, there's a process. No, it's not just vibes." },
    { where: "award", line: "We won a thing. \"We\" is doing a lot of work in that sentence. Still proud." },
    { where: "contact", line: "You scrolled all the way down. Respect. Say hi." }
  ],

  voicesTitle: "Caption boxes",
  voices: [
    { who: "designer", line: "Can we move that 2px to the left?" },
    { who: "builder", line: "It's already shipped." },
    { who: "designer", line: "...it looks great." }
  ],
  sfxTitle: "Sound effects",
  sfx: ["FWIP!", "SKRRT", "BONK", "SHIP IT!"],

  effectsTitle: "Effects kit",
  effectsIntro: "Hand-drawn marks that ride along with him. Stepped, so they read as drawings.",
  effects: ["speed lines", "impact", "dust", "zaps", "sparkles", "smear"],

  motionTitle: "Motion rules",
  motion: [
    { rule: "Never fully still", body: "He breathes, the line boils, and if you wait he fidgets." },
    { rule: "Momentum", body: "He speeds up into a sprint and skids to a stop. Nothing starts or stops dead." },
    { rule: "On twos", body: "Each drawing holds two frames, so it jitters like a flipbook." },
    { rule: "Squash and stretch", body: "Crouch before a jump, stretch in the air, squash on landing." },
    { rule: "Deadpan beats", body: "After a big move he holds still and looks at you." }
  ],

  next: "Pick a style (or keep ink), and tell me what to fix in his look. Then he moves onto the real site."
};

export type BeanieAction = (typeof doodleLab.actions)[number]["id"];
