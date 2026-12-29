/* eslint-disable @next/next/no-img-element */

import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** kept from the style-switching days; the site has one look now */
  name?: string;
  fallback: string;
};

/** A piece of the site's art. */
export function StyleImg({ name, fallback, alt = "", ...rest }: Props) {
  void name;
  return <img alt={alt} src={fallback} {...rest} />;
}
