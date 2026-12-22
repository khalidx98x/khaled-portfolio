/**
 * Copy + art manifest for the comic prototypes (/preview/novel and /preview/gritty).
 * Facts come from portfolio.ts. Caption boxes and sound effects are tone, not claims.
 * DRAFT: Khaled to review every line.
 */

import { portfolio } from "@/data/portfolio";

const firstSentence = (text: string) => {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
};

export type ComicTheme = "novel" | "gritty";
export type ComicPose = "idle" | "skid" | "jump" | "land" | "wave" | "think" | "point" | "shrug" | "surprise";
export type ComicSectionId = "hero" | "work" | "process" | "award" | "tools" | "about" | "contact";

/** One drawn frame. Height is the figure's standing height in source pixels for that sheet. */
export type ComicFrame = { src: string; w: number; h: number; unit: number };
export type ComicFrames = {
  run: ComicFrame[];
  /** The core poses, plus any extra reactions (dizzy, fall, laugh...) a style has drawn. */
  poses: Record<ComicPose, ComicFrame> & Partial<Record<string, ComicFrame>>;
  /** Same poses with glasses on, where drawn. He puts them on now and then. */
  glasses?: Partial<Record<string, ComicFrame>>;
};
export type ComicBeat = { pose: string; line: string };

export const comicPreview = {
  name: "khaled",
  email: portfolio.footer.email,
  themeName: { novel: "Graphic novel", gritty: "Gritty + red stripe" } as Record<ComicTheme, string>,

  sections: {
    hero: {
      issue: "issue #01",
      title: ["I design it.", "I build it.", "I ship it."],
      body: "A product person who likes quiet tools, clear flows and the moment a thing finally ships.",
      voices: [
        { who: "designer", line: "Hi. I make things make sense." },
        { who: "builder", line: "And then I make them work." }
      ],
      sfx: "FWIP!"
    },
    work: {
      issue: "chapter 1",
      title: "Stuff I shipped",
      intro: "Scroll slower. I worked hard on this.",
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
      issue: "chapter 2",
      title: "Yes, there's a process",
      intro: "No, it's not just vibes.",
      steps: [
        { title: "Listen", body: "Hear everyone out. Write it all down.", sfx: "hmm" },
        { title: "Look closer", body: "Follow the flows until the real problem shows up.", sfx: "AH." },
        { title: "Sketch", body: "One clear idea, drawn fast, clickable soon.", sfx: "SCRITCH" },
        { title: "Build", body: "System first, screens next, code alongside.", sfx: "CLACK" },
        { title: "Ship", body: "Launch it, watch it, fix what it teaches.", sfx: "SHIP IT!" }
      ]
    },
    award: {
      issue: "chapter 3",
      sfx: "WE WON A THING!",
      title: "Best Global Event System",
      body: "I worked on the platform that won it: the management dashboard, the organizer tool and the event app.",
      voices: [
        { who: "designer", line: "\"We\" is doing a lot of work in that sentence." },
        { who: "builder", line: "Still proud." }
      ],
      images: portfolio.awards.imagePaths,
      imageAlt: portfolio.awards.imageAlt
    },
    tools: {
      issue: "chapter 4",
      title: "The kit",
      intro: "What I carry, day to day.",
      categories: portfolio.stackCategories,
      clientsTitle: "Worked on platforms for",
      logos: portfolio.logoSets.flat()
    },
    about: {
      issue: "chapter 5",
      title: "The guy behind the guy",
      portrait: portfolio.footer.portraitPath,
      portraitAlt: "Khaled Abdalqader",
      entries: [
        { label: "Origin story", text: "Came up through web development and branding, so I design what I know how to build." },
        { label: "Lately", text: "Led a team of three designers. Designed platforms for clients including SXSW, Super Bowl and Sportico." },
        { label: "Now", text: "Based in Istanbul. Open to the next project." }
      ],
      voices: [{ who: "builder", line: "Yes, that's the real one. No beanie." }]
    },
    contact: {
      issue: "final chapter",
      title: "Your turn.",
      body: "You scrolled all the way down. Respect. Tell me what you're making and who it's for.",
      end: "THE END?"
    }
  },

  /** What he does and says once he arrives at each section. */
  beats: {
    hero: { pose: "wave", line: "hi. scroll with me." },
    work: { pose: "point", line: "these are the good ones." },
    process: { pose: "think", line: "this part takes longest." },
    award: { pose: "surprise", line: "wait, we won?" },
    tools: { pose: "shrug", line: "it's a lot of tabs." },
    about: { pose: "wave", line: "that's the real me." },
    contact: { pose: "point", line: "your turn." }
  } as Record<ComicSectionId, { pose: ComicPose; line: string }>,

  poke: ["hey.", "easy.", "I'm working.", "okay, okay.", "BONK."]
};
