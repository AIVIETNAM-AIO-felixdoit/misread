import OpenCC from "opencc-js";
import { writeFileSync } from "node:fs";
import { extraUi, extraFeedback } from "../src/lib/extra-ui.ts";
import { baseLessonTranslations } from "../src/server/lesson-translations.ts";

const convert = OpenCC.Converter({ from: "cn", to: "twp" });

function traditional(value) {
  if (typeof value === "string") return convert(value);
  if (Array.isArray(value)) return value.map(traditional);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, traditional(item)]),
    );
  }
  return value;
}

const ui = traditional(extraUi.zh);
ui.noAccount = ui.noAccount.replace("賬號", "帳號");
const feedback = Object.fromEntries(
  Object.entries(extraFeedback).map(([diagnosis, locales]) => [
    diagnosis,
    traditional(locales.zh),
  ]),
);
const lessons = Object.fromEntries(
  Object.entries(baseLessonTranslations).map(([id, locales]) => [
    id,
    traditional(locales.zh),
  ]),
);

writeFileSync(
  new URL("../src/lib/zh-hant.ts", import.meta.url),
  `export const zhHantUi = ${JSON.stringify(ui, null, 2)};\n\n` +
    `export const zhHantFeedback = ${JSON.stringify(feedback, null, 2)};\n`,
);
writeFileSync(
  new URL("../src/server/zh-hant-lessons.ts", import.meta.url),
  `export const zhHantLessons = ${JSON.stringify(lessons, null, 2)};\n`,
);
