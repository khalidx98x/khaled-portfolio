/* eslint-disable @next/next/no-img-element */
import { doodleLab } from "@/data/doodle-lab";
import { BeanieStage } from "./BeanieStage";
import { LabDefs } from "./LabDefs";
import { EffectsKit, Sfx, Voices } from "./Language";
import styles from "./lab.module.css";

export function DoodleLab() {
  const d = doodleLab;
  return (
    <div className={styles.lab}>
      <LabDefs />
      <header className={styles.top}>
        <h1 className={styles.title}>{d.title}</h1>
        <p className={styles.intro}>{d.intro}</p>
      </header>

      <section className={styles.block}>
        <h2 className={styles.h2}>{d.stageTitle}</h2>
        <p className={styles.note}>{d.stageIntro}</p>
        <BeanieStage />
      </section>

      <section className={styles.block}>
        <h2 className={styles.h2}>{d.stylesTitle}</h2>
        <p className={styles.note}>{d.stylesIntro}</p>
        <ul className={styles.styleGrid}>
          {d.styles.map((s) => (
            <li className={styles.styleCard} key={s.id}>
              <img alt={`${s.name} model sheet`} loading="lazy" src={s.src} />
              <p className={styles.styleName}>{s.name}</p>
              <p className={styles.styleNote}>{s.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.block}>
        <h2 className={styles.h2}>{d.archiveTitle}</h2>
        <p className={styles.note}>{d.archiveIntro}</p>
        <ol className={styles.archive}>
          {d.archive.map((a) => (
            <li key={a.src}>
              <a href={a.src} rel="noreferrer" target="_blank">
                <img alt={a.label} loading="lazy" src={a.src} />
              </a>
              <span>{a.label}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.language}>
        <header className={styles.langHead}>
          <h2 className={styles.h2}>{d.voiceTitle}</h2>
          <p>{d.voiceIntro}</p>
        </header>
        <div className={styles.langGrid}>
          <ol className={styles.rules}>
            {d.voiceRules.map((r) => (
              <li key={r.rule}>
                <strong>{r.rule}.</strong> {r.body}
              </li>
            ))}
          </ol>
          <div className={styles.langCell}>
            <h3 className={styles.h3}>Sample lines (drafts)</h3>
            <ul className={styles.samples}>
              {d.voiceSamples.map((s) => (
                <li key={s.where}>
                  <span className={styles.voiceWho}>{s.where}</span>
                  {s.line}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.langCell}>
            <h3 className={styles.h3}>{d.voicesTitle}</h3>
            <Voices />
          </div>
          <div className={styles.langCell}>
            <h3 className={styles.h3}>{d.sfxTitle}</h3>
            <Sfx />
          </div>
          <div className={`${styles.langCell} ${styles.wide}`}>
            <h3 className={styles.h3}>{d.effectsTitle}</h3>
            <p className={styles.note}>{d.effectsIntro}</p>
            <EffectsKit />
          </div>
          <div className={`${styles.langCell} ${styles.wide}`}>
            <h3 className={styles.h3}>{d.motionTitle}</h3>
            <ol className={styles.rules}>
              {d.motion.map((m) => (
                <li key={m.rule}>
                  <strong>{m.rule}.</strong> {m.body}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <p className={styles.next}>{d.next}</p>
    </div>
  );
}
