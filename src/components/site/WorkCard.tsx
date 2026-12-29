"use client";

import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/portfolio";
import { sitePreview } from "@/data/site-preview";
import { playSound } from "@/lib/sound";
import styles from "@/app/preview/site/site.module.css";
import { Sticker } from "./Sticker";

/** A contract notice: screenshot, client, one-line summary, role and focus tags. */
export function WorkCard({ project, index }: { project: ProjectItem; index: number }) {
  const summary = project.brief.split(". ")[0].replace(/\.$/, "") + ".";

  return (
    <li className={styles.card} style={{ rotate: `${index % 2 === 0 ? -0.6 : 0.6}deg` }}>
      <Link
        className={styles.cardLink}
        href={`/preview/work/${project.id}`}
        onClick={() => playSound("select")}
        onPointerEnter={() => playSound("blip")}
      >
        <div className={styles.cardMedia}>
          <Image alt={project.media.alt} fill sizes="(max-width: 860px) 100vw, 560px" src={project.media.src} />
        </div>
        <div className={styles.cardBody}>
          <p className={styles.cardClient}>{project.client}</p>
          <h3 className={styles.cardTitle}>{project.title}</h3>
          <p className={styles.cardSummary}>{summary}</p>
          <ul className={styles.tags}>
            {project.tags.slice(0, 3).map((tag) => (
              <li key={tag.label}>{tag.label}</li>
            ))}
          </ul>
        </div>
        <Sticker className={styles.cardSeal} label={sitePreview.work.sealLabel} name="seal" tilt={-12} />
      </Link>
    </li>
  );
}
