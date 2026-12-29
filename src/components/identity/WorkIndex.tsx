import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/portfolio";
import styles from "@/app/preview/identity/identity.module.css";

type WorkIndexProps = {
  projects: readonly ProjectItem[];
  hrefFor: (project: ProjectItem) => string;
  openLabel: string;
};

/** Compact, scannable project list: one row per case study. */
export function WorkIndex({ projects, hrefFor, openLabel }: WorkIndexProps) {
  return (
    <ul className={styles.workList}>
      {projects.map((project) => (
        <li key={project.id}>
          <Link
            aria-label={`${openLabel}: ${project.title}`}
            className={styles.workRow}
            href={hrefFor(project)}
          >
            <span className={styles.workThumb}>
              <Image
                alt=""
                className={styles.workThumbImage}
                fill
                sizes="(min-width: 900px) 168px, 30vw"
                src={project.media.src}
              />
            </span>
            <span className={styles.workTitle}>{project.title}</span>
            <span className={styles.workMeta}>
              {project.client && <span>{project.client}</span>}
              <span>{project.role}</span>
            </span>
            <span className={styles.workPeriod}>{project.period}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
