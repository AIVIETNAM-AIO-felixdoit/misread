export type Progress = {
  completedLessonIds: string[];
  masteredLessonIds: string[];
};

const storageKey = "misread-progress-v1";
const emptyProgress: Progress = {
  completedLessonIds: [],
  masteredLessonIds: [],
};

export function parseProgress(raw: string | null, lessonIds: string[]): Progress {
  if (!raw) return emptyProgress;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return emptyProgress;
    const record = value as Record<string, unknown>;
    const valid = new Set(lessonIds);
    const clean = (input: unknown) =>
      Array.isArray(input)
        ? [...new Set(input.filter((id): id is string => typeof id === "string" && valid.has(id)))]
        : [];
    const masteredLessonIds = clean(record.masteredLessonIds);
    const completedLessonIds = [
      ...new Set([...clean(record.completedLessonIds), ...masteredLessonIds]),
    ];
    return { completedLessonIds, masteredLessonIds };
  } catch {
    return emptyProgress;
  }
}

export function markProgress(
  progress: Progress,
  lessonId: string,
  mastered: boolean,
): Progress {
  return {
    completedLessonIds: [...new Set([...progress.completedLessonIds, lessonId])],
    masteredLessonIds: mastered
      ? [...new Set([...progress.masteredLessonIds, lessonId])]
      : progress.masteredLessonIds,
  };
}

export function loadProgress(lessonIds: string[]): Progress {
  try {
    return parseProgress(localStorage.getItem(storageKey), lessonIds);
  } catch {
    return emptyProgress;
  }
}

export function storeProgress(progress: Progress): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
