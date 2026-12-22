import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { caseStudies } from "@/data/case-studies";
import type { CaseStudy } from "@/data/case-types";

const DEV = process.env.NODE_ENV === "development";

/** Files in src/data/private/ are ignored by git and only read while developing. */
function readPrivate<T>(name: string, empty: T): T {
  const file = join(process.cwd(), "src/data/private", name);
  return DEV && existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as T) : empty;
}

/**
 * Every case the current environment may show. Local drafts and open questions
 * come from the private folder, so a build can never publish them.
 */
export function allCases(): CaseStudy[] {
  const todos = readPrivate<Record<string, string[]>>("todos.json", {});
  const held = readPrivate<CaseStudy[]>("blink-next.json", []).map((c) => ({ ...c, held: true }));
  return [...caseStudies.map((c) => ({ ...c, todo: todos[c.slug] ?? [] })), ...held];
}

export const findCase = (slug: string) => allCases().find((c) => c.slug === slug);
