import type { Metadata } from "next";
import { novelFonts } from "@/components/novel/fonts";
import { RoomSite } from "@/components/room/RoomSite";

export const metadata: Metadata = {
  title: "After Hours Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function RoomPreviewPage() {
  return (
    <div className={novelFonts}>
      <RoomSite />
    </div>
  );
}
