# Misread

Misread is a short, multilingual lesson for students solving math word problems in English. A wrong answer can come from reading the wording differently, from the calculation, from both, or from a one-off slip. The app asks two small follow-up questions before suggesting what to practice. It then shows a simpler English sentence, an explanation in the selected support language, a visual model, and a new question that uses a look-alike phrase.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>, or try the [live demo](https://misread.vercel.app). No account or API key is needed.

## Demo flow

1. Start the first lesson. For “raised **by** $5,” choose **$5** to model reading “by” as “to.”
2. In the meaning check, choose “Change the price until it is $5.” In the math check, choose **8** for `3 + 5`.
3. The feedback suggests a possible wording mix-up and shows `raised by` beside `raised to`. Switch between the two phrases in the interactive model: starting from $3, **raised by $5** ends at $8, while **raised to $5** ends at $5. It does not claim certainty from one response.
4. Solve the transfer question, which swaps in the look-alike phrase: a pen at $4 is raised **to** $10, so the answer is **$10**. If needed, open its optional simpler English, support-language, and diagram hints. Open the word library for seven more lessons.

Choose English, Vietnamese, Spanish, Simplified Chinese, or Traditional Chinese in the header. The English word problem stays in English so the reading skill is still tested; checks, answer choices, feedback, and hints use the selected support language. The choice is remembered on the device. The A+ button enlarges explanatory text, and the listen button reads English questions aloud when the browser supports speech synthesis. The flow uses native buttons and visible keyboard focus. No learner account is needed.

## Static app and data

The eight curated lessons live in `src/lib/lessons.ts`, with Spanish and Simplified Chinese support text in `src/lib/lesson-translations.ts`. Traditional Chinese content is generated from the Simplified Chinese source with OpenCC and stored in the repository. After editing Simplified Chinese text, run `npm run generate:hant` and review the generated wording. Lessons and deterministic grading rules are bundled into the static site. Each question shows its choices in a fixed order that does not always put the correct answer first. No backend, database, account, or external API is needed to run the app. Answer keys are available in the downloaded JavaScript, so this is a learning demo rather than a secure exam system.

Explored and mastered lesson IDs are saved in the browser's local storage. Progress survives a reload on the same browser and device, but it does not sync across devices and is lost if browser storage is cleared. The app does not send answers or progress to a server.

The app accepts up to two transfer answers. A correct answer marks the lesson mastered; after two incorrect answers it reveals the answer and marks the lesson explored. The interactive phrase switch in the first lesson is a teaching model and does not change the assessment result.

## Deploy to Vercel

Run `npm run build` to produce the static `out/` directory. Import this repository into Vercel as a Next.js project, or deploy from the CLI with `vercel deploy --prod`. The build uses Next.js static export and requires no environment variables, server functions, or database. If configuring Vercel manually, use `npm run build` as the build command and `out` as the output directory.

## How the diagnosis works

For a wrong original answer, the app records whether the learner selected the intended meaning and whether they solved the corresponding calculation. It suggests:

| Meaning check | Math check | Feedback                     |
| ------------- | ---------- | ---------------------------- |
| Incorrect     | Correct    | Possible wording mix-up      |
| Correct       | Incorrect  | Math step may need practice  |
| Incorrect     | Incorrect  | Work on both steps           |
| Correct       | Correct    | Possible slip; cause unclear |

All learners answer the meaning and calculation checks, even if the first answer is correct. These are learning cues, **not a validated assessment** of a student. The eight lesson examples are curated and deterministic so the demo remains inspectable and works without external services.

The [Devpost copy](DEVPOST.md) and [submission draft](SUBMISSION.md) include the project description, a video outline, and a final checklist. The [learner check](USABILITY_TEST.md) provides a short protocol for gathering honest feedback before submission.

## Checks

```bash
npm run lint
npm test
npm run typecheck
npm run build
```

With the local server running and Chrome installed, `npm run check:responsive` checks the full lesson flow at four screen widths in all five support languages, including larger text. It does not record the screen.
