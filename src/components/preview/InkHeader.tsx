import Link from "next/link";
import { inkPreview } from "@/data/ink-preview";
import { portfolio } from "@/data/portfolio";
import styles from "@/app/preview/ink/ink.module.css";

export function InkHeader({ detail = false }: { detail?: boolean }) {
  const base = "/preview/ink";

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link className={styles.brand} href={base}>
          <span className={styles.brandMark} aria-hidden="true">KA</span>
          <span>{portfolio.person.name}</span>
        </Link>
        <nav aria-label="Concept preview navigation" className={styles.nav}>
          <Link href={`${base}#work`}>{inkPreview.sectionNames.work}</Link>
          <Link href={`${base}#lab`}>{inkPreview.sectionNames.lab}</Link>
          <Link href={`${base}#about`}>{inkPreview.sectionNames.about}</Link>
          <Link className={styles.currentSite} href="/">Current site</Link>
        </nav>
        {detail && <span className={styles.detailMarker}>Project chapter</span>}
      </div>
    </header>
  );
}
