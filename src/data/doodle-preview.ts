/**
 * Copy for the doodle-journal prototype (/preview/doodle).
 * Facts come from portfolio.ts. Red-pen asides and speech bubbles are tone, not claims.
 * DRAFT: Khaled to review every line.
 */

import { portfolio } from "@/data/portfolio";

/** The first sentence of a brief, for the short work notes. */
const firstSentence = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

export const doodlePreview = {
  name: "khaled",
  email: portfolio.footer.email,
  pages: {
    hero: {
      label: "crossed wires: page 01",
      title: ["I design it.", "I build it.", "I ship it."],
      hats: ["product designer", "developer", "product owner", "experience specialist"],
      body: "A product person who likes quiet tools, clear flows and the moment a thing finally ships.",
      aside: "all of that, one head.",
      sideNotes: ["sketch", "build", "ship"]
    },
    work: {
      label: "page 02",
      pill: "the work",
      intro: "Six projects. Each one started as a messy page like this one.",
      asides: ["where it all starts.", "lots of screens.", "tickets!", "so many columns.", "sunny.", "for learners."],
      items: portfolio.projects.map((p) => ({
        id: p.id,
        title: p.title,
        client: p.client,
        role: p.role,
        period: p.period,
        line: firstSentence(p.brief),
        src: p.media.src,
        alt: p.media.alt
      }))
    },
    process: {
      label: "page 03",
      pill: "how it goes",
      steps: [
        { title: "listen", body: "Hear everyone out. Write it all down.", says: "go on..." },
        { title: "look closer", body: "Follow the flows until the real problem shows up.", says: "hm. there." },
        { title: "sketch", body: "One clear idea, drawn fast, clickable soon.", says: "ooh." },
        { title: "build", body: "System first, screens next, code alongside.", says: "okay." },
        { title: "ship", body: "Launch it, watch it, fix what it teaches.", says: "go!" }
      ]
    },
    award: {
      label: "page 04",
      shout: "a good day!",
      pill: "Best Global Event System",
      body: "I worked on the platform that won it: the management dashboard, the organizer tool and the event app.",
      aside: "not mine alone. still proud.",
      images: portfolio.awards.imagePaths,
      imageAlt: portfolio.awards.imageAlt
    },
    tools: {
      label: "page 05",
      pill: "pencil case",
      intro: "What I carry, day to day.",
      categories: portfolio.stackCategories,
      clientsTitle: "Worked on platforms for",
      logos: portfolio.logoSets.flat()
    },
    about: {
      label: "page 06",
      title: "This week:",
      portrait: portfolio.footer.portraitPath,
      portraitAlt: "Khaled Abdalqader",
      entries: [
        {
          day: "background",
          text: "Came up through web development and branding, so I design what I know how to build.",
          aside: "still building."
        },
        {
          day: "lately",
          text: "Led a team of three designers. Designed platforms for clients including SXSW, Super Bowl and Sportico.",
          aside: "good team."
        },
        { day: "now", text: "Based in Istanbul. Open to the next project.", aside: "say hi!" }
      ],
      note: "small wins count."
    },
    contact: {
      label: "page 07",
      pill: "your turn",
      title: "Got something to make?",
      body: "Write to me. Tell me what it is and who it’s for.",
      end: "the end. (for now)"
    }
  },
  /** What the little guy says on each page, once he settles. */
  guide: {
    hero: "hi. scroll with me.",
    work: "these are the good ones.",
    process: "this part takes longest.",
    award: "not mine alone.",
    tools: "my pencil case.",
    about: "that’s me. the real one.",
    contact: "your turn."
  },
  /** What he says when you poke him. */
  poke: ["hey.", "easy.", "I'm working.", "okay, okay.", "boop. fine."]
};

export type DoodlePageId = keyof typeof doodlePreview.guide;
