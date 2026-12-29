import { night } from "@/data/night-site";
import { Lift } from "./Lift";
import { PaintedGuy } from "./PaintedGuy";
import { PaintedWorld } from "./PaintedWorld";
import styles from "./night.module.css";

export function NightSite() {
  const { roof, floors, dawn } = night;
  const stops = [
    { id: "roof", label: roof.lift },
    ...floors.map((f) => ({ id: f.id, label: f.lift })),
    { id: "dawn", label: dawn.lift }
  ];
  return (
    <div className={styles.night}>
      <PaintedWorld scenes={night.scenes} />
      <header className={styles.bar}>
        <a className={styles.brand} href="#roof">
          {night.name}
        </a>
        <a className={styles.barLink} href="#dawn">
          {dawn.cta}
        </a>
      </header>
      <Lift stops={stops} />

      <main>
        <section className={`${styles.floor} ${styles.roof}`} data-floor id="roof">
          <div className={styles.roofCopy}>
            <h1>
              {roof.title.split(/(?<=\.) /).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{roof.text}</p>
            <a className={styles.cta} href={`#${floors[0].id}`}>
              {roof.cta}
            </a>
          </div>
          <PaintedGuy hello={roof.hello} />
        </section>

        {floors.map((f) => (
          <section aria-labelledby={`${f.id}-title`} className={styles.floor} data-floor id={f.id} key={f.id}>
            <div className={styles.place}>
              <h2 id={`${f.id}-title`}>{f.title}</h2>
              <p>
                <b>{f.where}.</b> {f.text}
              </p>
            </div>
            <ul className={styles.cases} data-count={f.cases.length}>
              {f.cases.map((c) => (
                <li key={c.slug}>
                  <a className={styles.case} href={c.href}>
                    <span className={styles.window}>
                      <img alt="" loading="lazy" src={c.thumb} />
                    </span>
                    <span className={styles.caseText}>
                      <b>{c.title}</b>
                      <span>{c.summary}</span>
                      <i>{night.read}</i>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="dawn-title" className={`${styles.floor} ${styles.dawn}`} data-floor id="dawn">
          <div className={styles.place}>
            <h2 id="dawn-title">{dawn.title}</h2>
            <p>{dawn.text}</p>
            <div className={styles.ends}>
              <a className={styles.cta} href={dawn.href}>
                {dawn.cta}
              </a>
              <a className={styles.quiet} href="#roof">
                {dawn.again}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
