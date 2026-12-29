"use client";

import { useEffect, useRef, useState } from "react";
import { identityPreview } from "@/data/identity-preview";
import { portfolio } from "@/data/portfolio";
import styles from "@/app/preview/identity/identity.module.css";

type Size = { width: number; height: number };

/**
 * Hero that annotates itself like a design-tool inspect overlay:
 * the measurement under the headline reports its real rendered size.
 */
export function IdentityHero() {
  const { titleOptions, titlePickerLabel, specialty, measureNote } = identityPreview;
  const [titleId, setTitleId] = useState<string>(titleOptions[0].id);
  const [size, setSize] = useState<Size | null>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const title = titleOptions.find((option) => option.id === titleId) ?? titleOptions[0];

  useEffect(() => {
    const node = headlineRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize?.[0];
      setSize({
        width: Math.round(box ? box.inlineSize : entry.contentRect.width),
        height: Math.round(box ? box.blockSize : entry.contentRect.height)
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="identity-hero-title">
      <p className={styles.heroName}>
        {portfolio.person.name}
        <span className={styles.heroLocation}>{portfolio.person.location}</span>
      </p>

      <div className={styles.measureWrap}>
        <h1 className={styles.heroTitle} id="identity-hero-title" ref={headlineRef}>
          <span className={styles.heroTitleText} key={title.id}>
            {title.label}
          </span>
        </h1>
        <div className={styles.measureX} aria-hidden="true">
          <span className={styles.measureLabel}>
            {measureNote} {size ? `${size.width} × ${size.height}` : ""}
          </span>
        </div>
      </div>

      <div className={styles.heroFoot}>
        <p className={styles.heroSpecialty}>{specialty}</p>

        <fieldset className={styles.titlePicker}>
          <legend>{titlePickerLabel}</legend>
          {titleOptions.map((option) => (
            <label key={option.id} className={styles.titleOption}>
              <input
                checked={option.id === titleId}
                name="title-option"
                onChange={() => setTitleId(option.id)}
                type="radio"
                value={option.id}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
