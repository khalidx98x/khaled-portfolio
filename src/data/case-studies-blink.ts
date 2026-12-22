/**
 * Blink case studies. Every figure and award is Blink's own published one, and says so.
 * Colleagues are never named, and there are no invented numbers or quotes.
 */

import type { CaseStudy } from "./case-types";

const W = "/media/work/";
const B = "/media/blink/";

const merge: CaseStudy = {
  slug: "blink-merge",
  client: "Blink",
  title: "Two apps, one person",
  summary: "Blink had one app for the crowd and another for VIPs. I worked out how both could live in a single app.",
  status: "Designed, not launched yet",
  accent: "#f3b6e6",
  devices: [
    { kind: "phone", src: `${W}attendee-schedule.png`, alt: "The attendee app's schedule" },
    { kind: "phone", src: `${W}attendee-home.png`, alt: "The attendee app's home screen for SXSW London" },
    { kind: "phone", src: `${W}attendee-map.png`, alt: "The attendee app's map of nearby sessions" }
  ],
  facts: [
    { k: "Role", v: "Product designer, UX research and merge concept" },
    { k: "For", v: "Event guests, general and VIP" },
    { k: "Platforms", v: "iOS and Android, in each client's brand" },
    { k: "Status", v: "Designed, not launched yet" }
  ],
  tldr: [
    { k: "Problem", v: "The same person could need two different apps, depending on the event." },
    { k: "What I did", v: "I researched both apps, defined the personas, and mapped what they share and what they don't." },
    { k: "Result", v: "One app design that changes with the guest, instead of one app per type of guest." }
  ],
  showcase: [],
  chapters: [
    {
      id: "problem",
      label: "Problem",
      title: "A persona is not an application",
      blocks: [
        { type: "p", text: "Someone can be a VIP at one event and a regular guest at the next. With two apps, that person had to know which one to open." },
        { type: "quote", text: "It's one user in the end. Different personas shouldn't mean different apps." }
      ]
    },
    {
      id: "approach",
      label: "Approach",
      title: "I mapped the overlap first",
      blocks: [
        { type: "p", text: "Before drawing a merged screen, I needed to know what was really different between the two." },
        {
          type: "rows",
          items: [
            { k: "Gather", v: "Collect what we knew about both apps and the people using them." },
            { k: "Define", v: "Write the personas, so each decision had a person behind it." },
            { k: "Map", v: "Separate what both guests share from what only one of them needs." },
            { k: "Merge", v: "Keep the shared parts once, then add the VIP parts around them." }
          ]
        }
      ]
    },
    {
      id: "challenge",
      label: "Hard part",
      title: "Make VIPs feel like VIPs, without breaking the app everyone else uses",
      blocks: [
        { type: "p", text: "The attendee app already worked, and it had its own structure and habits. The VIP experience had to feel personal inside it, and a regular guest should never notice something is missing." },
        { type: "slot", text: "The merged app's screens go here after launch: one app, two guests, side by side." }
      ]
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "One product to design from now on",
      blocks: [
        { type: "p", text: "The two apps are now one design. It hasn't launched, so there are no results to show yet." },
        { type: "p", text: "The attendee app on this page is the earlier one. It ran at SXSW London 2025, where Blink says it handled onboarding, schedules and recommendations." }
      ]
    }
  ],
  next: { slug: "blink-tables", label: "Tables that bend to the team" }
};

const tables: CaseStudy = {
  slug: "blink-tables",
  client: "Blink",
  era: "Before AI",
  title: "Tables that bend to the team",
  summary: "Event teams spend their day inside tables. I turned Blink's static ones into workspaces each team can shape.",
  status: "Management dashboard",
  accent: "#b9c2cf",
  hero: { src: `${B}tables.webp`, alt: "Blink's attendee table, with the filter builder open behind it" },
  facts: [
    { k: "Role", v: "Product designer" },
    { k: "For", v: "Event organisers and operations teams" },
    { k: "Platform", v: "Web dashboard" },
    { k: "Tools", v: "Figma" }
  ],
  tldr: [
    { k: "Problem", v: "The tables were fixed, but every event brings different data and different questions." },
    { k: "What I did", v: "I designed one flexible table: typed columns, nested filters, saved workspaces and clear record states." },
    { k: "Result", v: "One table pattern to reuse across the dashboard, instead of a new table for each page." }
  ],
  showcase: [
    { title: "Ask a precise question", text: "Filters combine with and / or, and can be grouped. No export to a spreadsheet needed.", img: { src: `${W}dynamic-filter.png`, alt: "The filter builder with a nested filter group" } },
    { title: "Read a row at a glance", text: "Each column shows its type, and coloured labels show who is approved, declined or not invited yet.", img: { src: `${W}dynamic-table.png`, alt: "The attendee table with status labels" } }
  ],
  chapters: [
    {
      id: "problem",
      label: "Problem",
      title: "The most complicated part of the dashboard",
      blocks: [
        { type: "p", text: "Attendees, invitees, staff and orders all end up in a table. If the table is weak, the whole dashboard feels weak." },
        { type: "p", text: "A static table shows everyone the same columns in the same order. Event teams needed to look at the same people in very different ways." }
      ]
    },
    {
      id: "design",
      label: "Design",
      title: "One table, four building blocks",
      blocks: [
        {
          type: "rows",
          items: [
            { k: "Columns", v: "Text, email, avatar, status: each type has its own icon. Fixed fields carry a lock, and new columns are added from the header." },
            { k: "Filters", v: "Start with one condition, then add more or nest a group inside." },
            { k: "Workspaces", v: "A view is saved under a name, so people come back to their own table." },
            { k: "States", v: "Approved, Declined and Not Created always look the same, everywhere." }
          ]
        },
        { type: "p", text: "The controls sit in one line above the table: search, workspace, rows, filters. The actions stay on the other side, so finding and doing don't get mixed." }
      ]
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "A pattern, not a page",
      blocks: [
        { type: "p", text: "The same logic works for any list in the dashboard. That gave developers one thing to build well, and gave organisers one thing to learn." },
        { type: "p", text: "It was all made by hand: Figma, reviews, then developer handoff. By my own estimate, one feature took two to three days this way." }
      ]
    }
  ],
  next: { slug: "blink-ops", label: "Event day, in one hand" }
};

const ops: CaseStudy = {
  slug: "blink-ops",
  client: "Blink",
  era: "Before AI",
  title: "Event day, in one hand",
  summary: "The people running an event are never at a desk. I designed the phone app that keeps them on top of guests, sessions and incidents.",
  status: "Used at live events",
  accent: "#c9bdf5",
  devices: [
    { kind: "phone", src: `${W}organizer-calendar.png`, alt: "The schedule with flights, rides and activities" },
    { kind: "phone", src: `${W}organizer-dashboard.png`, alt: "The home screen: happening now, open incidents, attendees" },
    { kind: "phone", src: `${W}organizer-activity.png`, alt: "A match with its ticket holders and seats" }
  ],
  facts: [
    { k: "Role", v: "Product designer, all of the app's design" },
    { k: "For", v: "On-site event staff" },
    { k: "When", v: "Jan to Mar 2025" },
    { k: "Tools", v: "Figma" }
  ],
  tldr: [
    { k: "Problem", v: "On event day, the answers were in a desktop dashboard and the staff were on the floor." },
    { k: "What I did", v: "I designed the whole app, from the home screen to schedules, seats, capacity and incidents." },
    { k: "Result", v: "Blink's own staff used it to look after VIP guests at live events, including Formula 1." }
  ],
  showcase: [
    { title: "Start with now", text: "Home opens on what is live, how full it is and which incidents are still open.", img: { src: `${B}ops.webp`, alt: "The Ops App in light mode: home, session capacity and attendees" } }
  ],
  chapters: [
    {
      id: "problem",
      label: "Problem",
      title: "A dashboard doesn't fit in a corridor",
      blocks: [
        { type: "p", text: "Staff stand at doors, walk between rooms and get interrupted. They need one answer quickly: where is this guest, is this room full, what just went wrong?" }
      ]
    },
    {
      id: "design",
      label: "Design",
      title: "Three questions shaped the app",
      blocks: [
        {
          type: "rows",
          items: [
            { k: "What's happening?", v: "Live sessions come first, each with a small bar that shows how full it is." },
            { k: "What's wrong?", v: "Open incidents are counted and split by severity, so the serious ones stand out." },
            { k: "Who and where?", v: "A guest's flight, ride and activities sit in one schedule. For a match, staff can see each ticket and seat." }
          ]
        },
        { type: "quote", text: "If a number was typed by a person, the screen says so." },
        { type: "p", text: "When capacity is set by hand, the count may not match real check-ins. The session page tells staff that directly, because a wrong number at a door is worse than no number." }
      ]
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "Used where mistakes are visible",
      blocks: [
        { type: "p", text: "The app looked after high-profile guests at real events. It is also part of the platform that won Blink its awards, including Best Event App at the Event Tech Live Awards 2025. That award belongs to the platform, not to me alone." }
      ]
    }
  ],
  next: { slug: "blink-shop", label: "Behind 35,000 tickets" }
};

const shop: CaseStudy = {
  slug: "blink-shop",
  client: "Blink",
  era: "Before AI",
  title: "Behind 35,000 tickets",
  summary: "Buying a pass takes a minute. Running the shop behind it is the real work. I designed ticketing and badge commerce for Blink, used by SXSW.",
  status: "Used by SXSW London",
  accent: "#8fd8f2",
  hero: { src: `${B}shop.webp`, alt: "A pass page in the Blink Shop, with the order screen of the dashboard behind it" },
  facts: [
    { k: "Role", v: "Product designer" },
    { k: "For", v: "Pass buyers, and the team behind the shop" },
    { k: "When", v: "Jun to Dec 2024" },
    { k: "Used by", v: "SXSW London" }
  ],
  tldr: [
    { k: "Problem", v: "An event sells under its own name. Its shop, orders and badges have to follow." },
    { k: "What I did", v: "I designed a white-label shop and the tools to run it: orders, payments, promotions, coupons and badges." },
    { k: "Result", v: "Blink's shop handled over 35,000 ticket sales for SXSW London 2025." }
  ],
  showcase: [],
  chapters: [
    {
      id: "problem",
      label: "Problem",
      title: "One sale, two very different users",
      blocks: [
        {
          type: "rows",
          items: [
            { k: "The buyer", v: "Wants to know what the pass opens, what it costs and how to pay. Then wants to leave." },
            { k: "The team", v: "Takes orders by hand, changes prices, sends coupons, fixes mistakes and gets every badge to the right person." }
          ]
        }
      ]
    },
    {
      id: "design",
      label: "Design",
      title: "Simple in front, complete behind",
      blocks: [
        { type: "p", text: "On the pass page, the buyer sees the badge itself, because that is what they will wear. The price includes VAT, and there is one main button." },
        { type: "flow", title: "Creating an order in the dashboard", steps: ["Channel", "Cart", "Customer", "Adjustments"] },
        { type: "p", text: "Behind the shop, an order is a short series of steps instead of one long form. Badge types, badge groups and coupons live next to it, in the same menu." },
        { type: "p", text: "Nothing is tied to one client. The shop takes the event's brand, so the buyer never feels they left the event's website." }
      ]
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "It held up at a real festival",
      blocks: [
        { type: "stats", items: [{ value: "35,000+", label: "ticket sales for SXSW London 2025" }, { value: "79", label: "live venues" }, { value: "6", label: "days of festival" }], note: "Blink's published figures for the whole platform, not my personal results." }
      ]
    }
  ],
  next: { slug: "oha", label: "Redesigning a live football app" }
};

export const blinkCases: CaseStudy[] = [merge, tables, ops, shop];
