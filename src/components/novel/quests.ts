"use client";

import { novel, type QuestId } from "@/data/novel-site";
import { play } from "./sfx";

/**
 * Side quests. Any component calls complete("bonk") etc.; the HUD listens.
 * Progress is kept in localStorage so returning visitors keep their XP.
 */

const KEY = "novel-quests";

export function doneQuests(): QuestId[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function complete(id: QuestId) {
  if (typeof window === "undefined") return;
  const done = doneQuests();
  if (done.includes(id)) return;
  done.push(id);
  try {
    localStorage.setItem(KEY, JSON.stringify(done));
  } catch {
    /* private mode: progress lasts for this visit only */
  }
  const q = novel.quests.find((x) => x.id === id);
  play("ding");
  window.dispatchEvent(new CustomEvent("novel-quest", { detail: { id, label: q?.label ?? id, xp: q?.xp ?? 0 } }));
}

export function xpOf(done: QuestId[]) {
  return novel.quests.filter((q) => done.includes(q.id)).reduce((n, q) => n + q.xp, 0);
}

export const XP_MAX = novel.quests.reduce((n, q) => n + q.xp, 0);
