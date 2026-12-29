"use client";

import { useEffect, useRef, useState } from "react";
import { StickGuyEngine, type StickGuyLook, type StickGuySayKind } from "./engine";

type StickGuyProps = {
  lines: string[];
  refuseLines?: string[];
  dragLines?: string[];
  resist?: number;
  label: string;
  hint: string;
  keyHint: string;
  className?: string;
  bubbleClassName?: string;
  hintClassName?: string;
  look?: StickGuyLook;
  /** Said when time starts running backwards (marey look). */
  rewindLines?: string[];
  onRewind?: (on: boolean) => void;
};

export function StickGuy({
  lines,
  refuseLines = [],
  dragLines = [],
  resist = 0,
  label,
  hint,
  keyHint,
  className,
  bubbleClassName,
  hintClassName,
  look = "detailed",
  rewindLines = [],
  onRewind
}: StickGuyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<string | null>(null);
  const [poked, setPoked] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);
  const counts = useRef<Record<StickGuySayKind, number>>({ refuse: 0, fall: 0, drag: 0 });
  const rewindCount = useRef(0);
  const onRewindRef = useRef(onRewind);
  useEffect(() => {
    onRewindRef.current = onRewind;
  }, [onRewind]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new StickGuyEngine(canvas, bubbleRef.current, {
      onKnock: () => {
        setPoked(true);
        setLine(null);
      },
      onSay: (kind: StickGuySayKind) => {
        const pool = kind === "refuse" ? refuseLines : kind === "drag" ? dragLines : lines;
        setPoked(true);
        if (pool.length === 0) return;
        const n = counts.current[kind]++;
        setLine(pool[n % pool.length]);
        window.clearTimeout(hideTimer.current);
        hideTimer.current = window.setTimeout(() => setLine(null), kind === "drag" ? 2300 : 3200);
      },
      onRewind: (on) => {
        onRewindRef.current?.(on);
        if (on && rewindLines.length > 0) {
          setLine(rewindLines[rewindCount.current++ % rewindLines.length]);
          window.clearTimeout(hideTimer.current);
          hideTimer.current = window.setTimeout(() => setLine(null), 2600);
        }
      }
    }, { look, resist });
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __stickguy?: StickGuyEngine }).__stickguy = engine;
    }
    return () => {
      engine.destroy();
      window.clearTimeout(hideTimer.current);
    };
  }, [lines, refuseLines, dragLines, rewindLines, resist, look]);

  return (
    <>
      <canvas
        aria-describedby="stickguy-keys"
        aria-label={label}
        className={className}
        ref={canvasRef}
        role="button"
        tabIndex={0}
      />
      <p className="sr-only" id="stickguy-keys">
        {keyHint}
      </p>
      <div
        aria-live="polite"
        className={bubbleClassName}
        data-show={line ? "true" : "false"}
        ref={bubbleRef}
      >
        {line}
      </div>
      {!poked && (
        <p aria-hidden="true" className={hintClassName}>
          {hint}
        </p>
      )}
    </>
  );
}
