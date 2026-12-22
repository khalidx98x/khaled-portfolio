import type { Metadata } from "next";
import { CaseIndex } from "@/components/case/CaseIndex";
import { novelFonts } from "@/components/novel/fonts";
import { allCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Case studies | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function CaseIndexPage() {
  return (
    <div className={novelFonts}>
      <CaseIndex cases={allCases()} homeHref="/preview/novel" />
    </div>
  );
}
