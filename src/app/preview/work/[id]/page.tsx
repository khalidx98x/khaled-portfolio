import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChapterProgress, PreviewHeader } from "@/components/preview/PreviewHeader";
import { portfolio } from "@/data/portfolio";

type CaseStudyPreviewProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Case Study Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({ id: project.id }));
}

export default async function CaseStudyPreview({ params }: CaseStudyPreviewProps) {
  const { id } = await params;
  const index = portfolio.projects.findIndex((project) => project.id === id);

  if (index < 0) {
    notFound();
  }

  const project = portfolio.projects[index];
  const nextProject = portfolio.projects[(index + 1) % portfolio.projects.length];

  return (
    <div className="min-h-screen bg-white font-libre text-[#010101]">
      <PreviewHeader />
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#010101]/15 pb-8">
          <Link
            className="text-sm font-semibold transition-opacity hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101]"
            href="/preview#work"
          >
            Back to work
          </Link>
          <ChapterProgress current={index + 1} total={portfolio.projects.length} />
        </div>

        <article>
          <div className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ef3150]">
                Project {String(index + 1).padStart(2, "0")}
              </p>
              <h1 className="mt-6 max-w-[17ch] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.25rem]">
                {project.title}
              </h1>
              <p className="mt-8 max-w-[58ch] text-lg leading-8 text-[#010101]/70">
                {project.brief}
              </p>
            </div>
            <dl className="grid content-end grid-cols-2 gap-6 lg:col-span-4 lg:grid-cols-1 lg:gap-8">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#010101]/45">Role</dt>
                <dd className="mt-2 text-sm font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#010101]/45">Period</dt>
                <dd className="mt-2 text-sm font-medium">{project.period}</dd>
              </div>
            </dl>
          </div>

          <figure className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#010101] sm:aspect-[16/9]">
            <Image
              alt={project.media.alt}
              className="object-cover object-right-bottom"
              fill
              priority
              sizes="(min-width: 1280px) 1280px, 100vw"
              src={project.media.src}
            />
          </figure>

          <div className="grid gap-8 border-b border-[#010101]/15 py-12 md:grid-cols-12 md:py-16">
            <h2 className="text-sm font-bold uppercase tracking-[0.15em] md:col-span-4">Focus areas</h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-4 md:col-span-8">
              {project.tags.map((tag) => (
                <li className="border-b border-[#010101]/20 pb-2 text-sm text-[#010101]/70" key={tag.label}>
                  {tag.label}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="flex flex-wrap items-end justify-between gap-8 pt-12 md:pt-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#010101]/45">Next project</p>
            <Link
              className="mt-3 block max-w-[22ch] text-2xl font-semibold leading-tight transition-colors hover:text-[#ef3150] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101] sm:text-3xl"
              href={`/preview/work/${nextProject.id}`}
            >
              {nextProject.title}
            </Link>
          </div>
          <ChapterProgress current={(index + 1) % portfolio.projects.length + 1} total={portfolio.projects.length} />
        </div>
      </main>
    </div>
  );
}
