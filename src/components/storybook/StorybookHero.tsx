import { StickGuy } from "@/components/stickguy/StickGuy";
import { storybookPreview as copy } from "@/data/storybook-preview";
import styles from "./storybook.module.css";

export function StorybookHero() {
  return (
    <section className={styles.spread}>
      <div className={`${styles.panel} ${styles.panelTitle}`}>
        <p className={styles.chapter}>{copy.chapter}</p>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.caption}>{copy.intro}</p>
      </div>

      <div className={`${styles.panel} ${styles.panelStage}`}>
        <div className={styles.kenBurns}>
          <StickGuy
            bubbleClassName={styles.narration}
            className={styles.stage}
            dragLines={copy.dragLines}
            hint={copy.stage.hint}
            hintClassName={styles.hint}
            keyHint={copy.stage.keyHint}
            label={copy.stage.label}
            lines={copy.lines}
            look="ink"
            refuseLines={copy.refuseLines}
            resist={copy.resist}
          />
        </div>
      </div>

      <div className={`${styles.panel} ${styles.panelAside}`}>
        <p className={styles.caption}>{copy.aside}</p>
        <a className={styles.cta} href={copy.cta.href}>
          {copy.cta.label}
        </a>
      </div>

      {/* rough ink edges for every panel border */}
      <svg aria-hidden="true" className={styles.defs} focusable="false">
        <filter id="rough-ink">
          <feTurbulence baseFrequency="0.035" numOctaves="2" seed="7" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </svg>
    </section>
  );
}
