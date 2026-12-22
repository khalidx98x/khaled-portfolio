"use client";

import { useEffect, useRef } from "react";

/** Line boil for the character: noise that re-seeds a few times a second. Still under reduced motion. */
export function ComicDefs() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const noise = ref.current?.querySelector("feTurbulence");
    if (!noise || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seed = 1;
    const timer = window.setInterval(() => {
      seed = (seed % 3) + 1;
      noise.setAttribute("seed", String(seed));
    }, 160);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <svg aria-hidden="true" focusable="false" height="0" ref={ref} style={{ position: "absolute" }} width="0">
      <defs>
        <filter height="130%" id="comic-boil" width="130%" x="-15%" y="-15%">
          <feTurbulence baseFrequency="0.02" numOctaves="1" result="n" seed="1" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
