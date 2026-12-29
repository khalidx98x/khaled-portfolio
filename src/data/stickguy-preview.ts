/**
 * Copy for the stick guy prototype (/preview/stickguy).
 * Lines are tone, not claims. DRAFT: Khaled to review every line.
 */

import { portfolio } from "@/data/portfolio";

export const stickguyPreview = {
  brand: "khaled",
  tagline: "Product person. Designs it, builds it.",
  cta: { label: "Hire the guy", href: `mailto:${portfolio.footer.email}` },
  hero: {
    note: "the name’s Khaled. the job’s all of them.",
    title: ["I design it.", "I build it.", "I ship it."],
    body: "Product person. Research, design, code and launch, handled by the same guy. The full package, no assembly required."
  },
  stage: {
    label: "Khaled’s stick guy. Click him to knock him over, click the floor to make him run there.",
    hint: "poke him",
    keyHint: "Enter knocks him over. Arrow keys make him run."
  },
  /** Clicks he shrugs off before he can be knocked over or dragged. */
  resist: 2,
  /** Said when he dodges a click (or a grab) he isn't ready for. */
  refuseLines: ["Don’t.", "I said don’t.", "Hands where I can see them."],
  /** Said while you're dragging him around. */
  dragLines: [
    "Put me down.",
    "This was not in the brief.",
    "Okay. I see the vision. Still, put me down.",
    "Careful. I’m the whole team.",
    "You break it, you hire it."
  ],
  /** One line per fall, in order, then it loops. */
  lines: [
    "Told you not to.",
    "Hey. Hands off the merchandise.",
    "I fall, I get up. Same as shipping.",
    "That’s a bug. I’ll log it.",
    "Still standing. Mostly.",
    "You click, I fall. Solid feedback loop.",
    "Product person. Not a stunt person.",
    "The full package. Slightly dented.",
    "Again? Fine. I’ll write a test for this.",
    "Okay, you’ve tested the fall. Now test the hire button.",
    "Got a product? I’ve got time."
  ],
  clients: {
    title: "Worked on platforms for",
    logos: portfolio.logoSets.flat()
  }
};
