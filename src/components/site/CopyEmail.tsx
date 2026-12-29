"use client";

import { useState } from "react";
import { sitePreview } from "@/data/site-preview";
import { playSound } from "@/lib/sound";
import styles from "@/app/preview/site/site.module.css";

export function CopyEmail() {
  const { email, copy, copied } = sitePreview.contact;
  const [done, setDone] = useState(false);

  return (
    <div className={styles.contactActions}>
      <a className={styles.button} href={`mailto:${email}`} onClick={() => playSound("select")}>
        {email}
      </a>
      <button
        className={styles.ghostButton}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            playSound("pop");
            setDone(true);
            window.setTimeout(() => setDone(false), 1600);
          } catch {
            // Clipboard can be blocked; the mailto link still works.
          }
        }}
        type="button"
      >
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
