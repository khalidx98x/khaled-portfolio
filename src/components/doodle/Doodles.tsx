/**
 * Hand-inked doodles for the journal pages. Black ink, paper fills,
 * hatching from the shared #hatch pattern and grey wash from #tone.
 * Strokes that should "draw in" carry pathLength=1 and the .draw class.
 */

type DoodleProps = { className?: string };

const ink = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};
const svgBase = { "aria-hidden": true, focusable: false } as const;
const PAPER = "var(--paper-hi)";

/** A seeded random, so the server and browser draw the same tangle. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/* ------------------------------------------------------------------ */
/* Hero: crossed wires. Tubes of thought looping out of his head.     */
/* ------------------------------------------------------------------ */

function wirePath(seed: number, startX: number) {
  const rand = seeded(seed);
  let x = startX;
  let y = 262;
  let d = `M${x} ${y}`;
  // straight up out of the head first
  d += ` C${x} ${y - 30} ${x + (rand() - 0.5) * 40} ${y - 50} ${x + (rand() - 0.5) * 30} ${y - 70}`;
  x = x + (rand() - 0.5) * 30;
  y -= 70;
  for (let i = 0; i < 5; i++) {
    const nx = Math.min(370, Math.max(30, x + (rand() - 0.5) * 300));
    const ny = Math.min(190, Math.max(26, y + (rand() - 0.62) * 170));
    const loop = 60 + rand() * 70;
    d += ` C${(x + (rand() - 0.5) * loop * 3).toFixed(1)} ${(y - loop).toFixed(1)} ${(nx + (rand() - 0.5) * loop * 3).toFixed(1)} ${(ny + loop).toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
    x = nx;
    y = ny;
  }
  return d;
}

export function Wires({ className }: DoodleProps) {
  const strands = [
    { seed: 11, x: 188 },
    { seed: 29, x: 198 },
    { seed: 61, x: 207 },
    { seed: 83, x: 214 }
  ].map((s) => wirePath(s.seed, s.x));
  return (
    <svg className={className} viewBox="0 0 400 340" {...svgBase}>
      {/* each strand is a tube: ink edge, paper core, a thin centre line */}
      {strands.map((d) => (
        <g key={d}>
          <path d={d} {...ink} pathLength={1} strokeWidth={11} />
          <path d={d} {...ink} stroke={PAPER} strokeWidth={7.4} />
          <path d={d} {...ink} opacity={0.55} strokeDasharray="1 5" strokeWidth={1} />
        </g>
      ))}
      {/* shoulders and head, where all of it starts */}
      <path d="M150 340 q2 -40 50 -42 q48 2 50 42 z" fill="currentColor" />
      <circle cx="200" cy="270" fill={PAPER} r="30" stroke="currentColor" strokeWidth={2.6} />
      <path
        d="M171 272 q-6 -22 8 -31 q10 -9 26 -4 q6 -8 12 -3 q-2 4 -6 6 q14 3 13 16 q-8 -6 -14 -3 q-6 -5 -13 0 q-4 -4 -9 1 q-2 8 -7 9 q-4 2 -6 9 z"
        fill="currentColor"
      />
      <ellipse cx="193" cy="276" fill="currentColor" rx="2.4" ry="3.2" />
      <ellipse cx="208" cy="276" fill="currentColor" rx="2.4" ry="3.2" />
      <path d="M195 287 q5 3 10 0" {...ink} strokeWidth={2} />
    </svg>
  );
}

/** The little arrow-and-flower stems between the hero panels. */
export function Sprout({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 20 120" {...svgBase}>
      <g {...ink} strokeWidth={1.6}>
        <circle cx="10" cy="8" fill={PAPER} r="4" />
        <path d="M10 12 V112 M5 30 l5 6 l5 -6 M5 60 l5 6 l5 -6 M5 90 l5 6 l5 -6 M10 112 l-4 -5 M10 112 l4 -5" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hero side panels                                                    */
/* ------------------------------------------------------------------ */

export function Sketchbook({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 120 96" {...svgBase}>
      <g {...ink} strokeWidth={1.8}>
        <path className="draw" d="M24 10 h64 q4 0 4 4 v70 q0 4 -4 4 h-64 z" fill={PAPER} pathLength={1} />
        <path d="M24 10 v78" strokeWidth={3} />
        <path d="M18 20 h10 M18 34 h10 M18 48 h10 M18 62 h10 M18 76 h10" />
        <rect fill={PAPER} height="14" rx="2" width="38" x="42" y="22" />
        <path d="M80 50 q-12 10 -26 6 M44 66 q14 -6 26 2" strokeDasharray="2 4" />
      </g>
      <text className="ink-label" fill="currentColor" fontSize="9" x="47" y="32">
        SKETCH
      </text>
      <g {...ink} strokeWidth={1.6}>
        <path d="M96 70 l14 -40 l6 2 l-14 40 z" fill="url(#hatch)" />
        <path d="M96 70 l2 8 l4 -6" />
      </g>
    </svg>
  );
}

export function Laptop({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 120 96" {...svgBase}>
      <g {...ink} strokeWidth={1.8}>
        <path className="draw" d="M26 18 h68 q3 0 3 3 v44 h-74 v-44 q0 -3 3 -3 z" fill={PAPER} pathLength={1} />
        <rect fill="url(#tone)" height="38" width="62" x="29" y="22" />
        <path d="M34 30 l6 5 l-6 5 M44 40 h12 M34 48 h22 M60 48 h10 M34 54 h14" stroke="var(--paper-hi)" />
        <path d="M14 66 h92 l-6 10 h-80 z" fill={PAPER} />
        <path d="M52 71 h16" />
      </g>
      <g fill="var(--marigold)" stroke="currentColor" strokeWidth={1.4}>
        <path d="M98 14 l3 6 l6 1 l-5 4 l1 6 l-5 -3 l-5 3 l1 -6 l-5 -4 l6 -1 z" />
      </g>
    </svg>
  );
}

export function Plane({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 120 96" {...svgBase}>
      <g {...ink} strokeWidth={1.8}>
        <path d="M8 84 q20 -10 28 -24 q8 -16 -6 -14 q-10 4 4 14 q14 8 34 -10" strokeDasharray="3 5" />
        <path d="M70 46 l40 -30 l-14 46 l-12 -12 z" fill={PAPER} />
        <path d="M70 46 l14 4 l26 -34 M84 50 l-2 14 l6 -6" />
        <path d="M84 50 l26 -34 l-14 46 z" fill="url(#hatch)" />
      </g>
    </svg>
  );
}

export const HERO_PANELS = [Sketchbook, Laptop, Plane];

/* ------------------------------------------------------------------ */
/* Process: one small hatched scene per step                           */
/* ------------------------------------------------------------------ */

function Listen({ className }: DoodleProps) {
  return (
    <svg className={className} preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 140" {...svgBase}>
      <rect fill="url(#tone)" height="140" width="200" />
      <g {...ink} strokeWidth={2}>
        {/* a big ear */}
        <path d="M70 36 q34 -12 40 22 q4 22 -14 30 q-10 6 -8 20 q-2 14 -18 12" fill={PAPER} />
        <path d="M82 52 q14 -6 16 10 q0 8 -8 10" />
        {/* speech bubbles coming in */}
        <path d="M128 20 h50 q6 0 6 6 v18 q0 6 -6 6 h-30 l-10 10 v-10 h-10 q-6 0 -6 -6 v-18 q0 -6 6 -6 z" fill={PAPER} />
        <path d="M134 32 h36 M134 40 h22" />
        <path d="M138 76 h40 q6 0 6 6 v12 q0 6 -6 6 h-26 l-8 8 v-8 h-6 q-6 0 -6 -6 v-12 q0 -6 6 -6 z" fill={PAPER} />
        <path d="M144 88 h26" />
        <path d="M18 100 q14 -8 24 0 M20 112 q16 -10 30 0" strokeDasharray="2 4" />
      </g>
    </svg>
  );
}

function LookCloser({ className }: DoodleProps) {
  return (
    <svg className={className} preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 140" {...svgBase}>
      <rect fill="url(#tone)" height="140" width="200" />
      <g {...ink} strokeWidth={2}>
        {/* a little flow chart */}
        <rect fill={PAPER} height="20" width="34" x="16" y="18" />
        <rect fill={PAPER} height="20" width="34" x="16" y="96" />
        <rect fill={PAPER} height="20" width="34" x="74" y="58" />
        <path d="M33 38 v58 M50 28 q24 0 24 30 M50 106 q24 0 24 -28" />
        <rect fill="url(#hatch)" height="20" width="34" x="148" y="58" />
        <path d="M108 68 h40" strokeDasharray="3 4" />
        {/* the magnifier, over the odd one out */}
        <circle cx="160" cy="66" fill="none" r="26" strokeWidth={3} />
        <path d="M178 86 l16 18" strokeWidth={7} />
      </g>
    </svg>
  );
}

function SketchIt({ className }: DoodleProps) {
  return (
    <svg className={className} preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 140" {...svgBase}>
      <rect fill="url(#tone)" height="140" width="200" />
      <g {...ink} strokeWidth={2}>
        <path d="M30 14 h104 v112 h-104 z" fill={PAPER} transform="rotate(-4 82 70)" />
        <g transform="rotate(-4 82 70)">
          <rect height="14" width="80" x="42" y="26" />
          <rect fill="url(#hatch)" height="36" width="36" x="42" y="48" />
          <path d="M86 52 h36 M86 62 h28 M86 72 h32 M42 96 h80 M42 106 h50" />
        </g>
        <path d="M150 116 l30 -80 l10 4 l-30 80 z" fill={PAPER} />
        <path d="M150 116 l2 12 l8 -8 M176 46 l10 4" />
      </g>
    </svg>
  );
}

function Build({ className }: DoodleProps) {
  return (
    <svg className={className} preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 140" {...svgBase}>
      <rect fill="url(#tone)" height="140" width="200" />
      <g {...ink} strokeWidth={2}>
        <path d="M10 126 h180" />
        <rect fill={PAPER} height="32" width="48" x="40" y="94" />
        <rect fill="url(#hatch)" height="32" width="48" x="92" y="94" />
        <rect fill={PAPER} height="32" width="48" x="66" y="58" />
        <rect fill={PAPER} height="26" width="36" x="72" y="26" transform="rotate(8 90 39)" />
        <path d="M150 18 v108 M150 18 h40 M150 30 l12 -12 M186 18 v22" />
        <path d="M186 40 l-4 6 h8 z" fill="currentColor" />
      </g>
    </svg>
  );
}

function Ship({ className }: DoodleProps) {
  return (
    <svg className={className} preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 140" {...svgBase}>
      <rect fill="url(#tone)" height="140" width="200" />
      <g {...ink} strokeWidth={2}>
        <path d="M0 108 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0" />
        <path d="M0 122 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0" opacity={0.5} />
        <path d="M54 92 h92 l-16 22 h-60 z" fill={PAPER} />
        <path d="M98 92 v-66 l34 50 z" fill={PAPER} />
        <path d="M98 30 l-30 46 h30 z" fill="url(#hatch)" />
        <path d="M98 26 l12 -6 l-12 -4" fill="var(--marigold)" />
        <circle cx="166" cy="30" fill={PAPER} r="12" />
      </g>
    </svg>
  );
}

export const STEP_SCENES = [Listen, LookCloser, SketchIt, Build, Ship];

/* ------------------------------------------------------------------ */
/* Contact: two tin cans on a string                                   */
/* ------------------------------------------------------------------ */

export function TinCans({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 900 160" preserveAspectRatio="none" {...svgBase}>
      <path
        className="draw"
        d="M96 84 C260 150 360 20 450 88 S700 30 806 84"
        fill="none"
        pathLength={1}
        stroke="var(--paper-hi)"
        strokeDasharray="1"
        strokeWidth={2}
      />
    </svg>
  );
}

export function Can({ className, flip }: DoodleProps & { flip?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 90 110" {...svgBase}>
      <g {...ink} stroke="var(--paper-hi)" strokeWidth={2.4} transform={flip ? "translate(90 0) scale(-1 1)" : undefined}>
        <path d="M20 24 l12 70 h36 l12 -70 z" fill="var(--ink)" />
        <ellipse cx="50" cy="24" fill="var(--ink)" rx="30" ry="8" />
        <path d="M24 46 h52 M28 70 h44" strokeDasharray="3 5" />
        <path d="M50 94 q10 10 30 0" />
      </g>
    </svg>
  );
}

/** A tiny hand-drawn arrow for journal notes. */
export function Arrow({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 80 40" {...svgBase}>
      <g {...ink} strokeWidth={1.8}>
        <path d="M4 8 q20 30 66 22" />
        <path d="M62 22 l9 8 l-11 5" />
      </g>
    </svg>
  );
}
