"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { sitePreview } from "@/data/site-preview";
import { playSound, unlockSound } from "@/lib/sound";
import styles from "@/app/preview/site/site.module.css";
import { Sticker } from "./Sticker";

/** Khaled's photo as a pop-out sticker. Clicking it cycles short speech lines. */
export function PortraitSticker() {
  const { portraitSrc, portraitAlt, portraitHint, pokeLines } = sitePreview.hero;
  const [count, setCount] = useState(0);
  const line = count === 0 ? portraitHint : pokeLines[(count - 1) % pokeLines.length];

  useEffect(() => {
    const unlock = () => unlockSound();
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  return (
    <div className={styles.portrait}>
      <div aria-hidden="true" className={styles.portraitBlock} />
      <button
        aria-label={`${portraitAlt}. Poke him.`}
        className={styles.portraitButton}
        onClick={() => {
          playSound("poke");
          setCount((value) => value + 1);
        }}
        type="button"
      >
        <Image
          alt=""
          className={styles.portraitImage}
          height={1108}
          priority
          src={portraitSrc}
          width={700}
        />
      </button>
      <p aria-live="polite" className={styles.bubble} key={count}>
        {line}
      </p>
      <Sticker className={`${styles.float} ${styles.floatA}`} name="sword" tilt={-8} />
      <Sticker className={`${styles.float} ${styles.floatB}`} name="potion" tilt={12} />
      <Sticker className={`${styles.float} ${styles.floatC}`} name="spark" />
    </div>
  );
}
