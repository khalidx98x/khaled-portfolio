import { portfolio } from "@/data/portfolio";
import { caseStudies } from "@/data/case-studies";

/**
 * "Night shift": the painted version of the site. You ride a lift down through a
 * city; every floor is one place he works. All copy lives here. Case titles and
 * summaries come from the case studies, so they never drift apart.
 */
const A = "/media/night/";
const file = (slug: string, thumb: string) => {
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) throw new Error(`night-site: no case called ${slug}`);
  return { slug, title: c.title, summary: c.summary, thumb: `/media/novel/thumbs/${thumb}.webp`, href: `/preview/novel/case/${slug}` };
};

export const night = {
  name: "Khaled",
  scenes: [
    { id: "roof", src: `${A}roof.webp`, depth: `${A}roof-d.webp`, focus: 0.6 },
    { id: "event", src: `${A}event.webp`, depth: `${A}event-d.webp`, focus: 0.62 },
    { id: "pitch", src: `${A}pitch.webp`, depth: `${A}pitch-d.webp`, focus: 0.62 },
    { id: "shop", src: `${A}shop.webp`, depth: `${A}shop-d.webp`, focus: 0.7 },
    { id: "dawn", src: `${A}dawn.webp`, depth: `${A}roof-d.webp`, focus: 0.6 }
  ],
  roof: {
    lift: "Rooftop",
    title: "I design it. I build it. I ship it.",
    text: "I'm Khaled, a product designer who also writes the code. Come down, I'll show you where I work.",
    cta: "Take the lift down",
    hello: "Oh, hi!"
  },
  floors: [
    {
      id: "event",
      lift: "Event hall",
      where: "Blink",
      title: "Where the crowd gets in",
      text: "I lead product design at Blink, the platform big events run on. Tickets, badges, guests and the team behind the doors.",
      cases: [file("blink-merge", "merge"), file("blink-tables", "tab"), file("blink-ops", "ops"), file("blink-shop", "tix")]
    },
    {
      id: "pitch",
      lift: "The pitch",
      where: "OHA",
      title: "Sunday football, sorted",
      text: "A football app for people who play for fun. I redesigned all of it while it was live.",
      cases: [file("oha", "oha")]
    },
    {
      id: "shop",
      lift: "Sweet shop",
      where: "Swispy",
      title: "Sweets in front, money in the back",
      text: "A dessert shop in Istanbul. I designed and built the store, and the system that counts every lira.",
      cases: [file("swispy", "swispy")]
    }
  ],
  dawn: {
    lift: "Sunrise",
    title: "Shift's over. What are we building next?",
    text: "Tell me what you're making. I read every message myself.",
    cta: "Write to me",
    href: `mailto:${portfolio.footer.email}`,
    again: "Back to the roof"
  },
  read: "Read the case"
};
