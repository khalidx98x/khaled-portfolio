import type { Metadata } from "next";
import { StickGuyPage } from "@/components/stickguy/StickGuyPage";

export const metadata: Metadata = {
  title: "Stick Guy Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function Page() {
  return <StickGuyPage look="detailed" />;
}
