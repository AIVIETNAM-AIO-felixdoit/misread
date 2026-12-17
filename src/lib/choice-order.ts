import type { Choice } from "./lesson-types.ts";

/** The four questions in a lesson, in the order a learner sees them. */
export type ChoiceStep = "question" | "meaning" | "math" | "transfer";

/** Seed for one question, so each question gets its own stable order. */
export function choiceSeed(lessonId: string, step: ChoiceStep): string {
  return `${lessonId}:${step}`;
}

/** Stable per-question order so the right answer is not always first. */
export function orderChoices(choices: Choice[], seed: string): Choice[] {
  const rank = (id: string) => {
    let hash = 2166136261;
    for (const char of `${seed}:${id}`) {
      hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    }
    return hash >>> 0;
  };
  return [...choices].sort((a, b) => rank(a.id) - rank(b.id));
}
