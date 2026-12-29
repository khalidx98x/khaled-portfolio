import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InkHeader } from "@/components/preview/InkHeader";
import { portfolio } from "@/data/portfolio";
import styles from "../../ink.module.css";

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Project Chapter Preview | Khaled Abdalqader", robots: { index: false, follow: false } };
}

export default async function InkProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = portfolio.projects.findIndex((project) => project.id === id);
  if (index < 0) notFound();
  const project = portfolio.projects[index];
  const nextProject = portfolio.projects[(index + 1) % portfolio.projects.length];

  return (
    <div className={styles.root}>
      <InkHeader detail />
      <main className={styles.chapterMain}>
        <Link className={styles.chapterBack} href="/preview/ink#work">← All work</Link>
        <article>
          <div className={styles.chapterIntro}>
            <span className={styles.sectionIndex}>Chapter {String(index + 1).padStart(2, "0")} / {String(portfolio.projects.length).padStart(2, "0")}</span>
            <div>
              <h1>{project.title}</h1>
              <p>{project.brief}</p>
              <dl className={styles.chapterMeta}>
                <div><dt>Role</dt><dd>{project.role}</dd></div>
                <div><dt>Period</dt><dd>{project.period}</dd></div>
              </dl>
            </div>
          </div>
          <figure className={styles.chapterFigure}>
            <Image alt={project.media.alt} fill priority sizes="(min-width: 1200px) 1120px, 100vw" src={project.media.src} />
          </figure>
          <div className={styles.chapterDetails}>
            <h2>Focus areas</h2>
            <ul>{project.tags.map((tag) => <li key={tag.label}>{tag.label}</li>)}</ul>
          </div>
        </article>
        <Link className={styles.chapterNext} href={`/preview/ink/work/${nextProject.id}`}>
          <span>Next chapter</span>
          <strong>{nextProject.title}</strong>
          <span aria-hidden="true">↗</span>
        </Link>
      </main>
    </div>
  );
}
