"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { novel, type QuestId } from "@/data/novel-site";
import { complete, doneQuests, XP_MAX, xpOf } from "./quests";
import { Rope } from "./Rope";
import {
  applyFont,
  applyMode,
  applyStyle,
  applyTheme,
  FONTS,
  play,
  savedFont,
  savedStyle,
  savedTheme,
  setSound,
  soundOn,
  STYLES,
  THEMES,
  type FontId,
  type StyleId,
  type ThemeId,
} from "./sfx";
import { StyleImg } from "./StyleArt";
import styles from "./novel.module.css";

/** Nav icons: one chunky ink line plus an accent fill, so they read as one set. */
export function Icon({ name }: { name: string }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const f = {
    fill: "var(--accent)",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
      {name === "case" && (
        <>
          <path {...f} d="M3.5 8.5h17v11h-17z" />
          <path {...p} d="M9 8.5V5.5h6v3 M3.5 13h17 M11 13v2h2v-2" />
        </>
      )}
      {name === "pen" && (
        <>
          <path {...f} d="M4 20l1.2-4.2L15.5 5.5l3 3L8.2 18.8z" />
          <path {...p} d="M13.5 7.5l3 3 M4 20l4.2-1.2" />
        </>
      )}
      {name === "cup" && (
        <>
          <path {...f} d="M7 4h10v5a5 5 0 0 1-10 0z" />
          <path
            {...p}
            d="M7 6H4c0 3 1 4 3 4 M17 6h3c0 3-1 4-3 4 M12 14v4 M8 20h8"
          />
        </>
      )}
      {name === "me" && (
        <>
          <path {...f} d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6z" />
          <circle {...p} cx="12" cy="8.5" r="4" />
        </>
      )}
      {name === "pad" && (
        <>
          <path
            {...f}
            d="M6 9h12a3 3 0 0 1 3 3l-1 5a2 2 0 0 1-3 1l-2-2H9l-2 2a2 2 0 0 1-3-1l-1-5a3 3 0 0 1 3-3z"
          />
          <path {...p} d="M8 11.5v3 M6.5 13h3 M16 12.5h.01 M18 14.5h.01" />
        </>
      )}
      {name === "chat" && (
        <>
          <path {...f} d="M3.5 4.5h17v11H10l-5 4.5v-4.5H3.5z" />
          <path {...p} d="M8 10h.01 M12 10h.01 M16 10h.01" />
        </>
      )}
      {name === "up" && <path {...p} d="M12 19V5 M6 11l6-6 6 6" />}
      {name === "sound" && (
        <path {...p} d="M4 10v4h4l5 4V6L8 10z M16 9a4 4 0 0 1 0 6" />
      )}
      {name === "mute" && (
        <path {...p} d="M4 10v4h4l5 4V6L8 10z M17 9l4 6 M21 9l-4 6" />
      )}
      {name === "palette" && (
        <>
          <path
            {...p}
            d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 1.9-1 1.4-2.1-.6-1.2.1-2.4 1.5-2.4H17a3.5 3.5 0 0 0 3.5-3.5c0-5-3.8-9-8.5-9z"
          />
          <circle cx="7.5" cy="11" fill="var(--accent)" r="1.6" />
          <circle cx="10.5" cy="7" fill="currentColor" r="1.4" />
          <circle cx="15" cy="7.5" fill="currentColor" r="1.4" />
        </>
      )}
      {name === "star" && (
        <path
          {...f}
          d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.5l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"
        />
      )}
    </svg>
  );
}

function initialDark() {
  try {
    const saved = localStorage.getItem("novel-mode");
    if (saved) return saved === "dark";
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/** XP meter and quest log, plus the "quest complete" toast. */
export function Quests() {
  const [done, setDone] = useState<QuestId[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{
    label: string;
    xp: number;
    key: number;
  } | null>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDone(doneQuests()));
    let t = 0;
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ label: string; xp: number }>).detail;
      setDone(doneQuests());
      setToast({ ...d, key: Date.now() });
      window.clearTimeout(t);
      t = window.setTimeout(() => setToast(null), 2600);
    };
    window.addEventListener("novel-quest", on);
    const bonk = () => complete("bonk");
    window.addEventListener("comic-bonk", bonk);
    const carry = () => complete("carry");
    window.addEventListener("comic-carry", carry);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("novel-quest", on);
      window.removeEventListener("comic-bonk", bonk);
      window.removeEventListener("comic-carry", carry);
      window.clearTimeout(t);
    };
  }, []);
  const xp = xpOf(done);
  return (
    <div className={styles.quests}>
      <button
        aria-expanded={open}
        aria-label={`Side quests: ${done.length} of ${novel.quests.length} done, ${xp} XP`}
        className={styles.xpBtn}
        onClick={() => {
          setOpen((o) => !o);
          play("click");
        }}
        style={{ "--xp": `${Math.round((xp / XP_MAX) * 100)}%` } as CSSProperties}
        type="button"
      >
        <Icon name="star" />
        <span className={styles.xpMeter}>
          <span aria-hidden="true" className={styles.xpNum}>
            {xp} xp
          </span>
          <span aria-hidden="true" className={styles.xpBar} />
        </span>
      </button>
      {open ? (
        <ul className={styles.questLog}>
          <li className={styles.questHead}>
            Side quests · {done.length}/{novel.quests.length}
          </li>
          {novel.quests.map((q) => (
            <li data-done={done.includes(q.id)} key={q.id}>
              <span aria-hidden="true">{done.includes(q.id) ? "✔" : "○"}</span>
              {q.label}
              <b>+{q.xp}</b>
            </li>
          ))}
        </ul>
      ) : null}
      {toast ? (
        <p aria-live="polite" className={styles.questToast} key={toast.key}>
          <b>Quest complete!</b> {toast.label} <span>+{toast.xp} XP</span>
        </p>
      ) : null}
    </div>
  );
}

/** Try the site in another colour or headline font. Choices are remembered. */
function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>("ink");
  const [font, setFont] = useState<FontId>("sketch");
  const [style, setStyle] = useState<StyleId>("ink");
  useEffect(() => {
    const t = savedTheme();
    const f = savedFont();
    const st = savedStyle();
    applyTheme(t);
    applyFont(f);
    applyStyle(st);
    const id = requestAnimationFrame(() => {
      setTheme(t);
      setFont(f);
      setStyle(st);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className={styles.themes}>
      <button
        aria-expanded={open}
        aria-label="Change colours and fonts"
        className={styles.iconBtn}
        onClick={() => setOpen((o) => !o)}
        type="button"
      >
        <Icon name="palette" />
      </button>
      {open ? (
        <div className={styles.themeMenu}>
          <p className={styles.themeLabel}>Style</p>
          <div
            aria-label="Site styles"
            className={styles.styleOpts}
            role="group"
          >
            {STYLES.map((s) => (
              <button
                aria-pressed={style === s.id}
                data-id={s.id}
                key={s.id}
                onClick={() => {
                  applyStyle(s.id);
                  setStyle(s.id);
                  play("flip");
                }}
                style={{ "--sw": s.swatch } as CSSProperties}
                type="button"
              >
                <b>{s.label}</b>
                <small>{s.hint}</small>
              </button>
            ))}
          </div>
          {style === "ink" ? (
            <>
              <p className={styles.themeLabel}>Colour</p>
              <div
                aria-label="Colour themes"
                className={styles.swatches}
                role="group"
              >
                {THEMES.map((t) => (
                  <button
                    aria-label={t.label}
                    aria-pressed={theme === t.id}
                    data-id={t.id}
                    key={t.id}
                    onClick={() => {
                      applyTheme(t.id);
                      setTheme(t.id);
                      play("pop");
                    }}
                    style={{ "--sw": t.swatch } as CSSProperties}
                    title={t.label}
                    type="button"
                  />
                ))}
              </div>
              <p className={styles.themeLabel}>Headlines</p>
              <div
                aria-label="Headline fonts"
                className={styles.fontOpts}
                role="group"
              >
                {FONTS.map((f) => (
                  <button
                    aria-pressed={font === f.id}
                    key={f.id}
                    onClick={() => {
                      applyFont(f.id);
                      setFont(f.id);
                      play("tick");
                    }}
                    style={{ fontFamily: f.css }}
                    type="button"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function Header({
  brandHref = "#top",
  hireHref = "#contact",
  logo,
}: { brandHref?: string; hireHref?: string; logo?: string } = {}) {
  const [dark, setDark] = useState(false);
  const [sound, setSoundState] = useState(true);
  const darkRef = useRef(false);

  useEffect(() => {
    const d = initialDark();
    applyMode(d ? "dark" : "light");
    darkRef.current = d;
    const id = requestAnimationFrame(() => {
      setDark(d);
      setSoundState(soundOn());
    });
    const onMode = (e: Event) => {
      const isDark = (e as CustomEvent<string>).detail === "dark";
      darkRef.current = isDark;
      setDark(isDark);
    };
    window.addEventListener("novel-mode", onMode);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("novel-mode", onMode);
    };
  }, []);

  const flip = useCallback(() => {
    applyMode(darkRef.current ? "light" : "dark");
    play("cord");
  }, []);
  const pulled = useCallback(() => complete("cord"), []);

  const toggleSound = () => {
    const next = !sound;
    setSoundState(next);
    setSound(next);
    if (next) play("pop");
  };

  return (
    <header className={styles.header}>
      <a
        className={styles.brand}
        href={brandHref}
        onClick={() => play("click")}
      >
        {logo ? (
          <StyleImg className={styles.brandLogo} fallback={logo} name="logo" />
        ) : (
          <span className={styles.brandMark}>K</span>
        )}
        <span className={styles.brandName}>
          {novel.name}
          <svg
            aria-hidden="true"
            className={styles.brandScribble}
            viewBox="0 0 100 12"
          >
            <path
              d="M2 8 C 20 3, 40 11, 58 6 S 88 3, 98 7"
              fill="none"
              stroke="var(--accent)"
              strokeLinecap="round"
              strokeWidth="3"
            />
          </svg>
        </span>
      </a>
      <div className={styles.headerTools}>
        <ThemePicker />
        <button
          aria-label={sound ? "Mute sounds" : "Turn sounds on"}
          aria-pressed={!sound}
          className={styles.iconBtn}
          onClick={toggleSound}
          type="button"
        >
          <Icon name={sound ? "sound" : "mute"} />
        </button>
        <a
          className={`${styles.cbtn} ${styles.cbtnSmall}`}
          data-sfx="POW!"
          href={hireHref}
          onClick={() => play("pop")}
        >
          Hire the guy
        </a>
      </div>
      <div className={styles.cordWrap} data-on={!dark}>
        <Rope dark={dark} onFlip={flip} onPulled={pulled} />
        <span aria-hidden="true" className={styles.cordHint}>
          {dark ? "lights on" : "lights off"}
        </span>
      </div>
    </header>
  );
}

/** Floating comic toolbar: drawn icons, a highlight on the current section. */
export function FloatNav() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive((e.target as HTMLElement).id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    novel.nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Quick navigation" className={styles.floatNav}>
      <Quests />
      <span aria-hidden="true" className={styles.navSep} />
      {novel.nav.map((n) => (
        <a
          aria-current={active === n.id ? "true" : undefined}
          href={`#${n.id}`}
          key={n.id}
          onClick={() => play("tick")}
        >
          {n.img ? (
            <StyleImg
              className={styles.navImg}
              fallback={n.img}
              name={`icons/${n.img.split("/").pop()!.replace(".webp", "")}`}
            />
          ) : (
            <Icon name={n.icon} />
          )}
          <span>{n.label}</span>
        </a>
      ))}
      <a
        aria-label="Back to top"
        className={styles.navTop}
        href="#top"
        onClick={() => play("tick")}
      >
        <Icon name="up" />
      </a>
    </nav>
  );
}

/**
 * Scroll text distortion (from the reels): headings lean with scroll speed,
 * then spring back. Also reveals [data-reveal] blocks with a comic panel wipe.
 */
export function ScrollFx() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) (e.target as HTMLElement).dataset.in = "true";
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (reduce) (el as HTMLElement).dataset.in = "true";
      else io.observe(el);
    });
    if (reduce) return () => io.disconnect();
    let last = window.scrollY;
    let v = 0;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      v += (Math.max(-40, Math.min(40, y - last)) - v) * 0.2;
      last = y;
      root.style.setProperty("--lean", `${(v * 0.16).toFixed(2)}deg`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      root.style.removeProperty("--lean");
    };
  }, []);
  return null;
}
