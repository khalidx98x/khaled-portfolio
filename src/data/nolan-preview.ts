/**
 * Copy for the Nolan-mood prototype (/preview/nolan).
 * Lines are tone, not claims. No film titles, quotes or artwork are used.
 * DRAFT: Khaled to review every line.
 */

import { portfolio } from "@/data/portfolio";

export const nolanPreview = {
  credit: "A Khaled Abdalqader production",
  cta: { label: "Hire him", href: `mailto:${portfolio.footer.email}` },
  title: "KHALED",
  subtitle: "Product person. Designs it, builds it, ships it.",
  tagline: "Time runs both ways here.",
  reel: "Reel 01",
  rewinding: "Rewinding",
  stage: {
    label:
      "Khaled’s stick guy. Click him to knock him over and watch time rewind. Click the floor to make him run there.",
    hint: "poke him",
    keyHint: "Enter knocks him over. Arrow keys make him run."
  },
  resist: 2,
  refuseLines: ["Don’t.", "I said don’t.", "Not in this timeline."],
  lines: [
    "You’ll want to undo that.",
    "Hold on. I’ve seen how this ends.",
    "Every fall is a draft.",
    "Fine. Watch it in reverse.",
    "That take is not making the final cut.",
    "Bugs happen. So do rewinds."
  ],
  rewindLines: ["Let’s go back.", "Undo.", "Take two.", "From the top.", "Back to the last good build."],
  dragLines: [
    "Put me down.",
    "This was not in the brief.",
    "Careful. I’m the whole team.",
    "You break it, you hire it."
  ]
};

/** The full page, no character. Facts come from portfolio.ts. */
export const nolanSite = {
  nav: [
    { label: "The work", href: "#work" },
    { label: "Timelines", href: "#timelines" },
    { label: "Credits", href: "#credits" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    title: "KHALED",
    lines: ["Product person.", "Designs it. Builds it. Ships it."],
    scroll: "Scroll. The film runs in order. Mostly."
  },
  work: {
    title: "The work",
    intro: "Six productions. Pick a reel.",
    roleLabel: "Role",
    periodLabel: "Shot",
    clientLabel: "For",
    items: portfolio.projects
  },
  timelines: {
    title: "Three timelines, one product",
    intro: "Every project runs on three clocks at once. They only meet at the end.",
    items: [
      {
        clock: "The research",
        pace: "Slow",
        body: "Listening to the people who use it, mapping the journeys, finding the real problem under the brief.",
        items: portfolio.footer.capabilities[3].items
      },
      {
        clock: "The design",
        pace: "Steady",
        body: "Flows, prototypes and the design system that keeps every screen telling the same story.",
        items: portfolio.footer.capabilities[0].items
      },
      {
        clock: "The build",
        pace: "Fast",
        body: "Shipping it with the developers, with no handoff gap in between.",
        items: portfolio.footer.capabilities[5].items
      }
    ]
  },
  award: {
    title: "Best Global Event System",
    body: "I worked on the platform that won it: the management dashboard, the organizer tool and the event app.",
    images: portfolio.awards.imagePaths,
    imageAlt: portfolio.awards.imageAlt
  },
  about: {
    title: "Behind the camera",
    portrait: portfolio.footer.portraitPath,
    portraitAlt: "Khaled Abdalqader",
    body: [
      "Name’s Khaled. I’m a product person: I research it, design it, build it and ship it.",
      "I came up through web development and branding, so I design things I know how to build. I’ve led a team of three designers and designed platforms for clients including SXSW, Super Bowl and Sportico.",
      "Based in Istanbul. Open to the next production."
    ]
  },
  credits: {
    title: "Credits",
    clientsLabel: "Worked on platforms for",
    logos: portfolio.logoSets.flat(),
    toolsLabel: "Equipment",
    tools: portfolio.stackCategories
  },
  contact: {
    title: "Your film next?",
    body: "Tell me what you’re making, and when it needs to open.",
    email: portfolio.footer.email,
    href: `mailto:${portfolio.footer.email}`,
    end: "Khaled Abdalqader. Istanbul."
  }
};
