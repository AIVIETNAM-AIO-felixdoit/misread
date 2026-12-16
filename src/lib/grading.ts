import { diagnose } from "./diagnosis.ts";
import type { Assessment, Lesson, TransferFeedback } from "./lesson-types";
import { lessonTranslations } from "./lesson-translations.ts";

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
): Assessment {
  const { es, zh } = lessonTranslations[lesson.id];
  const hant = lessonTranslations[lesson.id]["zh-Hant"];
  const originalCorrect = answers.answerId === lesson.correctAnswer;
  const meaningCorrect = answers.meaningId === lesson.correctMeaning;
  const mathCorrect = answers.mathId === lesson.correctMath;
  return {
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
      translations: {
        es: es.explanation,
        zh: zh.explanation,
        "zh-Hant": hant.explanation,
      },
      contrast: {
        ...lesson.contrast,
        this: {
          ...lesson.contrast.this,
          es: es.contrastThis,
          zh: zh.contrastThis,
          "zh-Hant": hant.contrastThis,
        },
        other: {
          ...lesson.contrast.other,
          es: es.contrastOther,
          zh: zh.contrastOther,
          "zh-Hant": hant.contrastOther,
        },
      },
      diagram: {
        ...lesson.diagram,
        translations: {
          es: es.diagramValues,
          zh: zh.diagramValues,
          "zh-Hant": hant.diagramValues,
        },
        caption: {
          ...lesson.diagram.caption,
          es: es.diagramCaption,
          zh: zh.diagramCaption,
          "zh-Hant": hant.diagramCaption,
        },
      },
    },
  };
}

export function gradeTransfer(
  lesson: Lesson,
  choiceId: string,
  previousAttempts: number,
): TransferFeedback {
  const correct = choiceId === lesson.transfer.correct;
  const attempts = previousAttempts + 1;
  const completed = correct || attempts >= 2;
  const extra = lessonTranslations[lesson.id];
  return {
    correct,
    attempts,
    completed,
    mastered: correct,
    ...(completed
      ? {
          correctAnswerId: lesson.transfer.correct,
          explanation: {
            ...lesson.transfer.explanation,
            es: extra.es.transferExplanation,
            zh: extra.zh.transferExplanation,
            "zh-Hant": extra["zh-Hant"].transferExplanation,
          },
        }
      : {}),
  };
}
