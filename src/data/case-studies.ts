/**
 * Every published case study, in reading order. Blink's cases live in case-studies-blink.ts.
 * Rules: no invented numbers or quotes. Open questions live in src/data/private/todos.json, shown
 * at the end of the page in development only. Demo data only in the Swispy dashboard.
 */

import { blinkCases } from "./case-studies-blink";
import type { CaseStudy } from "./case-types";

const O = "/media/oha/";
const S = "/media/swispy/";

/** Copy for /preview/novel/case, the list of all cases. */
export const caseIndex = {
  title: "The case files",
  withAi: { title: "Recent work", text: "Designed and often built by me, with AI agents doing the typing and me doing the deciding." },
  byHand: { title: "Made by hand", text: "Work from before AI joined the process. Figma, reviews and handoff." }
};

const oha: CaseStudy = {
  slug: "oha",
  client: "OHA",
  era: "After AI",
  title: "Redesigning a live football app",
  summary: "Players signed up for OHA alone, then left. I redesigned the app around one goal: getting them to a first real match.",
  status: "Ready for development",
  accent: "#b6f23d",
  devices: [
    { kind: "phone", src: `${O}14-after-home-next-match.png`, alt: "OHA Home with a match coming up" },
    { kind: "phone", src: `${O}13-after-home-first-day.png`, alt: "OHA Home on a player's first day" },
    { kind: "phone", src: `${O}03b-after-community-visitor.png`, alt: "An OHA community page for a visitor" }
  ],
  facts: [
    { k: "Role", v: "Product design lead, from research to handoff" },
    { k: "Team", v: "2 founders, a part-time researcher, developers and a PM" },
    { k: "When", v: "Oct to Dec 2026, nine weeks" },
    { k: "Platforms", v: "iOS, Android and web" }
  ],
  tldr: [
    { k: "Problem", v: "Only 11% of new users came back the next week. Most teams had one player in them." },
    { k: "What I did", v: "I redesigned all 14 live modules, and judged each one by whether it helps a new player reach a match." },
    { k: "Result", v: "All 14 are ready for development. They haven't shipped, so there are no results to claim yet." }
  ],
  strip: [
    { pose: "think", cap: "People signed up alone, then left.", sfx: "hmm..." },
    { pose: "point", cap: "I read the app, the code and the numbers.", sfx: "AH-HA!" },
    { pose: "shrug", cap: "Options side by side. One pick, defended.", sfx: "SO..." },
    { pose: "idle", cap: "A dozen AI sessions built. I reviewed it all.", sfx: "CLACK" },
    { pose: "jump", cap: "14 modules, ready for development.", sfx: "SHIP IT!" }
  ],
  showcase: [
    { title: "One Home for every situation", text: "The most urgent thing is always on top. Empty sections hide.", img: { src: `${O}09-home-by-player-state.png`, alt: "OHA Home: one screen per player situation" } },
    { title: "From nine steps to two", text: "Your name, and where you play. The rest became an optional player card.", img: { src: `${O}17-onboarding-required-setup.png`, alt: "Onboarding: two required steps, with the edge cases under each" } },
    { title: "Create a match, share it to WhatsApp", text: "Five small decisions, then a card made for the group chat. Weekly games repeat in one tap.", img: { src: `${O}15-match-create-flow.png`, alt: "The create-a-match flow and its branches" } }
  ],
  chapters: [
    {
      id: "problem",
      label: "Problem",
      title: "People came alone, so they left",
      blocks: [
        { type: "p", text: "Amateur football runs on WhatsApp. Captains chase players every week, then chase the money. OHA put it all in one app, and people did sign up." },
        { type: "p", text: "But a football app only works when a whole team shows up, and about one team in nine had more than one player." },
        { type: "quote", text: "How do we get a new player to a first real match, with their people, fast?" }
      ]
    },
    {
      id: "research",
      label: "Research",
      title: "No research budget, so I used what the product already knew",
      blocks: [
        {
          type: "rows",
          items: [
            { k: "The app and its code", v: "I walked every live screen and read the code behind it, so no design promised what the backend can't do." },
            { k: "Analytics", v: "The path from install to the next week showed where people disappeared." },
            { k: "Competitors", v: "Six local apps, compared to find OHA's place: the whole game in one app." }
          ]
        },
        { type: "p", text: "Home had 10 to 17 blocks on one screen. Sign-up led to nine more steps. The match page was the biggest screen in the app, with everything at the same weight." },
        {
          type: "compare",
          before: { src: `${O}03-before-community-visitor.png`, alt: "Before: the live community page for a visitor" },
          after: { src: `${O}03b-after-community-visitor.png`, alt: "After: the redesigned community page for a visitor" },
          caption: "Drag to compare. Before, five tabs and a row of zeros. After, who they are and one clear action."
        }
      ]
    },
    {
      id: "people",
      label: "People",
      title: "Eight roles, and one person often holds several",
      blocks: [
        { type: "p", text: "The captain on Sunday is a normal player on Wednesday. So I designed for jobs, not for account types. These are my framing from the product and its data, not quotes from interviews." },
        {
          type: "rows",
          items: [
            { k: "New player", v: "Find a game near me this week. Needs a match before a long form." },
            { k: "Player", v: "Am I in, when, where and how much? One clear answer, one tap." },
            { k: "Captain", v: "Get my squad to show up every week, and see who paid." },
            { k: "Organiser", v: "Fill the pitch and stop chasing people. Create once, repeat weekly." }
          ]
        },
        {
          type: "more",
          title: "See the other four roles",
          blocks: [
            {
              type: "rows",
              items: [
                { k: "Cup organiser", v: "Run a tournament without paper: registration, draw, schedule, results." },
                { k: "Community admin", v: "Grow the group and keep it safe. Requests, roles, and bans that ask first." },
                { k: "Referee", v: "Know which matches I'm on, from the invite to the result." },
                { k: "Visitor", v: "Understand what this is and whether I can join." }
              ]
            },
            { type: "p", text: "Each of the 66 user stories names one of these people, what they want and why. It also lists the screens, the acceptance criteria, the rules read from the code and what done means." }
          ]
        }
      ]
    },
    {
      id: "decisions",
      label: "Decisions",
      title: "Six choices that shaped the app",
      blocks: [
        {
          type: "decisions",
          items: [
            { q: "What should Home show first?", choice: "One card, the most urgent thing", why: "49 kinds of card compete for one place, by priority. A live match always wins. A sideways row was busier and hid what mattered.", tradeoff: "Only one thing gets the top spot, so the priority order has to be right." },
            { q: "What if someone opens a private match link?", choice: "Show a preview, and let them ask to join", why: "“Not found” is a dead end. A link shared by a friend should never be one." },
            { q: "Should we show assists and seasons?", choice: "Remove them", why: "The app doesn't record them. A page full of zeros costs trust." },
            { q: "Should the app launch in light and dark?", choice: "Both, from day one", why: "Every screen was checked in both, so it never turns into a second project.", tradeoff: "More screens to check in each round." },
            { q: "Should each role have its own colour?", choice: "Green for everyone", why: "Blue for organisers mixed up “who you are” with “what to press”." },
            { q: "How old do you have to be?", choice: "18", why: "The code said 15. I raised the conflict with Turkish law, and the founder chose 18." }
          ]
        }
      ]
    },
    {
      id: "solution",
      label: "The design",
      title: "Four parts of the app, up close",
      blocks: [
        { type: "p", text: "All 14 modules changed. These four carry the idea: get people to a match, then bring them back." },
        {
          type: "rows",
          items: [
            { k: "Onboarding", v: "Two required steps, no Skip button: your name, and where you play. That is all the app needs to show matches near you. Everything else moved to a player card that earns points, and people fill it in because they want the card." },
            { k: "Home", v: "A fixed order set by the job: your team, matches near you, first steps, then communities, teams, cups and players. “First steps” walks a new player to a first match." },
            { k: "Match", v: "Creating one takes five small decisions, with the nearest pitches first. The match page became one main action with details in sheets, and “Are you in?” disappears once you answer." },
            { k: "After the match", v: "The result, a check or a dispute, player of the match, then Play again. The end of one game is the start of the next." }
          ]
        },
        { type: "gallery", imgs: [
          { src: `${O}13-after-home-first-day.png`, alt: "Home on a player's first day", caption: "Home on day one", tall: true },
          { src: `${O}14-after-home-next-match.png`, alt: "Home with a match coming up", caption: "Home before a match", tall: true }
        ] },
        { type: "more", title: "See every state of joining a community", blocks: [{ type: "image", img: { src: `${O}04-after-community-join-flow.png`, alt: "Join an open community: every state", caption: "Joined, failed, loading and offline. Each has its own screen, and none is a dead end." } }] },
        { type: "more", title: "See what happens after the match", blocks: [{ type: "image", img: { src: `${O}16-match-after-the-match.png`, alt: "The flow after a match ends" } }] }
      ]
    },
    {
      id: "process",
      label: "Process",
      title: "Edge cases first, screens second",
      blocks: [
        { type: "p", text: "I mapped the whole app before drawing. The gaps became 65 written rules. For example: if the other captain never confirms a result, it confirms itself after 24 hours." },
        { type: "p", text: "Then a dozen Claude Code sessions worked in parallel, one per module, with my rules in a shared file. They built and checked. I decided, and reviewed every screen." },
        { type: "flow", title: "The path of one module", steps: ["Research", "User stories", "Interactive prototype", "Review rounds", "Figma", "Handoff", "Ready"] },
        { type: "quote", text: "The sessions sometimes invented features. So I made a rule: only what the live app can do." },
        { type: "p", text: "Other mistakes became rules too. After hand-made copies of components slipped in, a component check had to pass before anything moved on. After two sessions wrote to the same page, each page got one owner." },
        {
          type: "more",
          title: "See the app map",
          blocks: [{ type: "image", img: { src: `${O}05-information-architecture.png`, alt: "OHA's information architecture and user flows", caption: "Five tabs and nine flows, with edge cases under each step." } }]
        },
        {
          type: "more",
          title: "See the design system",
          blocks: [
            { type: "p", text: "One library, light and dark from day one. Red means live or an error, yellow means someone has to act, green means confirmed." },
            {
              type: "gallery",
              imgs: [
                { src: `${O}31-ds-foundations.png`, alt: "Design system foundations" },
                { src: `${O}34-ds-matchcard-variants.png`, alt: "Match card variants" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "Ready to build, and ready to be proven wrong",
      blocks: [
        { type: "stats", items: [{ value: "14", label: "modules ready for development" }, { value: "66", label: "user stories" }, { value: "859", label: "test cases" }] },
        { type: "p", text: "The redesign hasn't shipped, so these are bets, not results. Each one has a number that can prove it wrong." },
        {
          type: "rows",
          items: [
            { k: "Shorter sign-up", v: "More people finish it, and they reach Home sooner." },
            { k: "First steps", v: "More new players have a match in their first 14 days." },
            { k: "Repeat and share", v: "Organisers create more matches each month." },
            { k: "Clear ways to join", v: "Fewer teams with only one player." },
            { k: "All of it", v: "The 11% who come back the next week moves towards one in four." }
          ]
        },
      ]
    },
    {
      id: "learned",
      label: "What I learned",
      title: "Scope is a design tool",
      blocks: [
        { type: "list", items: [
          "“Only what the live app can do” made the work smaller, faster and easier for engineers to trust.",
          "Trust is won in edge cases. Writing 65 rules before drawing saved whole rounds later.",
          "AI multiplies the process you give it, good or bad. The speed came from strict checks.",
          "Next time, I'd test with players before building in Figma. The test is ready: five players, three organisers, twelve tasks."
        ] }
      ]
    }
  ],
  next: { slug: "swispy", label: "From the till to the box" }
};

const swispy: CaseStudy = {
  slug: "swispy",
  client: "Swispy",
  era: "After AI",
  title: "From the till to the box",
  summary: "A dessert shop in Istanbul needed a website people enjoy and a money system people trust. I designed and built both.",
  status: "Store live",
  accent: "#ff6fa0",
  devices: [
    { kind: "browser", src: `${S}store-riso-hero-desktop.webp`, alt: "The Swispy store home page" },
    { kind: "phone", src: `${S}store-riso-home-phone-ar.webp`, alt: "The store in Arabic on a phone" }
  ],
  facts: [
    { k: "Role", v: "Product designer and engineer" },
    { k: "When", v: "November 2026 to now" },
    { k: "Languages", v: "Turkish, Arabic, English, and Russian in the store" },
    { k: "Tools", v: "Claude Code, Next.js, Gemini" }
  ],
  tldr: [
    { k: "Problem", v: "Customers in four languages, and a team that needed real control of its money." },
    { k: "What I did", v: "One system with two faces: a playful store, and a calm dashboard built on a single ledger." },
    { k: "Result", v: "The store is live at swispy.online. The dashboard covers payments, approvals, cash closing and reports." }
  ],
  strip: [
    { pose: "think", cap: "Four languages, and money in tools that spoke none of them.", sfx: "hmm..." },
    { pose: "point", cap: "Owner, accountant, cashier. Three jobs, one system.", sfx: "AH-HA!" },
    { pose: "shrug", cap: "A playful store and a calm dashboard. On purpose.", sfx: "SO..." },
    { pose: "idle", cap: "One module at a time, with Claude Code.", sfx: "CLACK" },
    { pose: "jump", cap: "Store live, one ledger, in Arabic too.", sfx: "SHIP IT!" }
  ],
  showcase: [
    { title: "Build a box", text: "Tap a treat and it drops in. You close the box yourself, so a half-filled one never lands in the cart.", img: { src: `${S}store-riso-box-builder.webp`, alt: "The box builder" } },
    { title: "See the day's money", text: "Every number on this screen comes from the same ledger. The data here is a demo.", img: { src: `${S}dash-home.webp`, alt: "The dashboard home with demo data" } }
  ],
  chapters: [
    {
      id: "context",
      label: "Context",
      title: "A sweet shop with a serious problem",
      blocks: [
        { type: "p", text: "Swispy sells donuts, cookies, brownies and boxes in Istanbul. People order in Turkish, Arabic, English and Russian. Behind the counter, the team has to see every lira, approve big spending and close the till honestly." },
        { type: "p", text: "So this was never only a website. It is a shop window and a money system on one backend, built so that other shops can use it later. Swispy is the first." },
        {
          type: "rows",
          items: [
            { k: "The owner", v: "Sees all the money, approves big payments, wants the day's picture on a phone." },
            { k: "The cashier", v: "Closes the till at the end of a long day." },
            { k: "The accountant", v: "Needs reports that match their own books." }
          ]
        },
        { type: "p", text: "These people come from how the shop works, not from formal interviews." }
      ]
    },
    {
      id: "store",
      label: "The store",
      title: "Three kinds of customer, three doors",
      blocks: [
        {
          type: "rows",
          items: [
            { k: "Order treats", v: "Something sweet, today. Menu, box, checkout." },
            { k: "Plan an occasion", v: "A birthday or an engagement. Date, headcount, then a confirmation on WhatsApp." },
            { k: "For business", v: "A café or a hotel. A short form that lands in the dashboard." }
          ]
        },
        { type: "flow", title: "Someone who wants a treat", steps: ["Menu", "Box builder", "Close the box", "Cart", "Checkout"] },
        { type: "flow", title: "Someone planning a party", steps: ["Occasion", "Date and headcount", "Party builder", "WhatsApp"] },
        { type: "p", text: "I tried five visual styles and chose riso print: pink and berry inks on cream, with a cast of dessert mascots." },
        {
          type: "compare",
          before: { src: `${S}store-street-home-desktop.webp`, alt: "The street style I didn't choose" },
          after: { src: `${S}store-riso-home-desktop.webp`, alt: "The riso style I chose" },
          caption: "Drag to compare the street style I dropped with the riso style I kept."
        },
        { type: "gallery", imgs: [
          { src: `${S}store-riso-home-phone-ar.webp`, alt: "The store in Arabic on a phone", caption: "The store in Arabic, right to left", tall: true },
          { src: `${S}store-riso-inner-pages.webp`, alt: "Inner pages of the store", caption: "The inner pages" }
        ] }
      ]
    },
    {
      id: "money",
      label: "The money",
      title: "One ledger, so the numbers can't disagree",
      blocks: [
        { type: "flow", title: "The rule behind everything", steps: ["A sale, an expense, a transfer", "One balanced entry", "Balances", "Reports", "Home"] },
        { type: "p", text: "Each action that moves money writes one balanced entry. Balances and reports are read from those entries, never typed in twice." },
        {
          type: "decisions",
          items: [
            { q: "How should a cashier close the till?", choice: "Count without seeing the expected amount", why: "You can't aim for a number you don't know. Big differences alert the owner." },
            { q: "Who approves a big payment?", choice: "Always a second person", why: "Problems show up before anyone waits, and nobody approves their own request." },
            { q: "What happens to a mistake?", choice: "It's reversed, never deleted", why: "The history stays honest.", tradeoff: "Fixing something takes one more step." }
          ]
        },
        { type: "p", text: "The accountant gets profit and loss, a balance sheet and cash flow, compared month by month, and exported to Excel or PDF in Arabic as well. The lira is the base currency, and each amount keeps its original currency and that day's official rate." },
        {
          type: "more",
          title: "See closing, approvals and reports",
          blocks: [
            {
              type: "gallery",
              imgs: [
                { src: `${S}dash-closing.webp`, alt: "Cash closing with past differences", caption: "Cash closing, the owner's view" },
                { src: `${S}dash-approvals.webp`, alt: "The approvals queue", caption: "Approvals" },
                { src: `${S}dash-reports.webp`, alt: "The profit and loss report", caption: "Profit and loss" }
              ]
            },
            { type: "p", text: "All screens use demo data." }
          ]
        }
      ]
    },
    {
      id: "people",
      label: "For the team",
      title: "Built for people who don't like software",
      blocks: [
        { type: "p", text: "The dashboard is Arabic first and works on a phone. A “Guide me” button walks people through each screen, with 23 tours that remember where they stopped." },
        { type: "p", text: "Small words matter when money is involved. “Void” and “cancel” look alike, so they read differently in every language." },
        {
          type: "gallery",
          imgs: [
            { src: `${S}dash-tour.webp`, alt: "A guided tour in progress", caption: "“Guide me” in progress" },
            { src: `${S}dash-ar-phone.webp`, alt: "The dashboard in Arabic on a phone", caption: "Arabic, right to left", tall: true }
          ]
        }
      ]
    },
    {
      id: "process",
      label: "Process",
      title: "One module at a time",
      blocks: [
        { type: "p", text: "The client signed off a clickable prototype in week two. After that, each release was one module, checked against the client's own list." },
        {
          type: "rows",
          items: [
            { k: "Try", v: "The client gets a trial copy with its own data, which can be reset." },
            { k: "Test", v: "A guide in Arabic gives them tasks to try and ends with feedback." },
            { k: "Change", v: "Editable transactions with history, clearer Arabic, categories in two levels." },
            { k: "Protect", v: "Automatic checks that every tour and every translation exists." }
          ]
        },
        { type: "p", text: "Claude Code built it with me, and Gemini drew the mascots. I reviewed each module, cleaned up the drawings by hand, and made every decision about money, roles and scope." }
      ]
    },
    {
      id: "linked",
      label: "One system",
      title: "Two faces, one backend",
      blocks: [
        { type: "flow", title: "What happens to an order", steps: ["Day, time, pickup or delivery", "Order number", "WhatsApp to the shop", "Confirmed", "Ready", "Done"] },
        { type: "p", text: "The shop edits products, prices and seasonal boxes in the dashboard, and the website follows. A product that is switched off, or a season that has ended, can't be ordered." },
        { type: "p", text: "The two sides look nothing alike, on purpose. One sells treats. The other has to be trusted with money." }
      ]
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "The store is open. The link is next",
      blocks: [
        { type: "p", text: "The shop runs its website from the dashboard: products, prices, seasonal boxes. Orders and business leads come back to the same place." },
        { type: "p", text: "One gap remains. A finished order doesn't reach the ledger or the stock by itself yet. That's the next phase." }
      ]
    }
  ],
  next: { slug: "blink-merge", label: "Two apps, one person" }
};

export const caseStudies: CaseStudy[] = [blinkCases[0], oha, swispy, ...blinkCases.slice(1)];
