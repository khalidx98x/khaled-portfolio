"use client";

import { useEffect, useState } from "react";
import { playSound } from "@/lib/sound";

type TypedTextProps = {
  text: string;
  /** Show everything immediately (skip clicked). */
  revealed: boolean;
  /** Never animate (reduced motion). */
  instant: boolean;
  onDone: () => void;
};

const CHAR_MS = 26;

/** Adventure-game typewriter. Remount (via key) for each new line. */
export function TypedText({ text, revealed, instant, onDone }: TypedTextProps) {
  const [count, setCount] = useState(0);
  const finished = revealed || instant || count >= text.length;

  useEffect(() => {
    if (finished) {
      onDone();
      return;
    }
    const char = text[count];
    // Pause a beat on punctuation so lines read with rhythm.
    const delay = /[.,?!]/.test(text[count - 1] ?? "") ? CHAR_MS * 6 : CHAR_MS;
    const timer = window.setTimeout(() => {
      if (count % 2 === 0 && /\S/.test(char)) playSound("blip");
      setCount((value) => value + 1);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [count, finished, onDone, text]);

  return <>{finished ? text : text.slice(0, count)}</>;
}
