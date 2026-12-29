import type { Metadata } from "next";
import { CaseIndex } from "@/components/case/CaseIndex";
import { novelFonts } from "@/components/novel/fonts";
import { allCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Case studies | Khaled Abdalqader",
  description: "Product design case studies by Khaled Abdalqader: event platforms, dashboards, apps and stores.",
  alternates: { canonical: "/case" }
};

export default function CaseIndexPage() {
  return (
    <div className={novelFonts}>
      <CaseIndex cases={allCases()} homeHref="/" />
    </div>
  );
}
