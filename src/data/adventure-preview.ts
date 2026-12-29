/**
 * Copy for the adventure-style hero prototype (/preview/adventure).
 * Facts come from docs/BRIEF.md only. Jokes are tone, not claims.
 * DRAFT: Khaled to review every line before anything goes live.
 */

import { portfolio } from "@/data/portfolio";

export type DialogueChoice =
  | { id: string; label: string; to: string }
  | { id: string; label: string; href: string };

export type DialogueNode = {
  lines: string[];
  choices: DialogueChoice[];
};

export const adventurePreview = {
  speaker: "Khaled",
  timeZone: "Europe/Istanbul",
  cityLabel: "Istanbul",
  characterLabel: "Poke Khaled",
  characterNote: "Placeholder drawing. Final character art to come from Khaled.",
  skipHint: "Click the box or press Enter to skip",
  continueHint: "Click the box or press Enter to continue",
  keyHint: "Press 1, 2 or 3",
  sound: {
    on: "Sound on",
    off: "Sound off"
  },
  startNode: "greet",
  nodes: {
    greet: {
      lines: [
        "Oh, hey. Didn’t see you come in.",
        "I’m Khaled. I design products and the systems behind them, from Istanbul.",
        "Design systems, SaaS dashboards, web and mobile apps. What brings you here?"
      ],
      choices: [
        { id: "work", label: "Show me your work", href: "/preview/identity#work" },
        { id: "who", label: "Who are you, really?", to: "who" },
        { id: "talk", label: "Let’s talk", to: "talk" }
      ]
    },
    who: {
      lines: [
        "I came up through web development and branding before landing in product design.",
        "I’ve led a team of three designers, and these days Claude is part of how I explore ideas, audit interfaces and test variants.",
        "Short version: I care how it works as much as how it looks."
      ],
      choices: [
        { id: "work", label: "Fine, show me the work", href: "/preview/identity#work" },
        { id: "talk", label: "Let’s talk", to: "talk" },
        { id: "back", label: "Start over", to: "greet" }
      ]
    },
    talk: {
      lines: [
        "A person of taste. Drop me a line and I’ll get back to you."
      ],
      choices: [
        { id: "email", label: "Write an email", href: `mailto:${portfolio.footer.email}` },
        { id: "work", label: "See the work first", href: "/preview/identity#work" },
        { id: "back", label: "Start over", to: "greet" }
      ]
    }
  } satisfies Record<string, DialogueNode>,
  // Lines for when the visitor clicks the character. Cycles in order.
  pokeLines: [
    "Careful. I bruise easily. Pixel-perfectly.",
    "Still here. Still aligning things to an 8-point grid.",
    "You know there’s a whole portfolio behind me, right?",
    "Okay, okay. I’ll wave. Happy?"
  ]
} as const;
