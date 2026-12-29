import { PaintedWorld } from "@/components/night/PaintedWorld";
import { walk } from "@/data/walk-site";
import { PaintedWolf } from "./PaintedWolf";
import { Snow } from "./Snow";
import styles from "./walk.module.css";

export function WalkSite() {
  return (
    <div className={styles.walk}>
      <PaintedWorld embers={false} scenes={walk.scenes} />
      <header className={styles.bar}>
        <b>{walk.name}</b>
        <a href={walk.contact.href}>{walk.contact.label}</a>
      </header>
      <main className={styles.ledge} data-floor>
        <div className={styles.copy}>
          <h1>{walk.title}</h1>
          <p>{walk.text}</p>
          <a className={styles.cta} href={walk.cta.href}>
            {walk.cta.label}
          </a>
        </div>
        <div className={styles.pair}>
          <img alt="Khaled's painted character in a long coat, looking over the valley" className={styles.man} src={walk.man} />
          <PaintedWolf {...walk.wolf} />
        </div>
      </main>
      <Snow />
    </div>
  );
}
