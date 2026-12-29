"use client";

import { useEffect, useRef } from "react";

/**
 * The "line boil" filter: noise that re-seeds a few times a second so the
 * drawings wobble like a hand-drawn loop. Reduced motion keeps it still.
 */
export function LabDefs() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const noise = Array.from(svg.querySelectorAll("feTurbulence"));
    let seed = 1;
    const timer = window.setInterval(() => {
      seed = (seed % 3) + 1;
      noise.forEach((n, i) => n.setAttribute("seed", String(seed + i * 7)));
    }, 160);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <svg aria-hidden="true" focusable="false" height="0" ref={ref} style={{ position: "absolute" }} width="0">
      <defs>
        <filter height="130%" id="lab-boil" width="130%" x="-15%" y="-15%">
          <feTurbulence baseFrequency="0.035" numOctaves="2" result="n" seed="1" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter height="130%" id="lab-boil-art" width="130%" x="-15%" y="-15%">
          <feTurbulence baseFrequency="0.02" numOctaves="1" result="n" seed="1" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <pattern height="6" id="lab-tone" patternUnits="userSpaceOnUse" width="6">
          <circle cx="1.5" cy="1.5" fill="#121110" r="1.05" />
          <circle cx="4.5" cy="4.5" fill="#121110" r="1.05" />
        </pattern>
      </defs>
    </svg>
  );
}
