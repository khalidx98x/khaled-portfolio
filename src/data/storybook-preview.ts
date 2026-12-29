/**
 * Copy for the storybook-cutscene prototype (/preview/storybook).
 * A narrator tells it in the third person, like a painted cutscene.
 * Lines are tone, not claims. DRAFT: Khaled to review every line.
 */

import { portfolio } from "@/data/portfolio";

export const storybookPreview = {
  cta: { label: "Send word", href: `mailto:${portfolio.footer.email}` },
  chapter: "Chapter one",
  title: "The product person",
  intro:
    "They say he could research it, design it, build it and ship it, all before the second meeting. They say a lot of things.",
  aside: "He took the jobs nobody else wanted. Then he took the rest.",
  stage: {
    label:
      "Khaled’s stick guy, drawn in ink. Click him to knock him over, click the ground to make him run there.",
    hint: "poke him",
    keyHint: "Enter knocks him over. Arrow keys make him run."
  },
  resist: 2,
  refuseLines: ["“Don’t,” he said. He meant it.", "He said it again. Slower this time."],
  lines: [
    "And so he fell, as heroes do, somewhere in the second act.",
    "He had survived worse. Mostly scope creep.",
    "The ground, as ever, remained undefeated.",
    "He rose again. Products don’t ship themselves."
  ],
  dragLines: ["He was carried off, protesting.", "“Put me down,” he said, to no one who listened."]
};

/** The full page, no character. Facts come from portfolio.ts. */
export const storybookSite = {
  nav: [
    { label: "Contracts", href: "#contracts" },
    { label: "The way", href: "#way" },
    { label: "Inventory", href: "#inventory" },
    { label: "Send word", href: "#contact" }
  ],
  hero: {
    chapter: "Chapter one",
    title: "The product person",
    dropCap: "K",
    tale: "haled, they called him. A product person from Istanbul, who could research it, design it, build it and ship it, all before the second meeting.",
    aside: "He took the jobs nobody else wanted. Then he took the rest.",
    cta: { label: "Read the contracts", href: "#contracts" }
  },
  contracts: {
    chapter: "Chapter two",
    title: "Contracts taken",
    intro: "Notices pulled from the board, and the work done on each.",
    postedBy: "Posted by",
    role: "Taken as",
    when: "When",
    more: "Read the notice",
    items: portfolio.projects
  },
  way: {
    chapter: "Chapter three",
    title: "The way he works",
    steps: [
      { title: "Listen", body: "Hear out everyone who touches the product, then the people who use it." },
      { title: "Investigate", body: "Follow the trail through flows and data until the real problem shows itself." },
      { title: "Pitch", body: "Put one clear idea on the table, with a prototype you can click." },
      { title: "Build", body: "Design system first, then the screens, then the code beside the developers." },
      { title: "Ship", body: "Launch it, watch it in the wild, and fix what the first week teaches." }
    ]
  },
  trophy: {
    chapter: "An interlude",
    title: "Best Global Event System",
    body: "He worked on the platform that won it: the management dashboard, the organizer tool and the event app.",
    images: portfolio.awards.imagePaths,
    imageAlt: portfolio.awards.imageAlt
  },
  allies: {
    title: "Allies",
    intro: "Banners he has worked under.",
    logos: portfolio.logoSets.flat()
  },
  inventory: {
    chapter: "Chapter four",
    title: "Inventory",
    intro: "What he carries into every job.",
    categories: portfolio.stackCategories
  },
  bard: {
    chapter: "Chapter five",
    title: "What the bard wrote",
    portrait: portfolio.footer.portraitPath,
    portraitAlt: "Khaled Abdalqader",
    body: [
      "He came up through web development and branding, so he designs only what he knows how to build.",
      "He has led a band of three designers, and designed platforms for clients including SXSW, Super Bowl and Sportico.",
      "These days he lives in Istanbul, and is open to the next contract."
    ]
  },
  contact: {
    chapter: "Epilogue",
    title: "Send word",
    body: "Got a contract for him? Write it down. The letter finds him.",
    email: portfolio.footer.email,
    href: `mailto:${portfolio.footer.email}`,
    end: "Here ends the tale. For now."
  }
};
