import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import type { Assessment, TransferFeedback } from "../lib/lesson-types";
import type { Lesson } from "../lib/lesson-types";
import { lessonTranslations } from "./lesson-translations.ts";

let database: DatabaseSync | undefined;

export function getDatabase(): DatabaseSync {
  if (database) return database;
  const location =
    process.env.MISREAD_DB_PATH === ":memory:"
      ? ":memory:"
      : process.env.MISREAD_DB_PATH
        ? resolve(process.env.MISREAD_DB_PATH)
        : resolve(process.cwd(), ".data", "misread.sqlite");
  if (location !== ":memory:")
    mkdirSync(dirname(location), { recursive: true });
  const db = new DatabaseSync(location);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS attempts (
      id TEXT PRIMARY KEY,
      learner_id TEXT NOT NULL,
      lesson_id TEXT NOT NULL,
      original_choice TEXT NOT NULL,
      meaning_choice TEXT NOT NULL,
      math_choice TEXT NOT NULL,
      diagnosis TEXT NOT NULL,
      transfer_attempts INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      mastered INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS attempts_learner_idx ON attempts(learner_id, lesson_id);
    CREATE TABLE IF NOT EXISTS transfer_responses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      attempt_id TEXT NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
      choice_id TEXT NOT NULL,
      is_correct INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  database = db;
  return db;
}

export function saveAssessment(input: {
  learnerId: string;
  lesson: Lesson;
  answerId: string;
  meaningId: string;
  mathId: string;
  assessment: Assessment;
}): void {
  getDatabase()
    .prepare(
      `INSERT INTO attempts
      (id, learner_id, lesson_id, original_choice, meaning_choice, math_choice, diagnosis)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      input.assessment.attemptId,
      input.learnerId,
      input.lesson.id,
      input.answerId,
      input.meaningId,
      input.mathId,
      input.assessment.diagnosis,
    );
}

type AttemptRow = {
  id: string;
  learner_id: string;
  lesson_id: string;
  transfer_attempts: number;
  completed: number;
  mastered: number;
};

export function saveTransfer(input: {
  attemptId: string;
  learnerId: string;
  lesson: Lesson;
  choiceId: string;
}): TransferFeedback | null {
  const extra = lessonTranslations[input.lesson.id];
  const explanation = {
    ...input.lesson.transfer.explanation,
    es: extra.es.transferExplanation,
    zh: extra.zh.transferExplanation,
    "zh-Hant": extra["zh-Hant"].transferExplanation,
  };
  const db = getDatabase();
  db.exec("BEGIN IMMEDIATE");
  try {
    const row = db
      .prepare(
        "SELECT id, learner_id, lesson_id, transfer_attempts, completed, mastered FROM attempts WHERE id = ?",
      )
      .get(input.attemptId) as AttemptRow | undefined;
    if (
      !row ||
      row.learner_id !== input.learnerId ||
      row.lesson_id !== input.lesson.id
    ) {
      db.exec("ROLLBACK");
      return null;
    }
    if (row.completed) {
      db.exec("COMMIT");
      return {
        correct: Boolean(row.mastered),
        attempts: row.transfer_attempts,
        completed: true,
        mastered: Boolean(row.mastered),
        correctAnswerId: input.lesson.transfer.correct,
        explanation,
      };
    }
    const correct = input.choiceId === input.lesson.transfer.correct;
    const attempts = row.transfer_attempts + 1;
    const completed = correct || attempts >= 2;
    db.prepare(
      "INSERT INTO transfer_responses (attempt_id, choice_id, is_correct) VALUES (?, ?, ?)",
    ).run(input.attemptId, input.choiceId, Number(correct));
    db.prepare(
      `UPDATE attempts SET transfer_attempts = ?, completed = ?, mastered = ?,
      updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
    ).run(attempts, Number(completed), Number(correct), input.attemptId);
    db.exec("COMMIT");
    return {
      correct,
      attempts,
      completed,
      mastered: correct,
      ...(completed
        ? {
            correctAnswerId: input.lesson.transfer.correct,
            explanation,
          }
        : {}),
    };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function completedLessons(learnerId: string): string[] {
  const rows = getDatabase()
    .prepare(
      "SELECT DISTINCT lesson_id FROM attempts WHERE learner_id = ? AND completed = 1",
    )
    .all(learnerId) as { lesson_id: string }[];
  return rows.map((row) => row.lesson_id);
}

export function masteredLessons(learnerId: string): string[] {
  const rows = getDatabase()
    .prepare(
      "SELECT DISTINCT lesson_id FROM attempts WHERE learner_id = ? AND mastered = 1",
    )
    .all(learnerId) as { lesson_id: string }[];
  return rows.map((row) => row.lesson_id);
}

export function newAttemptId(): string {
  return randomUUID();
}
