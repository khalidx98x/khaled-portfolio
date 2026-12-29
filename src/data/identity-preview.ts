export type TitleOption = {
  id: string;
  label: string;
};

export type PaletteToken = {
  name: string;
  value: string;
  use: string;
};

export type TypeSample = {
  name: string;
  spec: string;
  sample: string;
  className: "display" | "heading" | "body" | "note";
};

export const identityPreview = {
  pageTitle: "Identity preview",
  // Candidate public titles from docs/BRIEF.md. The first is shown by default.
  titleOptions: [
    { id: "design-engineer", label: "Design Engineer" },
    { id: "product-engineer", label: "Product Engineer" },
    { id: "product-design-engineer", label: "Product Design Engineer" }
  ] satisfies TitleOption[],
  titlePickerLabel: "Try a title",
  specialty:
    "Design systems, SaaS dashboards, and web and mobile products, with AI built into how I explore and test ideas.",
  measureNote: "Archivo",
  artwork: {
    src: "/media/preview/ink-event-ops.jpg",
    alt: "Original ink illustration of paths, people, and interface panels at an event",
    note: "Original ink artwork: people, paths, and the panels that guide them.",
    caption:
      "Artwork stays hand-drawn and monochrome. Magenta is reserved for annotation, so it always means “this is a design decision.”"
  },
  work: {
    title: "Work",
    intro: "Each project opens as its own case study.",
    openLabel: "Open case study"
  },
  tokens: {
    title: "System",
    intro: "The whole identity in five colors and one typeface.",
    palette: [
      { name: "Paper", value: "#F4F4F0", use: "Page background" },
      { name: "Ink", value: "#16181D", use: "Text and artwork" },
      { name: "Graphite", value: "#5B5F68", use: "Secondary text" },
      { name: "Rule", value: "#D9DAD4", use: "Dividers and table lines" },
      { name: "Proof magenta", value: "#C0185A", use: "Annotations, focus, active states" }
    ] satisfies PaletteToken[],
    type: [
      {
        name: "Display",
        spec: "Archivo 800, width 125, tight leading",
        sample: "Design Engineer",
        className: "display"
      },
      {
        name: "Heading",
        spec: "Archivo 650, width 112",
        sample: "Event Ticketing & Badge Commerce",
        className: "heading"
      },
      {
        name: "Body",
        spec: "Archivo 400, width 100, 1.6 leading, max 68 characters",
        sample:
          "Designed a white-label ticketing and badge-commerce experience within the Blink platform.",
        className: "body"
      },
      {
        name: "Annotation",
        spec: "Archivo 500, width 88, proof magenta",
        sample: "Spacing 24, aligned to the 8-point grid",
        className: "note"
      }
    ] satisfies TypeSample[]
  },
  footerNote: "Concept preview. Not linked from the live site.",
  backLink: "Back to current site"
} as const;
