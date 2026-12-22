import Link from "next/link";
import { ComicDefs } from "@/components/comic/ComicDefs";
import { Header, ScrollFx } from "@/components/novel/Header";
import novel from "@/components/novel/novel.module.css";
import { caseIndex } from "@/data/case-studies";
import type { CaseStudy } from "@/data/case-types";
import styles from "./case.module.css";

/** Every case on one page: made by hand first, then with AI in the loop. */
export function CaseIndex({ cases, homeHref }: { cases: CaseStudy[]; homeHref: string }) {
  const groups = [
    { ...caseIndex.withAi, items: cases.filter((c) => c.era !== "Before AI") },
    { ...caseIndex.byHand, items: cases.filter((c) => c.era === "Before AI") }
  ];
  return (
    <div className={`${novel.root} ${styles.page}`} id="top">
      <Header brandHref={homeHref} hireHref={`${homeHref}#contact`} logo="/media/novel/logo-avatar.webp" />
      <main className={styles.index}>
        <Link className={styles.back} href={homeHref}>
          ← Home
        </Link>
        <h1 className={styles.title}>{caseIndex.title}</h1>
        {groups.map((g) => (
          <section className={styles.group} key={g.title}>
            <h2>{g.title}</h2>
            <p>{g.text}</p>
            <ul>
              {g.items.map((c) => (
                <li key={c.slug}>
                  <Link className={styles.item} href={`/preview/novel/case/${c.slug}`}>
                    <span>{c.client}</span>
                    <b>{c.title}</b>
                    <span>{c.held ? "Local only" : c.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <ScrollFx />
      <ComicDefs />
    </div>
  );
}
