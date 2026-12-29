"use client";

import { useSyncExternalStore } from "react";
import { adventurePreview } from "@/data/adventure-preview";
import { playSound } from "@/lib/sound";
import styles from "@/app/preview/adventure/adventure.module.css";
import { useSoundEnabled } from "./useSound";

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: adventurePreview.timeZone
});

function subscribeClock(callback: () => void) {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
}

/** Live local time in Istanbul. Empty during server render to avoid a mismatch. */
export function LocalClock({ className = styles.clock }: { className?: string }) {
  const time = useSyncExternalStore(
    subscribeClock,
    () => clockFormat.format(new Date()),
    () => ""
  );

  return (
    <span className={className}>
      {adventurePreview.cityLabel} <time suppressHydrationWarning>{time}</time>
    </span>
  );
}

export function SoundToggle({ className = styles.soundToggle }: { className?: string }) {
  const [enabled, setEnabled] = useSoundEnabled();
  const { on, off } = adventurePreview.sound;

  return (
    <button
      aria-pressed={enabled}
      className={className}
      onClick={() => {
        setEnabled(!enabled);
        if (!enabled) playSound("pop");
      }}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        {enabled ? (
          <path d="M15.5 9c1.2 1.6 1.2 4.4 0 6M18 6.5c2.6 3 2.6 8 0 11" />
        ) : (
          <path d="M15.5 9.5l5 5M20.5 9.5l-5 5" />
        )}
      </svg>
      {enabled ? on : off}
    </button>
  );
}
