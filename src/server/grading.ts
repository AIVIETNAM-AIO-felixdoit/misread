import { diagnose } from "../lib/diagnosis.ts";
import type { Assessment, Lesson } from "../lib/lesson-types";

export type Answers = {
  answerId: string;
  meaningId: string;
  mathId: string;
};

export function validAnswers(lesson: Lesson, answers: Answers): boolean {
  return (
    lesson.answers.some((choice) => choice.id === answers.answerId) &&
    lesson.meanings.en.some((choice) => choice.id === answers.meaningId) &&
    lesson.meanings.vi.some((choice) => choice.id === answers.meaningId) &&
    lesson.mathAnswers.some((choice) => choice.id === answers.mathId)
  );
}

export function gradeAssessment(
  lesson: Lesson,
  answers: Answers,
  attemptId: string,
): Assessment {
  const originalCorrect = answers.answerId === lesson.correctAnswer;
  const meaningCorrect = answers.meaningId === lesson.correctMeaning;
  const mathCorrect = answers.mathId === lesson.correctMath;
  return {
    attemptId,
    diagnosis: originalCorrect
      ? "correct"
      : diagnose(meaningCorrect, mathCorrect),
    originalCorrect,
    meaningCorrect,
    mathCorrect,
    correctAnswerId: lesson.correctAnswer,
    explanation: {
      simpleEnglish: lesson.simpleEnglish,
      vietnamese: lesson.vietnamese,
      contrast: lesson.contrast,
      diagram: lesson.diagram,
    },
  };
}
