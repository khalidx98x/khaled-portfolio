"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { savedStyle, type StyleId } from "./sfx";

/** The current site style, kept in sync with the picker (and the saved choice on load). */
export function useNovelStyle(): StyleId {
  const [style, setStyle] = useState<StyleId>("ink");
  useEffect(() => {
    const id = requestAnimationFrame(() => setStyle(savedStyle()));
    const on = (e: Event) => setStyle((e as CustomEvent<StyleId>).detail);
    window.addEventListener("novel-style", on);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("novel-style", on);
    };
  }, []);
  return style;
}

/** Path of a style's own asset, e.g. hero, logo, icons/work. */
export function styleAsset(style: StyleId, name: string) {
  return `/media/novel/styles/${style}/${name}.webp`;
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** asset name inside the style folder, e.g. "hero" or "icons/work" */
  name: string;
  /** what the ink style (and any style missing the file) shows */
  fallback: string;
};

/**
 * An image that swaps with the site style. Ink uses the base art; other styles
 * load their own file and fall back to the base art if it does not exist yet.
 */
export function StyleImg({ name, fallback, alt = "", ...rest }: Props) {
  const style = useNovelStyle();
  const [failed, setFailed] = useState<string | null>(null);
  const want = style === "ink" ? fallback : styleAsset(style, name);
  const src = failed === want ? fallback : want;
  return <img alt={alt} data-style={style} onError={() => setFailed(want)} src={src} {...rest} />;
}
