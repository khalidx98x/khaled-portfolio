/**
 * Copy for the full-site mockup (/preview/site).
 * Facts come from docs/BRIEF.md and src/data/portfolio.ts only.
 * DRAFT: Khaled to review every line before anything goes live.
 */

import { portfolio } from "@/data/portfolio";

export type StickerName =
  | "tea"
  | "spark"
  | "sword"
  | "potion"
  | "pencil"
  | "chart"
  | "wrench"
  | "seal";

/** A run of hero text, optionally followed by an inline sticker. */
export type IntroPart = { text: string; sticker?: StickerName; stickerLabel?: string };

const workIds = ["design-system", "event-ops-app", "ticketing-commerce", "data-tables", "solar-solutions", "z-learna"];

export const sitePreview = {
  brand: "Khaled",
  timeZone: "Europe/Istanbul",
  cityLabel: "Istanbul",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Playground", href: "#playground" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    greeting: "Hey, I’m Khaled.",
    intro: [
      [
        { text: "I’m a product designer in Istanbul", sticker: "tea", stickerLabel: "Turkish tea" },
        { text: ". I design SaaS dashboards, web and mobile apps, and the design systems that hold them together", sticker: "chart", stickerLabel: "Bar chart" },
        { text: "." }
      ],
      [
        { text: "I came up through web development and branding", sticker: "pencil", stickerLabel: "Pencil" },
        { text: ", so I think about how a screen gets built while I’m still drawing it. Claude is part of how I explore ideas and audit interfaces", sticker: "spark", stickerLabel: "Sparkle" },
        { text: "." }
      ],
      [
        { text: "Off the clock I’m probably replaying The Witcher 3", sticker: "sword", stickerLabel: "Sword" },
        { text: " for the hundredth time. Some of my favourite contracts are just below." }
      ]
    ] satisfies IntroPart[][],
    cta: "Let’s work together",
    status: "Open to opportunities",
    portraitSrc: "/media/portrait/khaled-cutout-arms.webp",
    portraitAlt: "Khaled with his arms crossed",
    portraitHint: "Go on, poke me",
    pokeLines: [
      "Hey. Eyes on the work, please.",
      "Yes, the beard is part of the design system.",
      "Still here. Still nudging things onto the grid.",
      "Fine. One more poke and I’m charging per click."
    ]
  },
  work: {
    title: "Contracts I’ve taken",
    intro: "Each one is a real project. Open a contract to see the problem, the choices I made and how it turned out.",
    sealLabel: "Taken",
    projects: workIds
      .map((id) => portfolio.projects.find((project) => project.id === id))
      .filter((project) => project !== undefined)
  },
  companies: {
    title: "Teams and brands I’ve designed for",
    names: ["Blink", "Ramo Power", "Z Learna"],
    logos: [
      { src: "/media/logos/sxsw.svg", alt: "SXSW London" },
      { src: "/media/logos/fifa-world-cup-qatar.svg", alt: "FIFA World Cup Qatar" },
      { src: "/media/logos/f1.svg", alt: "Formula 1" },
      { src: "/media/logos/house-of-melo.svg", alt: "House of Melo" },
      { src: "/media/logos/sportico.svg", alt: "Sportico" }
    ],
    logoNote: "Logo use and wording to be confirmed before launch.",
    openSlot: "Your team next?"
  },
  playground: {
    title: "Playground",
    gameTitle: "The Broken Dashboard",
    gameBody: "A tiny game: a dashboard full of UI crimes, and an inventory of design tools to fix them. Spot the problem, pick the right tool, watch it snap into place.",
    cta: "Play",
    status: "Coming soon"
  },
  kindWords: {
    title: "Kind words",
    empty: "Saved for real quotes from people I’ve worked with. Nothing here gets made up."
  },
  contact: {
    title: "Got a contract for me?",
    body: "I’m open to product design roles and select freelance work. Write to me and I’ll get back to you.",
    email: portfolio.footer.email,
    copy: "Copy email",
    copied: "Copied",
    portraitSrc: "/media/portrait/khaled-cutout-shirt.webp",
    portraitAlt: "Khaled in a short-sleeve shirt"
  },
  sound: { on: "Sound on", off: "Sound off" },
  mockupNote: "Layout mockup. Stickers are placeholders for the final illustration set."
} as const;
