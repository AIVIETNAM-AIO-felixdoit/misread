import assert from "node:assert/strict";
import test from "node:test";
import { choiceSeed, orderChoices } from "./choice-order.ts";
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

/** The four questions of a lesson with the id of each correct answer. */
function lessonQuestions(lesson) {
  return [
    ["question", lesson.answers, lesson.correctAnswer],
    ["meaning", lesson.meanings.en, lesson.correctMeaning],
    ["math", lesson.mathAnswers, lesson.correctMath],
    ["transfer", lesson.transfer.answers, lesson.transfer.correct],
  ];
}

function correctSlot(lesson, step, choices, correctId) {
  return orderChoices(choices, choiceSeed(lesson.id, step)).findIndex(
    (choice) => choice.id === correctId,
  );
}

test("choice order is stable and keeps every choice", () => {
  const choices = lessons[0].answers;
  const seed = choiceSeed(lessons[0].id, "question");
  const first = orderChoices(choices, seed);
  assert.deepEqual(orderChoices(choices, seed), first);
  assert.deepEqual(
    first.map((choice) => choice.id).sort(),
    choices.map((choice) => choice.id).sort(),
  );
  assert.deepEqual(
    choices.map((choice) => choice.id),
    lessons[0].answers.map((choice) => choice.id),
    "ordering must not change the lesson data",
  );
});

test("correct answers do not all sit in the same slot", () => {
  const usedSlots = new Set();
  for (const lesson of lessons) {
    const slots = lessonQuestions(lesson).map(([step, choices, correctId]) =>
      correctSlot(lesson, step, choices, correctId),
    );
    assert.ok(slots.every((slot) => slot >= 0), `${lesson.id} lost an answer`);
    assert.ok(
      new Set(slots).size > 1,
      `${lesson.id}: every correct answer is choice ${String.fromCharCode(65 + slots[0])}`,
    );
    for (const slot of slots) usedSlots.add(slot);
  }
  assert.ok(usedSlots.has(0), "no correct answer is ever choice A");
  assert.ok(usedSlots.size > 1, "every correct answer is in the same slot");
});

/**
 * The phrase a lesson teaches. A short single-word keyword such as "by" is
 * too common on its own, so it is joined to the word before it ("raised by").
 */
function keyPhrase(lesson) {
  const keyword = lesson.keyword.toLowerCase();
  if (keyword.includes(" ") || keyword.length > 3) return keyword;
  const words = lesson.prompt.toLowerCase().match(/[a-z]+/g) ?? [];
  const index = words.indexOf(keyword);
  return index > 0 ? `${words[index - 1]} ${keyword}` : keyword;
}

test("transfer questions do not repeat the lesson's key phrase", () => {
  assert.equal(keyPhrase(lessons.find((l) => l.id === "raised-by")), "raised by");
  for (const lesson of lessons) {
    const phrase = keyPhrase(lesson);
    const transfer = lesson.transfer.prompt.toLowerCase().replace(/\s+/g, " ");
    assert.ok(
      lesson.prompt.toLowerCase().includes(phrase),
      `${lesson.id}: key phrase "${phrase}" is not in the original problem`,
    );
    assert.equal(
      new RegExp(`\\b${phrase}\\b`).test(transfer),
      false,
      `${lesson.id}: transfer repeats "${phrase}"`,
    );
  }
});
