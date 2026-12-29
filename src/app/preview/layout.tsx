import type { Metadata } from "next";
import type { ReactNode } from "react";

/** Every preview stays out of search results. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return children;
}
