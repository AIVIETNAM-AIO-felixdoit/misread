<p align="center">
  <img src="docs/banner.png" alt="Misread: raised by $5 gives $8, raised to $5 gives $5" width="100%">
</p>

# Misread

**Misread helps students who learn math in English find out whether a wrong answer came from the wording or the calculation, then teaches the phrase that tripped them up.**

[![Live demo](https://img.shields.io/badge/demo-misread.vercel.app-6e4acb)](https://misread.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Ryze Hacks 2026](https://img.shields.io/badge/Ryze%20Hacks-2026-f8e9b9)](https://ryzeapp.org/hackathon)

- **[Live demo](https://misread.vercel.app)**: runs in the browser, no account, no install
- **[Demo video](https://youtu.be/P1Z1ffyRDAc)** (2 min 11 s)
- Built from scratch during **[Ryze Hacks 2026](https://ryzeapp.org/hackathon)** (Devpost, December 10 to 17, 2026) by team SAFundamental
- Tracks: Accessible Education, Best Design

## The problem

“A notebook costs $3. Its price is raised **by** $5.” The answer is $8. Change one word to “raised **to** $5” and the answer is $5.

Students who learn math in a second language lose marks on questions like this even when their arithmetic is fine. A normal worksheet or quiz app only sees a wrong number. It marks $5 as wrong, shows $8, and the student goes away thinking they are bad at addition. A teacher can find the real cause by asking the student to explain, but that takes one-to-one time most classrooms do not have.

Misread asks the two follow-up questions a teacher would ask: what does this phrase mean, and can you do the calculation without the English in the way?

## What it does

A learner opens the site, picks a support language (English, Vietnamese, Spanish, Simplified Chinese or Traditional Chinese) and starts a two-minute lesson. The word problem itself stays in English, because reading it is the skill being practised. Everything around it, including the checks, feedback and hints, uses the support language.

| Question | Feedback | New question |
| --- | --- | --- |
| ![English word problem with three answer choices](docs/screenshot-question.png) | ![Feedback screen suggesting a wording mix-up, with a by/to switch](docs/screenshot-feedback.png) | ![Transfer question using raised to, with hints open](docs/screenshot-transfer.png) |

Each lesson runs in six short steps:

1. Answer the English word problem.
2. Choose which calculation the key phrase describes (the meaning check).
3. Solve the same calculation with no English sentence (the math check).
4. Read what Misread noticed, with the phrase explained in simpler English, in the support language and as a diagram. In lesson 1 the learner can switch between “raised by $5” and “raised to $5” and watch the amount added and the final price change.
5. Solve a new question that uses the look-alike phrase. After “raised by”, the new question says “raised to”, so copying the earlier pattern gives the wrong answer. Hints in simple English, the support language and a diagram are available but closed.
6. See whether the phrase is mastered, and pick another lesson from the word library.

The library has eight lessons: `raised by`, `twice as many`, `at least`, `each`, `shared equally`, `more than`, `fewer than` and `per hour`.

Other details:

- An A+ button enlarges the explanatory text.
- “Listen to the question” reads the English problem aloud with the browser's speech synthesis.
- Controls are native HTML buttons, radio inputs, a select and a details panel, with a visible keyboard focus.
- Progress and the chosen language are saved in the browser. Nothing is sent to a server.

## How the diagnosis works

The original answer alone cannot show why it was wrong, so Misread combines the two checks:

| Meaning check | Math check | Feedback shown |
| --- | --- | --- |
| Wrong | Right | Possible wording mix-up |
| Right | Wrong | The math step may need practice |
| Wrong | Wrong | Work on both steps |
| Right | Right | Possible slip, cause unclear |

The feedback is worded as a learning clue, not a verdict. Three multiple-choice answers are not enough to diagnose a student with certainty, and the app does not claim to.

```mermaid
flowchart LR
  A[English word problem] --> B[Meaning check]
  B --> C[Math check]
  C --> D{diagnose}
  D --> E[Feedback: simple English, support language, diagram]
  E --> F[New question with the look-alike phrase]
  F --> G[Progress saved in the browser]
```

The code is small enough to read in one sitting:

- [`src/lib/lessons.ts`](src/lib/lessons.ts): the eight lessons, their answer keys and transfer questions
- [`src/lib/diagnosis.ts`](src/lib/diagnosis.ts): the four-way rule in the table above
- [`src/lib/grading.ts`](src/lib/grading.ts): grades the three answers and the transfer question, and allows two tries on the transfer
- [`src/lib/lesson-translations.ts`](src/lib/lesson-translations.ts): Spanish and Simplified Chinese text; Traditional Chinese is generated from it by [`scripts/generate-hant.mjs`](scripts/generate-hant.mjs)
- [`src/lib/progress.ts`](src/lib/progress.ts): reads and writes progress in local storage and ignores malformed data
- [`src/app/page.tsx`](src/app/page.tsx): the interface and lesson flow

Grading is deterministic. The running app calls no AI model and no external API, so the same answers always give the same feedback.

## What is real and what is not

| Part | Status |
| --- | --- |
| Lesson flow, grading, diagnosis, progress | Working, runs fully in the browser |
| Eight lessons | Written by hand; there is no lesson generator |
| Vietnamese and English text | Written by the team |
| Spanish and Simplified Chinese text | Written by the team and checked line by line with an AI assistant; not yet reviewed by a native speaker |
| Traditional Chinese text | Converted from Simplified Chinese with OpenCC |
| Listen button | Depends on the voices the browser provides |

## Run it locally

Requires Node.js 22.13 or newer.

```bash
git clone https://github.com/AIVIETNAM-AIO-felixdoit/misread.git
cd misread
npm ci
npm run dev
```

Open http://localhost:3000. No `.env` file, API key or database is needed.

To build the static site that is deployed:

```bash
npm run build   # writes the static site to out/
```

Pushes to `main` deploy to [misread.vercel.app](https://misread.vercel.app) after the GitHub Actions checks pass. The workflow builds on GitHub Actions and uploads the build to the existing Vercel project. It uses the repository's `VERCEL_TOKEN` Actions secret, scoped to this Vercel project. You can also start it manually with **Actions → CI and deploy → Run workflow**.

After editing Simplified Chinese text, run `npm run generate:hant` and read the generated Traditional Chinese.

## Checks

```bash
npm run lint
npm test
npm run typecheck
npm run build
npm run check:responsive   # needs the site running and Chrome installed
```

`npm test` runs 10 tests. They cover the answer keys of every lesson, that the lesson data passed to the interface leaves out the answer keys, all four diagnosis outcomes, the two-try rule on the transfer question, translation completeness in every language, and how progress handles bad stored data.

`npm run check:responsive` opens the site in Chrome, completes lesson 1 in each language at widths of 320, 390, 768 and 1280 pixels with large text on, and checks 140 screens for horizontal overflow, overlapping header controls and the Vietnamese font. It also reloads the page to confirm progress and language are kept, and fails if the page calls any `/api/` route. All 140 screens pass on the current build.

GitHub Actions runs lint, tests, type checks and the build on every push and pull request. Production deployment runs only from `main` after those checks pass.

## Bugs we fixed

**The correct answer was always choice A.** All 32 questions listed the right answer first, so clicking A on every screen passed every lesson and produced a “correct” diagnosis. Choices are now shown in a fixed order per question, based on a hash of the lesson and question, so the order is stable across visits and languages but the correct answer lands on A, B or C (14, 9 and 9 times).

**The new question repeated the original phrase.** Lesson 1 asked “raised by $5” and then “raised by $6”. A learner could copy the pattern without reading, so a correct answer proved little. Each new question now uses the look-alike phrase that the feedback screen contrasts, such as “raised to”, “two more”, “at most” or “fewer than”.

Smaller fixes: the site had no tab icon and returned a 404 on every load, a tagline appeared twice on lesson screens, and a hint diagram showed a doubled arrow. Regression tests now cover the two main fixes ([#6](https://github.com/AIVIETNAM-AIO-felixdoit/misread/issues/6)).

## Limitations

- **Only three students have tried it.** All three answered lesson 1 and its new question correctly, explained “by” and “to”, and did not open a hint ([#3](https://github.com/AIVIETNAM-AIO-felixdoit/misread/issues/3)). Because nobody got the first question wrong, the wrong-answer feedback has not been tested with a learner, and we make no claim about learning gains. The protocol is in [`USABILITY_TEST.md`](USABILITY_TEST.md).
- **Spanish and Chinese text has not been reviewed by native speakers** ([#2](https://github.com/AIVIETNAM-AIO-felixdoit/misread/issues/2)). An AI-assisted pass fixed wrong measure words, a missing subject and unclear wording, but this is not a human review.
- **Not yet tested with a screen reader or on real phones** ([#4](https://github.com/AIVIETNAM-AIO-felixdoit/misread/issues/4), [#5](https://github.com/AIVIETNAM-AIO-felixdoit/misread/issues/5)).
- **Eight lessons, multiple choice only.** Teachers cannot add their own phrases yet.
- **Answer keys ship with the page's JavaScript**, because grading runs in the browser. This is a practice tool, not a secure test.
- **Progress stays on one device** and is lost if browser storage is cleared.

## What's next

1. Test lesson 1 with more students, especially ones who misread “raised by”, and fix what confuses them.
2. Have the Spanish and Chinese text reviewed by native speakers.
3. Let teachers write and review their own phrase pairs.
4. Track whether a learner still gets a phrase right a few days later, not only straight after the lesson.

## Built with

- [Next.js](https://nextjs.org) (static export), [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org), MIT licence
- [Tailwind CSS](https://tailwindcss.com) and hand-written CSS, MIT licence
- [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) via Fontsource, SIL Open Font Licence
- [OpenCC](https://github.com/nk2028/opencc-js) for Simplified to Traditional Chinese, Apache 2.0
- [Playwright](https://playwright.dev) for the layout checks, Apache 2.0
- The browser Web Speech API for reading questions aloud

This repository does not include a licence file yet.
