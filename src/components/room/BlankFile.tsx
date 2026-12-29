"use client";

import { BriefForm } from "@/components/novel/Interactive";
import { novel } from "@/data/novel-site";
import { room } from "@/data/room-site";
import styles from "./room.module.css";

/** The contact form as one more case file, blank, on the dark table. */
export function BlankFile() {
  return (
    <div className={styles.contactTable} style={{ backgroundImage: `url(${room.art.table})` }}>
      <div className={styles.blankFile}>
        <div className={styles.blankHead}>
          <p className={styles.typed}>{room.contact.fileNo}</p>
          <p className={styles.typed}>{room.contact.client}</p>
          <span aria-hidden="true" className={styles.stamp}>still open</span>
        </div>
        <h2 className={styles.h2}>{novel.contact.title}</h2>
        <p>{novel.contact.intro}</p>
        <BriefForm />
      </div>
    </div>
  );
}
