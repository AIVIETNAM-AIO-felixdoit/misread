import assert from "node:assert/strict";
import test from "node:test";
import { diagnose } from "./diagnosis.ts";
import { lessons } from "./lessons.ts";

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
  }
});
