import type { Metadata } from "next";
import { NovelSite } from "@/components/novel/NovelSite";
import { novelFonts } from "@/components/novel/fonts";
import { novelFrames as frames } from "@/components/novel/frames";


export const metadata: Metadata = {
  title: "Graphic Novel Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

const C = "/media/novel/covers/";

export default function NovelPreviewPage() {
  return (
    <div className={novelFonts}>
      <NovelSite
        art={{
          hero: "/media/novel/hero-v2.webp",
          office: "/media/novel/office.webp",
          trophy: "/media/novel/trophy.webp",
          logo: "/media/novel/logo-avatar.webp",
          covers: {
            tix: `${C}tix.webp`,
            ds: `${C}ds.webp`,
            merge: `${C}merge.webp`,
            oha: `${C}oha.webp`,
            ops: `${C}ops.webp`,
            solar: `${C}solar.webp`
          }
        }}
        frames={frames}
      />
    </div>
  );
}
