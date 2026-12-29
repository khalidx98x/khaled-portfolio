import { portfolio } from "@/data/portfolio";

/** "The long walk": a frozen valley, an old wolf, and three lights by the river. All copy lives here. */
const A = "/media/walk/";

export const walk = {
  name: "Khaled",
  scenes: [{ id: "ledge", src: `${A}valley.webp`, depth: `${A}valley-d.webp`, focus: 0.62 }],
  wolf: { open: `${A}wolf.webp`, shut: `${A}wolf-blink.webp`, label: "An old wolf in a red scarf. Press to pet him.", hello: "He likes you." },
  man: `${A}man.webp`,
  title: "It's a long walk from idea to launch.",
  text: "I'm Khaled. I design the product, write the code, and stay until it ships. The lights by the river are my work.",
  cta: { label: "See the work", href: "/preview/novel/case" },
  contact: { label: "Write to me", href: `mailto:${portfolio.footer.email}` }
};
