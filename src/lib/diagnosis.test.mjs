import assert from "node:assert/strict";
import test from "node:test";
import { diagnose } from "./diagnosis.ts";
import { lessons, publicLesson } from "./lessons.ts";
import { lessonTranslations } from "./lesson-translations.ts";
import { extraUi, extraFeedback } from "./extra-ui.ts";
import { gradeAssessment, gradeTransfer, validAnswers } from "./grading.ts";
import { markProgress, parseProgress } from "./progress.ts";

test("the two checks never infer a language gap from the first answer alone", () => {
  assert.equal(diagnose(false, true), "language");
  assert.equal(diagnose(true, false), "math");
  assert.equal(diagnose(false, false), "both");
  assert.equal(diagnose(true, true), "uncertain");
});

test("every lesson has a valid answer for each step", () => {
  for (const lesson of lessons) {
    assert.equal(
      lesson.answers.filter((c) => c.id === lesson.correctAnswer).length,
      1,
    );
    assert.equal(
      lesson.mathAnswers.filter((c) => c.id === lesson.correctMath).length,
      1,
    );
    assert.equal(
      lesson.transfer.answers.filter((c) => c.id === lesson.transfer.correct)
        .length,
      1,
    );
    for (const language of ["en", "vi"]) {
      assert.equal(
        lesson.meanings[language].filter((c) => c.id === lesson.correctMeaning)
          .length,
        1,
      );
    }
    assert.ok(lesson.prompt.includes(lesson.keyword));
    assert.ok(
      lesson.diagram.emphasisIndex >= 0 &&
        lesson.diagram.emphasisIndex < lesson.diagram.values.length,
    );
    assert.ok(lesson.transfer.support.simpleEnglish.trim());
    assert.ok(lesson.transfer.support.vietnamese.trim());
    assert.ok(lesson.transfer.support.diagram.length > 0);
    assert.ok(lesson.transfer.support.diagram.every((item) => item.trim()));
  }
});

test("display lessons omit grading keys", () => {
  for (const lesson of lessons) {
    const publicData = publicLesson(lesson);
    assert.equal("correctAnswer" in publicData, false);
    assert.equal("correctMeaning" in publicData, false);
    assert.equal("correctMath" in publicData, false);
    assert.equal("simpleEnglish" in publicData, false);
    assert.equal("diagram" in publicData, false);
    assert.equal("correct" in publicData.transfer, false);
    assert.equal("explanation" in publicData.transfer, false);
    assert.equal(publicData.transfer.support.vietnamese, lesson.transfer.support.vietnamese);
    assert.ok(publicData.transfer.support.translations.es);
    assert.ok(publicData.transfer.support.translations.zh);
    assert.ok(publicData.transfer.support.translations["zh-Hant"]);
  }
});

test("the curated catalog is complete in five support languages", () => {
  assert.ok(lessons.length >= 8);
  assert.equal(
    new Set(lessons.map((lesson) => lesson.id)).size,
    lessons.length,
  );
  for (const lesson of lessons) {
    for (const choices of [
      lesson.answers,
      lesson.mathAnswers,
      lesson.transfer.answers,
    ]) {
      assert.equal(
        new Set(choices.map((choice) => choice.id)).size,
        choices.length,
      );
      assert.ok(choices.every((choice) => choice.text.trim().length > 0));
    }
    assert.deepEqual(
      lesson.meanings.en.map((choice) => choice.id),
      lesson.meanings.vi.map((choice) => choice.id),
    );
    for (const language of ["en", "vi"]) {
      assert.ok(lesson.title[language].trim());
      assert.ok(lesson.meaningPrompt[language].trim());
      assert.ok(lesson.mathPrompt[language].trim());
      assert.ok(lesson.diagram.caption[language].trim());
      assert.ok(lesson.transfer.explanation[language].trim());
    }
    for (const language of ["es", "zh", "zh-Hant"]) {
      const translation = lessonTranslations[lesson.id]?.[language];
      assert.ok(translation, `${lesson.id} needs ${language}`);
      assert.deepEqual(
        translation.meanings.map((choice) => choice.id),
        lesson.meanings.en.map((choice) => choice.id),
      );
      assert.equal(translation.answerLabels.length, lesson.answers.length);
      assert.equal(translation.transferAnswerLabels.length, lesson.transfer.answers.length);
      assert.equal(translation.diagramValues.length, lesson.diagram.values.length);
      assert.ok(translation.answerLabels.every((label) => label.trim()));
      assert.ok(translation.transferAnswerLabels.every((label) => label.trim()));
      assert.ok(translation.diagramValues.every((label) => label.trim()));
      assert.deepEqual(
        publicLesson(lesson).answersByLanguage[language].map((choice) => choice.id),
        lesson.answers.map((choice) => choice.id),
      );
      for (const key of [
        "title", "meaningPrompt", "mathPrompt", "explanation",
        "contrastThis", "contrastOther", "diagramCaption",
        "transferSupport", "transferExplanation",
      ]) {
        assert.ok(translation[key].trim(), `${lesson.id} ${language} ${key}`);
      }
      assert.ok(translation.meanings.every((choice) => choice.text.trim()));
    }
  }
  assert.equal(extraUi["zh-Hant"].libraryTitle, "探索關鍵詞課程。");
  assert.ok(extraFeedback.language["zh-Hant"].body.includes("片語"));
  assert.equal(lessonTranslations["raised-by"]["zh-Hant"].title, "價格變化");
});

test("local grading distinguishes all outcomes", () => {
  const lesson = lessons[0];
  assert.equal(
    validAnswers(lesson, { answerId: "invalid", meaningId: "to", mathId: "8" }),
    false,
  );
  const scenarios = [
    [{ answerId: "5", meaningId: "to", mathId: "8" }, "language"],
    [{ answerId: "5", meaningId: "add", mathId: "5" }, "math"],
    [{ answerId: "5", meaningId: "to", mathId: "5" }, "both"],
    [{ answerId: "5", meaningId: "add", mathId: "8" }, "uncertain"],
    [{ answerId: "8", meaningId: "add", mathId: "8" }, "correct"],
  ];
  for (const [answers, expected] of scenarios) {
    assert.equal(
      gradeAssessment(lesson, answers).diagnosis,
      expected,
    );
  }
  const translated = gradeAssessment(lesson, scenarios[0][0]);
  assert.ok(translated.explanation.translations.es);
  assert.ok(translated.explanation.translations.zh);
  assert.ok(translated.explanation.translations["zh-Hant"]);
  assert.ok(translated.explanation.contrast.this.es);
  assert.deepEqual(
    translated.explanation.diagram.translations.zh,
    lessonTranslations[lesson.id].zh.diagramValues,
  );
});

test("transfer is mastered on a correct answer or explored after two misses", () => {
  const lesson = lessons[0];
  const firstTry = gradeTransfer(lesson, "6", 0);
  assert.equal(firstTry.completed, false);
  const secondTry = gradeTransfer(lesson, "10", firstTry.attempts);
  assert.equal(secondTry.completed, true);
  assert.equal(secondTry.mastered, true);
  assert.ok(secondTry.explanation.es);
  assert.ok(secondTry.explanation.zh);
  assert.ok(secondTry.explanation["zh-Hant"]);

  const secondMiss = gradeTransfer(lesson, "14", firstTry.attempts);
  assert.equal(secondMiss.completed, true);
  assert.equal(secondMiss.mastered, false);
  assert.equal(secondMiss.correctAnswerId, "10");
});

test("device progress keeps mastered lessons and ignores malformed data", () => {
  const ids = lessons.map((lesson) => lesson.id);
  const empty = parseProgress("not JSON", ids);
  assert.deepEqual(empty, { completedLessonIds: [], masteredLessonIds: [] });
  const explored = markProgress(empty, ids[0], false);
  const mastered = markProgress(explored, ids[0], true);
  assert.deepEqual(mastered.completedLessonIds, [ids[0]]);
  assert.deepEqual(mastered.masteredLessonIds, [ids[0]]);
  assert.deepEqual(
    parseProgress(JSON.stringify({ completedLessonIds: ["invalid"], masteredLessonIds: [ids[0]] }), ids),
    mastered,
  );
});
