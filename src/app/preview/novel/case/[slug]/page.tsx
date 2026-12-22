import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case/CaseStudyPage";
import { novelFonts } from "@/components/novel/fonts";
import { allCases, findCase } from "@/lib/cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return allCases().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cs = findCase((await params).slug);
  return {
    title: cs ? `${cs.title}, ${cs.client} | Khaled Abdalqader` : "Case study",
    description: cs?.summary,
    robots: { index: false, follow: false }
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const cs = findCase((await params).slug);
  if (!cs) notFound();
  return (
    <div className={novelFonts}>
      <CaseStudyPage cs={cs} homeHref="/preview/novel" />
    </div>
  );
}
