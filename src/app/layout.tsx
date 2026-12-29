import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap"
});

const title = "Khaled Abdalqader, product designer who also writes the code";
const description =
  "Product design lead at Blink. Event platforms, dashboards, apps and stores, designed in Figma and built in code. Case studies from SXSW, OHA and Swispy.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Khaled Abdalqader" },
  description,
  applicationName: "Khaled Abdalqader",
  authors: [{ name: "Khaled Abdalqader", url: siteUrl }],
  creator: "Khaled Abdalqader",
  keywords: ["product designer", "design engineer", "UX", "event platforms", "dashboards", "Istanbul", "Figma", "Next.js"],
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Khaled's room at night: a desk, a pinned board and an old television" }],
    locale: "en_US",
    siteName: "Khaled Abdalqader",
    type: "website"
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={libreFranklin.variable}>{children}</body>
    </html>
  );
}
