import type { CSSProperties, ReactNode } from "react";
import type { StickerName } from "@/data/site-preview";
import styles from "@/app/preview/site/site.module.css";

/**
 * Placeholder sticker set: thick ink outline, flat fills, one highlight.
 * Swap these for the final illustration set without touching the layout.
 */
const art: Record<StickerName, ReactNode> = {
  tea: (
    <>
      <ellipse cx="24" cy="41" rx="15" ry="4" fill="var(--mustard)" />
      <path d="M15 8h18c0 7-5 10-5 16s5 9 5 16H15c0-7 5-10 5-16S15 15 15 8z" fill="var(--tea)" />
      <path d="M15 8h18c-.3 2-1 3.6-1.8 5H16.8C16 11.6 15.3 10 15 8z" fill="#fff" />
      <path d="M19 17c.6 2.4 2 4 2 7" stroke="#fff" fill="none" />
    </>
  ),
  spark: (
    <path d="M24 3c2 13 8 19 21 21-13 2-19 8-21 21-2-13-8-19-21-21 13-2 19-8 21-21z" fill="var(--mustard)" />
  ),
  sword: (
    <g transform="rotate(40 24 24)">
      <path d="M24 2l3.5 5v23h-7V7z" fill="#e3e5e8" />
      <path d="M24 9v19" stroke="#fff" fill="none" />
      <rect x="13" y="30" width="22" height="5" rx="2.5" fill="var(--mustard)" />
      <rect x="21.5" y="35" width="5" height="8" fill="var(--leather)" />
      <circle cx="24" cy="45" r="2.8" fill="var(--mustard)" />
    </g>
  ),
  potion: (
    <>
      <rect x="18.5" y="2.5" width="11" height="6" rx="1.5" fill="var(--leather)" />
      <path d="M20 8.5h8v6.5a14 14 0 1 1-8 0z" fill="#fff" />
      <path d="M10.6 30h26.8a13.4 13.4 0 0 1-26.8 0z" fill="var(--teal)" stroke="none" />
      <path d="M20 8.5h8v6.5a14 14 0 1 1-8 0z" fill="none" />
      <circle cx="20" cy="35" r="1.8" fill="#fff" stroke="none" />
      <circle cx="27" cy="38" r="1.2" fill="#fff" stroke="none" />
    </>
  ),
  pencil: (
    <>
      <path d="M12 30L34 8l6 6-22 22z" fill="var(--mustard)" />
      <path d="M12 30l6 6-10 4z" fill="#fff" />
      <path d="M9.6 36l2.4 2.4-4 1.6z" fill="var(--ink)" />
      <path d="M34 8l3-3a3 3 0 0 1 4.2 0l1.8 1.8a3 3 0 0 1 0 4.2l-3 3z" fill="var(--red)" />
    </>
  ),
  chart: (
    <>
      <rect x="5" y="6" width="38" height="36" rx="5" fill="#fff" />
      <rect x="12" y="27" width="6" height="9" fill="var(--teal)" />
      <rect x="21" y="19" width="6" height="17" fill="var(--mustard)" />
      <rect x="30" y="12" width="6" height="24" fill="var(--red)" />
    </>
  ),
  wrench: (
    <path
      d="M31 4a11 11 0 0 0-10.4 14.6L6.4 32.8a4.5 4.5 0 0 0 6.4 6.4L27 25a11 11 0 0 0 14.6-10.4l-6.1 3.4-5.2-1.6-1.6-5.2L32 5z"
      fill="#e3e5e8"
    />
  ),
  seal: (
    <>
      <path
        d="M24 4l4 3.4 5.2-.6 2.2 4.8 4.8 2.2-.6 5.2L43 23l-3.4 4 .6 5.2-4.8 2.2-2.2 4.8-5.2-.6L24 42l-4-3.4-5.2.6-2.2-4.8-4.8-2.2.6-5.2L5 23l3.4-4-.6-5.2 4.8-2.2 2.2-4.8 5.2.6z"
        fill="var(--red)"
      />
      <circle cx="24" cy="23" r="10" fill="none" stroke="#7d1d14" />
      <text x="24" y="28.5" fill="#fff" stroke="none" fontSize="15" fontWeight="800" textAnchor="middle">
        K
      </text>
    </>
  )
};

type StickerProps = {
  name: StickerName;
  label?: string;
  tilt?: number;
  className?: string;
  style?: CSSProperties;
};

export function Sticker({ name, label, tilt = 0, className, style }: StickerProps) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={`${styles.sticker} ${className ?? ""}`}
      role={label ? "img" : undefined}
      style={{ ...style, rotate: `${tilt}deg` }}
    >
      <svg viewBox="0 0 48 48">{art[name]}</svg>
    </span>
  );
}
