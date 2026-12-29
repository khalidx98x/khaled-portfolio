import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PreviewHeader } from "@/components/preview/PreviewHeader";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio Direction Preview | Khaled Abdalqader",
  robots: { index: false, follow: false }
};

export default function PortfolioDirectionPreview() {
  const { projects, footer } = portfolio;

  return (
    <div className="min-h-screen bg-white font-libre text-[#010101]">
      <PreviewHeader />
      <main>
        <section
          className="mx-auto w-full max-w-[1280px] scroll-mt-10 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24"
          id="work"
        >
          <div className="grid gap-8 border-b border-[#010101]/15 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ef3150]">
                {portfolio.work.label}
              </p>
              <h1 className="mt-6 max-w-[15ch] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.75rem]">
                {portfolio.work.title}
              </h1>
            </div>
            <div className="flex items-end lg:col-span-4 lg:justify-end">
              <p className="text-sm text-[#010101]/55">
                {String(projects.length).padStart(2, "0")} projects
              </p>
            </div>
          </div>

          <ol className="divide-y divide-[#010101]/12">
            {projects.map((project, index) => (
              <li key={project.id}>
                <Link
                  aria-label={`Open case study preview for ${project.title}`}
                  className="group grid min-h-[220px] gap-5 py-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#010101] md:grid-cols-12 md:items-center md:gap-6 md:py-8"
                  href={`/preview/work/${project.id}`}
                >
                  <span className="self-start pt-1 text-xs font-semibold tabular-nums text-[#ef3150] md:col-span-1 md:self-center">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="md:col-span-6">
                    <h2 className="max-w-[25ch] text-2xl font-semibold leading-[1.18] tracking-tight transition-colors duration-300 group-hover:text-[#ef3150] sm:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#010101]/55">{project.role}</p>
                    <span className="mt-6 inline-flex border-b border-[#010101]/30 pb-1 text-xs font-semibold uppercase tracking-[0.1em] transition-[border-color] duration-300 group-hover:border-[#010101]">
                      View project
                    </span>
                  </div>
                  <div className="relative h-[190px] overflow-hidden rounded-md bg-[#010101] sm:h-[230px] md:col-span-5 md:h-[210px]">
                    <Image
                      alt={project.media.alt}
                      className="object-cover object-right-bottom transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      fill
                      priority={index === 0}
                      sizes="(min-width: 768px) 38vw, 100vw"
                      src={project.media.src}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-[#010101]/15 bg-[#f7f7f6]" id="about">
          <div className="mx-auto w-full max-w-[1280px] scroll-mt-10 px-5 py-20 md:px-8 md:py-28">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ef3150]">About</p>
            <div className="mt-10 grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-7">
                <h2 className="text-5xl font-bold leading-none tracking-tight sm:text-6xl">
                  {footer.introTitle}
                </h2>
                <p className="mt-10 max-w-[42ch] text-xl leading-[1.55] sm:text-[1.35rem]">
                  {footer.intro[0]}
                </p>
                <div className="mt-10 max-w-[58ch] space-y-5 text-base leading-8 text-[#010101]/65">
                  {footer.intro.slice(1).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <a
                  className="mt-10 inline-block border-b border-[#010101] pb-1 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101]"
                  href={`mailto:${footer.email}`}
                >
                  {footer.email}
                </a>
              </div>
              <figure className="lg:col-span-5">
                <div className="relative aspect-[4/5] max-h-[540px] overflow-hidden rounded-md bg-[#010101]">
                  <Image
                    alt="Portrait of Khaled Abdalqader"
                    className="origin-right scale-[1.15] object-cover object-[50%_62%]"
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    src={footer.portraitPath}
                  />
                </div>
                <figcaption className="mt-4 text-sm text-[#010101]/50">
                  {footer.location}
                </figcaption>
              </figure>
            </div>

            <dl className="mt-16 grid gap-x-8 gap-y-10 border-t border-[#010101]/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {footer.capabilities.map((capability) => (
                <div key={capability.title}>
                  <dt className="text-xs font-bold uppercase tracking-[0.15em]">
                    {capability.title}
                  </dt>
                  <dd className="mt-3 max-w-[30ch] text-sm leading-6 text-[#010101]/55">
                    {capability.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <footer className="bg-[#010101] px-5 py-8 text-white md:px-8">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-5 text-sm">
          <span className="font-semibold">{portfolio.person.name}</span>
          <a className="border-b border-white/60 pb-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href={`mailto:${footer.email}`}>
            {footer.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
