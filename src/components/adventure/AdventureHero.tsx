"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { adventurePreview, type DialogueChoice } from "@/data/adventure-preview";
import { playSound, unlockSound } from "@/lib/sound";
import styles from "@/app/preview/adventure/adventure.module.css";
import { InkCharacter } from "./InkCharacter";
import { TypedText } from "./TypedText";

type NodeId = keyof typeof adventurePreview.nodes;

export function AdventureHero() {
  const { nodes, pokeLines, speaker } = adventurePreview;
  const reducedMotion = useReducedMotion() ?? false;

  const [nodeId, setNodeId] = useState<NodeId>(adventurePreview.startNode);
  const [lineIndex, setLineIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [poke, setPoke] = useState<{ index: number; text: string } | null>(null);
  const [pokeCount, setPokeCount] = useState(0);
  const [waving, setWaving] = useState(false);
  const waveTimer = useRef<number | undefined>(undefined);

  const node = nodes[nodeId];
  const text = poke ? poke.text : node.lines[lineIndex];
  const lineKey = poke ? `poke-${poke.index}` : `${nodeId}-${lineIndex}`;
  const isLastLine = !poke && lineIndex === node.lines.length - 1;
  const showChoices = revealed && isLastLine;

  const reveal = useCallback(() => setRevealed(true), []);

  const advance = useCallback(() => {
    if (!revealed) {
      setRevealed(true);
      return;
    }
    if (poke) {
      setPoke(null);
      setRevealed(true);
      return;
    }
    if (!isLastLine) {
      playSound("pop");
      setLineIndex((index) => index + 1);
      setRevealed(false);
    }
  }, [revealed, poke, isLastLine]);

  const goTo = useCallback((target: NodeId) => {
    playSound("select");
    setPoke(null);
    setNodeId(target);
    setLineIndex(0);
    setRevealed(false);
  }, []);

  const pokeCharacter = () => {
    playSound("poke");
    setPoke({ index: pokeCount, text: pokeLines[pokeCount % pokeLines.length] });
    setPokeCount((count) => count + 1);
    setRevealed(false);
    setWaving(true);
    window.clearTimeout(waveTimer.current);
    waveTimer.current = window.setTimeout(() => setWaving(false), 1400);
  };

  // Browsers block audio until a gesture; unlock on the first one.
  useEffect(() => {
    const unlock = () => unlockSound();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.clearTimeout(waveTimer.current);
    };
  }, []);

  // Number keys pick dialogue choices, like an adventure game.
  useEffect(() => {
    if (!showChoices) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const choice = node.choices[Number(event.key) - 1] as DialogueChoice | undefined;
      if (!choice) return;
      event.preventDefault();
      document.getElementById(`choice-${choice.id}`)?.click();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showChoices, node]);

  return (
    <section className={styles.hero} aria-labelledby="adventure-speaker">
      <div className={styles.stage}>
        <button
          aria-label={adventurePreview.characterLabel}
          className={styles.characterButton}
          onClick={pokeCharacter}
          type="button"
        >
          <InkCharacter talking={!revealed && !reducedMotion} waving={waving} />
        </button>
        <p className={styles.stageNote}>{adventurePreview.characterNote}</p>
      </div>

      <div className={styles.dialogue}>
        <h1 className={styles.speaker} id="adventure-speaker">
          {speaker}
        </h1>

        <p aria-live="polite" className={styles.srOnly}>
          {text}
        </p>

        <button
          aria-label={revealed ? "Continue" : "Skip typing"}
          className={styles.lineButton}
          onClick={advance}
          type="button"
        >
          <span aria-hidden="true" className={styles.line}>
            <TypedText
              instant={reducedMotion}
              key={lineKey}
              onDone={reveal}
              revealed={revealed}
              text={text}
            />
          </span>
          {revealed && !isLastLine && <span aria-hidden="true" className={styles.more} />}
        </button>

        {showChoices && (
          <ol className={styles.choices}>
            {node.choices.map((choice: DialogueChoice, index) => (
              <li key={choice.id} style={{ animationDelay: `${index * 70}ms` }}>
                <ChoiceItem choice={choice} index={index} onGo={goTo} />
              </li>
            ))}
          </ol>
        )}

        <p className={styles.hint}>
          {showChoices
            ? adventurePreview.keyHint
            : revealed
              ? adventurePreview.continueHint
              : adventurePreview.skipHint}
        </p>
      </div>
    </section>
  );
}

function ChoiceItem({
  choice,
  index,
  onGo
}: {
  choice: DialogueChoice;
  index: number;
  onGo: (target: NodeId) => void;
}) {
  const content = (
    <>
      <span aria-hidden="true" className={styles.choiceKey}>
        {index + 1}
      </span>
      {choice.label}
    </>
  );

  if ("to" in choice) {
    return (
      <button className={styles.choice} id={`choice-${choice.id}`} onClick={() => onGo(choice.to as NodeId)} type="button">
        {content}
      </button>
    );
  }

  if (choice.href.startsWith("/")) {
    return (
      <Link className={styles.choice} href={choice.href} id={`choice-${choice.id}`} onClick={() => playSound("select")}>
        {content}
      </Link>
    );
  }

  return (
    <a className={styles.choice} href={choice.href} id={`choice-${choice.id}`} onClick={() => playSound("select")}>
      {content}
    </a>
  );
}
