/**
 * Copy for the site (the graphic-novel version, now the homepage).
 * Facts come from portfolio.ts and the Alt B3 exploration Khaled reviewed.
 * Numbers marked * are still to be confirmed by Khaled before launch.
 * DRAFT: Khaled to review every line.
 */

import { portfolio } from "@/data/portfolio";

export type NovelSectionId = "hero" | "stats" | "cases" | "platforms" | "story" | "award" | "about" | "bag" | "laptop" | "github" | "photos" | "play" | "contact";
export type QuestId = "cord" | "bonk" | "case" | "game" | "office" | "award" | "brief" | "carry";

const shot = (id: string) => portfolio.projects.find((p) => p.id === id)?.media.src ?? "";
const W = "/media/work/";

/** [Khaled: mobile number with country code, e.g. "+90 5xx xxx xx xx". Empty hides the phone everywhere.] */
const PHONE = "";

/** Every way to reach him. Shown in About and in the paper-trail folder. */
const links = [
  { k: "LinkedIn", v: "the profile", href: "https://www.linkedin.com/in/khaled-a-4074a5184/" },
  { k: "Resume", v: "PDF", href: "/resume.pdf" },
  { k: "Email", v: portfolio.footer.email, href: `mailto:${portfolio.footer.email}` },
  { k: "Phone", v: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
  { k: "GitHub", v: "@khalidx98x", href: "https://github.com/khalidx98x" }
].filter((l) => l.v !== "") as { k: string; v: string; href: string }[];

export const novel = {
  name: "khaled",
  email: portfolio.footer.email,

  nav: [
    { id: "cases", label: "Work", icon: "case", img: "/media/novel/styles/journal/icons/work.webp" },
    { id: "story", label: "Process", icon: "pen", img: "/media/novel/styles/journal/icons/process.webp" },
    { id: "about", label: "About", icon: "me", img: "/media/novel/logo-avatar.webp" },
    { id: "play", label: "Play", icon: "pad", img: "/media/novel/styles/journal/icons/play.webp" },
    { id: "contact", label: "Talk", icon: "chat", img: "/media/novel/styles/journal/icons/talk.webp" }
  ] as { id: NovelSectionId; label: string; icon: string; img?: string }[],

  hero: {
    title: ["I design it.", "I build it.", "I ship it."],
    sub: "I'm Khaled, a product designer who also writes the code.",
    role: "Product design lead at Blink. Designs and builds OHA on the side.",
    primary: { label: "Open the case files", href: "#cases" },
    secondary: { label: "Call him", href: "#contact" }
  },

  stats: {
    title: "Achievements unlocked",
    items: [
      { icon: "cup", value: 0, big: "Award", title: "Award-winning platform", text: "Event Tech Live Awards 2025" },
      { icon: "team", value: 3, title: "Team lead", text: "a team of three designers" },
      { icon: "coin", value: 35, suffix: "K+", title: "Ticket sales", text: "Blink's shop, SXSW London 2025" },
      { icon: "badge", value: 79, title: "Live venues", text: "SXSW London 2025, on Blink" },
      { icon: "globe", value: 3, title: "Languages", text: "EN, TR, AR (yes, right-to-left)" }
    ] as { icon: string; value: number; big?: string; prefix?: string; suffix?: string; title: string; text: string }[]
  },

  cases: {
    kicker: "the work",
    title: "The case files",
    intro: "Pick an issue off the shelf.",
    items: [
      { id: "tix", n: "01", thumb: "/media/novel/thumbs/tix.webp", title: "The Ticket Rush", client: "Blink for SXSW", cover: "tix", shot: shot("ticketing-commerce"), q: "Can SXSW sell under its own brand?", mess: "Tickets, badges and add-ons sold in three places.", move: "One white-label store and its admin: orders, payments, promotions, coupons, badges, fulfilment, access.", end: "Over 35,000 ticket sales at SXSW London 2025.", sfx: "KA-CHING", full: "/case/blink-shop" },
      { id: "ds", n: "02", thumb: "/media/novel/thumbs/ds.webp", title: "The Legacy Dashboard", client: "Blink", cover: "ds", shot: shot("design-system"), q: "One system for every client?", mess: "Years of one-off screens, no shared rules.", move: "One token-based design system with a white-label layer for every client's brand.", end: "One design language for every client.", sfx: "CLICK" },
      { id: "merge", n: "03", thumb: "/media/novel/thumbs/merge.webp", title: "Two Apps Enter", client: "Blink", cover: "merge", shot: `${W}cards/attendee-vip.png`, q: "Can two apps become one?", mess: "One app for the crowd, one for VIPs.", move: "I researched both, defined the personas and mapped what they share.", end: "One app design. Not launched yet.", sfx: "FWOOSH", full: "/case/blink-merge" },
      { id: "oha", n: "04", thumb: "/media/novel/thumbs/oha.webp", title: "Sunday League", client: "OHA", cover: "oha", shot: "", q: "Pro stats for amateur football?", mess: "Group chats. Nobody remembers who scored.", move: "I lead the product design and build with the team: matches, verified results, teams, cups and stats, in EN, TR and AR.", end: "Launched August 2026. Redesign Ready for dev.", sfx: "GOAL!", full: "/case/oha" },
      { id: "ops", n: "05", thumb: "/media/novel/thumbs/ops.webp", title: "Event Day", client: "Blink", cover: "ops", shot: shot("event-ops-app"), q: "Event day in one app?", mess: "Attendees, VIPs, sessions and access, scattered.", move: "End-to-end design of one operational app for organisers.", end: "Used by Blink's own staff at live events.", sfx: "BEEP", full: "/case/blink-ops" },
      { id: "tab", n: "06", thumb: "/media/novel/thumbs/tab.webp", title: "The Table Bends", client: "Blink", cover: "", shot: shot("data-tables"), q: "A table for every team?", mess: "Every team wanted different columns.", move: "Flexible table workspaces with reusable logic and clear record states.", end: "One table pattern across the dashboard.", sfx: "SNAP", full: "/case/blink-tables" },
      { id: "solar", n: "07", thumb: "/media/novel/thumbs/solar.webp", title: "The Solar Maze", client: "Ramo Power", cover: "solar", shot: shot("solar-solutions"), q: "Make a huge range easy?", mess: "A huge product range nobody could navigate.", move: "Restructured around solutions, products, projects and the catalogue.", end: "+40% visitors, +10% conversion*", sfx: "ZAP" },
      { id: "zl", n: "08", thumb: "/media/novel/thumbs/zl.webp", title: "Apply, Try, Fly", client: "Z Learna", cover: "", shot: shot("z-learna"), q: "Choosing a course, as a story?", mess: "Students picked the wrong course, then left.", move: "A story-led journey: find it, try it, keep going with mentors.", end: "An all-in-one learning hub.", sfx: "WHEE" },
      { id: "swispy", n: "??", thumb: "/media/novel/thumbs/swispy.webp", title: "Swispy", client: "Swispy", cover: "", shot: "/media/swispy/store-riso-hero-desktop.webp", q: "One shop, a store and a money system?", mess: "Orders, stock and money in tools that don't speak the language.", move: "I design and build it: multi-tenant, finance first, AR, EN and TR.", end: "Store live. The money system runs on one ledger.", sfx: "TO BE CONTINUED", open: true, full: "/case/swispy" }
    ]
  },

  platforms: {
    title: "Events I've designed for",
    note: "Through Blink, the platform behind them.",
    clientsTitle: "Also on the desk",
    clients: ["Blink", "OHA", "Swispy", "Ramo Power", "Z Learna"],
    // Super Bowl is confirmed but has no approved logo file yet, so it shows as lettering
    logos: [...portfolio.logoSets.flat(), { name: "Super Bowl", display: "Super Bowl", assetPath: "" }]
  },

  story: {
    kicker: "the process",
    title: "How I work, in five panels",
    intro: "Five steps, from my real projects.",
    panels: [
      { k: "1", t: "Listen", cap: "Ask until the real problem shows. Then write it down in one line.", img: "/media/oha/00-pitch-problem.png", pose: "think", sfx: "hmm..." },
      { k: "2", t: "Investigate", cap: "Code, data and the edge cases nobody mentioned, mapped before any screen.", img: "/media/oha/05-information-architecture.png", pose: "point", sfx: "AH-HA!" },
      { k: "3", t: "Pitch", cap: "Options side by side. I recommend one and defend the trade-offs.", img: "/media/swispy/store-street-home-desktop.webp", pose: "shrug", sfx: "SO..." },
      { k: "4", t: "Build", cap: "Figma, then code, reviewed like anyone else's, with specs for the team.", img: "/media/oha/31-ds-foundations.png", pose: "idle", sfx: "CLACK" },
      { k: "5", t: "Ship", cap: "QA, merge, and into people's hands. In every language it needs.", img: "/media/swispy/store-riso-home-phone-ar.webp", pose: "jump", sfx: "SHIP IT!" }
    ]
  },

  award: {
    kicker: "the award",
    title: "Three wins in one year",
    body: "Event Tech Live Awards 2025: Best Event App, Best Personalization and Best Ticketing Technology. Blink's platform won them. I worked on the parts people use every day: the dashboard, the organiser tool and the event app.",
    hint: "tap the trophy",
    badges: portfolio.awards.imagePaths.map((src, i) => ({
      src,
      name: i === 0 ? "Symbol 1000, The Global Awards Index 2026" : "Award name to confirm",
      note: i === 0 ? "Recognition for the platform I helped design." : "Khaled to add what this one was for."
    })),
    badgeAlt: portfolio.awards.imageAlt
  },

  about: {
    kicker: "about me",
    title: "Hi, I'm Khaled.",
    id: {
      name: "Khaled Abdalqader",
      role: "Product Design Engineer",
      org: "Blink · OHA",
      based: "Istanbul",
      langs: "EN · AR · TR"
    },
    /** The career in one breath. Years: Khaled to confirm the number. */
    body: "I started as a web developer. Design pulled me in: brand, web, then product. Now I'm a product design engineer: from the first sketch to shipped code, with AI in the loop.",
    /** Four stops on the road so far. Dates are on purpose not shown until Khaled confirms them. */
    path: [
      { t: "Web developer", d: "Built sites before I designed them." },
      { t: "Designer", d: "Brand, web and UI." },
      { t: "Product designer", d: "Flows, systems, a team of three." },
      { t: "Product design engineer", d: "Design and code, same person. Now." }
    ],
    years: "10+ years in the field.",
    findMe: "Find me",
    links,
    photo: "/media/portrait/khaled-jacket.webp",
    photoAlt: "Khaled Abdalqader in a white jacket",
    photoCap: "the real one. no beanie today.",
    facts: [
      { k: "Day job", v: "Product design lead at Blink. Leads a team of three designers." },
      { k: "Also", v: "OHA, an app for amateur football. I design it and build it." },
      { k: "Based in", v: "Istanbul. Speaks English, Arabic and a little Turkish." },
      { k: "Off duty", v: "Football on Sundays, story games, Nolan films, a camera." }
    ]
  },

  /** On the laptop: three windows, design, code and the AI in the loop. */
  laptop: {
    kicker: "on the laptop",
    title: "What I work with",
    intro: "Design on one side, code on the other, AI in between.",
    groups: [
      {
        t: "Design",
        items: [
          { n: "Figma", note: "every screen, every system", src: "/media/stack/figma.png" },
          { n: "Adobe Suite", note: "illustration, motion and brand", src: "/media/stack/adobe-suite.png" },
          { n: "Framer", note: "quick sites and prototypes", src: "/media/stack/framer.png" }
        ]
      },
      {
        t: "Code",
        items: [
          { n: "React, Next.js", note: "web apps, like this one", mono: "N" },
          { n: "React Native", note: "OHA's mobile app", mono: "RN" },
          { n: "TypeScript", note: "so the code explains itself", mono: "TS" },
          { n: "Cursor", note: "the editor when I'm hands-on", mono: "CU" }
        ]
      },
      {
        t: "AI, in the loop",
        items: [
          { n: "Claude Code", note: "the agent in my terminal, building with me", src: "/media/stack/claude.png" },
          { n: "Codex", note: "a second pair of hands on the code", mono: "CX" },
          { n: "Gemini", note: "images, like the guy on this page", src: "/media/stack/gemini.png" },
          { n: "Jira", note: "tickets and sprints", mono: "J" }
        ]
      }
    ] as { t: string; items: { n: string; note: string; src?: string; mono?: string }[] }[],
    note: "I decide. They type faster."
  },

  /**
   * The commit log: a year of GitHub contributions, stamped day by day.
   * Numbers are fetched live in the browser, nothing here is typed in.
   * Only public activity shows unless "Include private contributions"
   * is on in GitHub's profile settings.
   */
  github: {
    kicker: "on file",
    title: "The paper trail",
    intro: "A year of commits, live from GitHub, and the folder with everything else.",
    user: "khalidx98x",
    url: "https://github.com/khalidx98x",
    /** The folder: every way to find him, in one place. */
    folder: {
      tab: "khaled, everything",
      items: links
    },
    cta: "See the repos",
    loading: "Asking GitHub…",
    error: "GitHub isn't answering right now. The log is over there.",
    note: "Public commits only.",
    legend: { less: "quiet", more: "busy" },
    tally: { total: "commits this year", repos: "public repos", best: "busiest day" },
    weekdays: ["Mon", "Wed", "Fri"]
  },

  /** Photos he took. Add files to public/media/photos/ and list them here. */
  photos: {
    kicker: "off the clock",
    title: "Through the lens",
    intro: "Shot on the iPhone, off the clock.",
    empty: "Khaled's photo goes here",
    items: [
      { src: "/media/photos/dome-restaurant.webp", cap: "Dinner under a wooden dome, fire in the middle." },
      { src: "/media/photos/snow-fire.webp", cap: "Blue hour, snow, one barrel of fire." },
      { src: "/media/photos/wolf.webp", cap: "He saw me first." },
      { src: "/media/photos/steam-train.webp", cap: "A small red steam train, waiting." },
      { src: "/media/photos/castle.webp", cap: "Looking up at the towers." },
      { src: "/media/photos/fog-road.webp", cap: "Road into the fog." },
      { src: "/media/photos/blue-magpie.webp", cap: "A blue magpie, giving the side eye." },
      { src: "/media/photos/red-panda.webp", cap: "Red panda, mid-climb." },
      { src: "/media/photos/lovebirds.webp", cap: "Lovebirds. No caption needed." }
    ] as { src: string; cap: string }[],
    slots: 6
  },

  bag: {
    kicker: "in the bag",
    title: "What I carry",
    intro: "Tap anything. The phone rings.",
    gear: [
      { id: "phone", n: "iPhone", note: "Ring it to start a project. It's also the camera for the photos below.", call: true },
      { id: "ipad", n: "iPad", note: "Where the doodles start. Pencil, not mouse." },
      { id: "id", n: "Designer ID", note: "Name, role, base. The lanyard is for event days.", card: true },
      { id: "sketchbook", n: "Sketchbook", note: "Flows and boxes before Figma." },
      { id: "laptop", n: "Laptop", note: "Figma on one side, code on the other. What's on it is one scroll down." },
      { id: "headphones", n: "Headphones", note: "Deep work, film scores." },
      { id: "console", n: "PS5", note: "Story games. Don't book a call mid-quest." },
      { id: "mug", n: "Coffee", note: "Fuel. Usually cold by the review." },
      { id: "reel", n: "Film reel", note: "Nolan films, on repeat." },
      { id: "football", n: "Football", note: "Sunday league, every week. The favourite hobby." },
      { id: "pendant", n: "Wolf pendant", note: "The Witcher 3 is the favourite. It hums near good design." }
    ] as { id: string; n: string; note: string; call?: boolean; card?: boolean }[]
  },

  play: {
    kicker: "the playground",
    title: "Poke around the office",
    intro: "After hours. Tap anything that looks interesting.",
    spots: [
      { id: "hat", x: 68, y: 28, label: "The beanie", text: "On since day one, winter or not. Ask about it and he'll change the subject." },
      { id: "books", x: 14, y: 9, label: "Books", text: "Fantasy, mostly: the Witcher novels, Silo, a bit of Dostoevsky. Audiobooks on the walk." },
      { id: "tablet", x: 11, y: 31, label: "Sketchbook", text: "Flows and boxes start here, on paper. Then the iPad." },
      { id: "screen", x: 47, y: 40, label: "Two screens", text: "Figma on one, code on the other. Product design lead at Blink, with a team of three." },
      { id: "coffee", x: 59, y: 50, label: "Coffee", text: "Usually cold by the review." },
      { id: "ps", x: 25, y: 60, label: "PS5", text: "Story games only. The Witcher 3 is the favourite. Don't book a call mid-quest." },
      { id: "reel", x: 17, y: 66, label: "Film reel", text: "Nolan films, on repeat. Interstellar first, if you haven't." },
      { id: "medallion", x: 5, y: 58, label: "Something shiny", text: "You found the wolf medallion. It hums near good design. +100 XP.", secret: true },
      { id: "ball", x: 84, y: 83, label: "Football", text: "Sunday league, every week. His favourite hobby, and the reason OHA exists." },
      { id: "globe", x: 82, y: 42, label: "Globe", text: "Based in Istanbul. Speaks English, Arabic and a little Turkish." },
      { id: "lamp", x: 30, y: 30, label: "Lamp", text: "Night shift or day shift. Your call.", lamp: true }
    ] as { id: string; x: number; y: number; label: string; text: string; secret?: boolean; lamp?: boolean }[],
  },

  contact: {
    kicker: "let's talk",
    title: "Got a case for me?",
    intro: "Pick what you're building and add a line. I read every one myself.",
    greeting: "Hey! What are we building?",
    reply: "Opens your email app with this filled in.",
    types: ["A website", "A web app or dashboard", "A mobile app", "A design system"],
    cta: "Send the brief",
    end: "THE END?"
  },

  /** Side quests: a small XP bar in the nav fills as people play. */
  quests: [
    { id: "cord", label: "Pull the cord", xp: 50 },
    { id: "bonk", label: "Bonk the guy", xp: 50 },
    { id: "case", label: "Open a case file", xp: 100 },
    { id: "award", label: "Pop the trophy", xp: 50 },
    { id: "carry", label: "Pick the guy up", xp: 100 },
    { id: "game", label: "Ring the phone", xp: 100 },
    { id: "office", label: "Find the medallion", xp: 100 },
    { id: "brief", label: "Send a brief", xp: 200 }
  ] as { id: QuestId; label: string; xp: number }[],

  /** What the character does once he reaches each section. */
  beats: {
    stats: { pose: "jump", line: "numbers! okay, okay." },
    cases: { pose: "point", line: "pick a panel. any panel." },
    platforms: { pose: "shrug", line: "big names. no pressure." },
    story: { pose: "think", line: "this part takes longest." },
    award: { pose: "surprise", line: "wait, we won?" },
    about: { pose: "wave", line: "that's the real me." },
    bag: { pose: "point", line: "go on, ring it." },
    laptop: { pose: "think", line: "I decide. they type." },
    github: { pose: "point", line: "receipts. all of them." },
    photos: { pose: "wave", line: "I took these. honest." },
    play: { pose: "wave", line: "my office. mind the cables." },
    contact: { pose: "point", line: "your turn." }
  } as Record<string, { pose: string; line: string }>,

  /** Different reaction every time you bonk him. Dry, a bit of attitude, no swearing. */
  bonks: [
    { pose: "surprise", line: "ow. you done?" },
    { pose: "rub", line: "that's one. I'm counting." },
    { pose: "fall", line: "respawning. don't go anywhere." },
    { pose: "laugh", line: "I've taken harder feedback." },
    { pose: "shrug", line: "I'm a designer, not a piñata." },
    { pose: "dizzy", line: "bold move. hire me and we'll talk." },
    { pose: "surprise", line: "five more and I'm calling HR." },
    { pose: "rub", line: "cool. real mature." }
  ],

  /** Dragging him: he refuses the first few tries, then lets you carry him. Same dry tone. */
  drag: {
    refuse: ["nope. I live here.", "hands off the hoodie.", "still no. nice try."],
    accept: "fine. mind the hoodie.",
    held: ["wheee. tell no one.", "left a bit. your other left.", "this is not in my contract.", "nice view from up here."],
    drop: ["I meant to do that.", "ground. underrated.", "ten out of ten landing."],
    after: 3
  }
};
