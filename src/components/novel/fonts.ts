import {
  Anton,
  Architects_Daughter,
  Archivo,
  Bricolage_Grotesque,
  Fredericka_the_Great,
  Gochi_Hand,
  Grenze_Gotisch,
  IM_Fell_English,
  Kalam,
  Londrina_Solid,
  Patrick_Hand,
  Permanent_Marker,
  Rammetto_One,
  Short_Stack,
  Titan_One,
  Zilla_Slab
} from "next/font/google";

/* Base set (ink sketchbook) */
const marker = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--font-marker", display: "swap" });
const poster = Anton({ subsets: ["latin"], weight: "400", variable: "--font-poster", display: "swap" });
const body = Archivo({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head", display: "swap" });
const sketch = Londrina_Solid({ subsets: ["latin"], weight: ["400", "900"], variable: "--font-sketch", display: "swap" });
const hand = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-hand", display: "swap" });

/* Zine: bubbly sticker lettering and a clean hand print */
const zineHead = Titan_One({ subsets: ["latin"], weight: "400", variable: "--font-zine-head", display: "swap" });
const zineBody = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--font-zine-body", display: "swap" });

/* Codex: a readable gothic, an old printed roman and a quill hand */
const codexHead = Grenze_Gotisch({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-codex-head", display: "swap" });
const codexBody = IM_Fell_English({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-codex-body", display: "swap" });
const codexHand = Architects_Daughter({ subsets: ["latin"], weight: "400", variable: "--font-codex-hand", display: "swap" });

/* Retro: extruded 70s display and a magazine slab */
const retroHead = Rammetto_One({ subsets: ["latin"], weight: "400", variable: "--font-retro-head", display: "swap" });
const retroBody = Zilla_Slab({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--font-retro-body", display: "swap" });

/* Journal: sketched engraved caps, a legible hand print and loose notes */
const journalHead = Fredericka_the_Great({ subsets: ["latin"], weight: "400", variable: "--font-journal-head", display: "swap" });
const journalBody = Short_Stack({ subsets: ["latin"], weight: "400", variable: "--font-journal-body", display: "swap" });
const journalHand = Gochi_Hand({ subsets: ["latin"], weight: "400", variable: "--font-journal-hand", display: "swap" });

/** Every font variable the novel site and its case pages use, as one className. */
export const novelFonts = [
  marker,
  poster,
  body,
  head,
  sketch,
  hand,
  zineHead,
  zineBody,
  codexHead,
  codexBody,
  codexHand,
  retroHead,
  retroBody,
  journalHead,
  journalBody,
  journalHand
]
  .map((f) => f.variable)
  .join(" ");
