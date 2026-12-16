export type Diagnosis = "correct" | "language" | "math" | "both" | "uncertain";

/** The original wrong answer alone cannot reveal its cause. */
export function diagnose(
  meaningCorrect: boolean,
  mathCorrect: boolean,
): Diagnosis {
  if (!meaningCorrect && mathCorrect) return "language";
  if (meaningCorrect && !mathCorrect) return "math";
  if (!meaningCorrect && !mathCorrect) return "both";
  return "uncertain";
}
