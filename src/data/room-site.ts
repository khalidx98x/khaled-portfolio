/**
 * Copy for "After hours" (/preview/room): the ink site with cinematic scenes.
 * Facts are read from novel-site.ts, so a correction there shows up here too.
 * Every main section has several options; Khaled picks one of each.
 * DRAFT: Khaled to review every line.
 */

import { novel } from "@/data/novel-site";

const A = "/media/room/";

export type SectionKey = "hero" | "stats" | "cases" | "story" | "about" | "contact";

/** The options for each section, in the order they are shown. */
export const options: Record<SectionKey, { label: string; items: string[] }> = {
  hero: { label: "Opening", items: ["The dark room", "The red TV", "The bench"] },
  stats: { label: "Achievements", items: ["Cards", "Film credits"] },
  cases: { label: "Case studies", items: ["The wall", "The gallery", "The file", "The screening"] },
  story: { label: "How I work", items: ["Film panels", "One long shot", "The watch"] },
  about: { label: "About me", items: ["The field", "The window", "The real me", "The shadow"] },
  contact: { label: "Contact", items: ["The blank file", "The phone"] }
};

const spot = (id: string) => {
  const s = novel.play.spots.find((x) => x.id === id);
  return { label: s?.label ?? id, text: s?.text ?? "" };
};
const step = (i: number) => novel.about.path[i];
const caseOf = (id: string) => novel.cases.items.find((c) => c.id === id);

export type Spot = { id: string; x: number; y: number; r: number; label: string; text: string; href?: string; go?: string; lamp?: boolean; secret?: boolean };

export const room = {
  nav: [
    { id: "top", label: "Room", img: "/media/novel/icons/play.webp" },
    { id: "cases", label: "Work", img: "/media/novel/icons/work.webp" },
    { id: "story", label: "Process", img: "/media/novel/icons/process.webp" },
    { id: "about", label: "About", img: "/media/novel/icons/about.webp" },
    { id: "contact", label: "Talk", img: "/media/novel/icons/talk.webp" }
  ],

  art: {
    room: `${A}room.webp`,
    tv: `${A}tv.webp`,
    bench: `${A}bench.webp`,
    wall: `${A}wall.webp`,
    table: `${A}table.webp`,
    field: `${A}field.webp`,
    window: `${A}window.webp`,
    back: `${A}back.webp`,
    sit: `${A}sit.webp`,
    real: "/media/portrait/khaled-cutout-arms.webp"
  },

  hero: {
    hint: "Tap anything in the room.",
    back: "Step back",
    /** x, y: centre of the object in % of the painting; r: how far its light reaches, in % of the width */
    spots: [
      { id: "tv", x: 58.2, y: 49, r: 11, label: "The TV", text: "It plays the case files. Nine of them so far.", href: "#cases", go: "Watch the case files" },
      { id: "board", x: 36.5, y: 34, r: 11, label: "The board", text: "Every problem gets pinned here first, before any screen gets drawn.", href: "#story", go: "See how I work" },
      { id: "trophy", x: 89.6, y: 58, r: 6, label: "The trophy", text: "Event Tech Live Awards 2025. Three wins in one year for Blink's platform.", href: "#award", go: "See the award" },
      { id: "sketchbook", x: 28.4, y: 59.5, r: 7, ...spot("tablet"), label: "Sketchbook" },
      { id: "hat", x: 72.7, y: 29.5, r: 6, ...spot("hat") },
      { id: "books", x: 82, y: 41, r: 6, ...spot("books") },
      { id: "reel", x: 90.2, y: 40.5, r: 5.5, ...spot("reel") },
      { id: "ps", x: 82, y: 57.3, r: 6, ...spot("ps") },
      { id: "ball", x: 74.8, y: 88.5, r: 7, ...spot("ball") },
      { id: "window", x: 16.5, y: 27, r: 12, ...spot("globe"), label: "The window" },
      { id: "lamp", x: 22.6, y: 45.5, r: 8, label: "The lamp", text: "Night shift or day shift. Your call.", lamp: true },
      { id: "pendant", x: 69.4, y: 28.5, r: 4, ...spot("medallion"), secret: true }
    ] as Spot[]
  },

  cases: {
    hint: "Tap a print to open its file.",
    galleryHint: "Tap a frame to open its file.",
    fileHint: "Open the file for the short version.",
    open: "Open the file",
    close: "Close the file",
    full: "Read the full case",
    soon: "Full case study coming soon.",
    prev: "Previous case",
    next: "Next case"
  },

  story: {
    title: "How I work",
    /** one painted shot per step, same order as novel.story.panels */
    shots: [`${A}p-listen.webp`, `${A}p-dig.webp`, `${A}p-pitch.webp`, `${A}p-build.webp`, `${A}p-ship.webp`],
    alts: [
      "Khaled's character on the phone by a rainy window, taking notes",
      "Khaled's character in front of a wall of pinned sketches, a hand on his beanie",
      "Khaled's character holding up two sketches side by side",
      "Khaled's character drawing at a tilted board under a lamp",
      "Khaled's character by the window at sunrise, the work done"
    ],
    evidence: "From a real project"
  },

  about: {
    hint: "Catch a photo.",
    putBack: "Let it go",
    /** The photos flying around him. Each one is a small part of the story. */
    prints: [
      { t: step(0).t, d: step(0).d, img: `${A}c-desk.webp` },
      { t: step(1).t, d: step(1).d, img: `${A}c-sketch.webp` },
      { t: step(2).t, d: step(2).d, img: `${A}c-board.webp` },
      { t: step(3).t, d: step(3).d, img: `${A}c-draw.webp` },
      { t: "Blink", d: novel.about.facts[0].v, img: caseOf("ops")?.thumb ?? "" },
      { t: "OHA", d: novel.about.facts[1].v, img: caseOf("oha")?.thumb ?? "" },
      { t: "Istanbul", d: novel.about.facts[2].v, img: `${A}c-window.webp` },
      { t: "Sundays", d: "Football, every week. The favourite hobby.", img: `${A}c-ball.webp` },
      { t: "After hours", d: "Story games and Nolan films, on repeat.", img: `${A}c-shelf.webp` }
    ],
    real: "The real one. No beanie today.",
    shadowTitle: "Same shadow, four jobs."
  },

  contact: {
    fileNo: "Case file no. 10",
    client: "Client: you"
  },

  picks: {
    title: "My picks",
    copy: "Copy my picks",
    copied: "Copied. Paste it to me."
  }
};
