# Misread

Misread is a short, bilingual lesson for students solving math word problems in English. A wrong answer can come from reading the wording differently, from the calculation, from both, or from a one-off slip. The app asks two small follow-up questions before suggesting what to practice. It then shows a simpler English sentence, a Vietnamese explanation, a visual model, and a new question.

## Run locally

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. No account or API key is needed.

## Demo flow

1. Start the first lesson. For “raised **by** $5,” choose **$5** to model reading “by” as “to.”
2. In the meaning check, choose “Change the price until it is $5.” In the math check, choose **8** for `3 + 5`.
3. The feedback suggests a possible wording mix-up and shows `raised by` beside `raised to`. It does not claim certainty from one response.
4. Solve the transfer question. Try the other two lessons for multiplication language and minimum bounds.

Switch EN/VI in the header. The A+ button enlarges explanatory text, and the listen button reads English questions aloud when the browser supports speech synthesis. The flow uses native buttons and visible keyboard focus. Progress is stored locally in the browser; no learner account or personal information is collected.

## How the diagnosis works

For a wrong original answer, the app records whether the learner selected the intended meaning and whether they solved the corresponding calculation. It suggests:

| Meaning check | Math check | Feedback                     |
| ------------- | ---------- | ---------------------------- |
| Incorrect     | Correct    | Possible wording mix-up      |
| Correct       | Incorrect  | Math step may need practice  |
| Incorrect     | Incorrect  | Work on both steps           |
| Correct       | Correct    | Possible slip; cause unclear |

For a correct original answer, the app skips the checks and goes to the explanation and transfer question. These are learning cues, **not a validated assessment** of a student. The three lesson examples are curated and deterministic so the demo remains inspectable and works without external services.

The [submission draft](SUBMISSION.md) includes a short description, a video outline, and a final checklist.

## Checks

```bash
npm run lint
npm test
npm run typecheck
npm run build
```
