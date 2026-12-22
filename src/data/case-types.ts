/** Shapes for the case studies. The words live in case-studies.ts and case-studies-blink.ts. */

export type Img = { src: string; alt: string; caption?: string; tall?: boolean; w?: number; h?: number };
export type Device = { kind: "phone" | "browser"; src: string; alt: string };
export type Row = { k: string; v: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  /** name on the left, one line on the right */
  | { type: "rows"; items: Row[] }
  | { type: "stats"; items: { value: string; label: string }[]; note?: string }
  /** the one line to remember from a chapter */
  | { type: "quote"; text: string }
  /** a kept place for something that can't be shown yet */
  | { type: "slot"; text: string }
  | { type: "image"; img: Img }
  | { type: "gallery"; imgs: Img[] }
  | { type: "compare"; before: Img; after: Img; caption: string }
  /** part, before, after */
  | { type: "changes"; rows: [string, string, string][] }
  | { type: "decisions"; items: { q: string; choice: string; why: string; tradeoff?: string }[] }
  | { type: "flow"; title: string; steps: string[] }
  /** detail for people who want it, closed by default */
  | { type: "more"; title: string; blocks: Block[] };

export type Chapter = {
  id: string;
  /** one or two words for the chapter list */
  label: string;
  /** a takeaway, so the headings alone tell the story */
  title: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  era?: "Before AI" | "After AI";
  title: string;
  summary: string;
  /** one line for the case index */
  status: string;
  accent: string;
  hero?: Img;
  devices?: Device[];
  /** four at most */
  facts: Row[];
  /** the process in five comic panels: a pose from novelFrames, a line, a sound */
  strip?: { pose: string; cap: string; sfx: string }[];
  /** problem, move, result */
  tldr: Row[];
  showcase: { title: string; text: string; img?: Img; devices?: Device[] }[];
  chapters: Chapter[];
  /** open questions, kept in src/data/private/ and shown at the end of the page in development only */
  todo?: string[];
  next: { slug: string; label: string };
  /** a local draft, never in a build */
  held?: boolean;
};
