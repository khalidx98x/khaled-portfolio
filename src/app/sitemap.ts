import type { MetadataRoute } from "next";
import { allCases } from "@/lib/cases";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, priority: 1 },
    { url: `${siteUrl}/case`, lastModified: now, priority: 0.8 },
    ...allCases().map((c) => ({ url: `${siteUrl}/case/${c.slug}`, lastModified: now, priority: 0.7 }))
  ];
}
