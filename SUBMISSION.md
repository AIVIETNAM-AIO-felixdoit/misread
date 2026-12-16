# Ryze Hacks submission draft

## Project title

Misread — Learn the question before solving it

## Short description

Misread helps students learning math in English tell whether a wrong word-problem answer may come from the wording, the calculation, both, or a simple slip. It then teaches the key phrase in simpler English and the learner's support language, shows a visual model, and offers a new question that uses a look-alike phrase.

## The problem

In a word problem, “raised **by** $5” and “raised **to** $5” describe different changes. A student who answers incorrectly may understand addition but misread the English phrase. A single wrong answer cannot reveal the cause, so the learner needs feedback that checks both meaning and math before suggesting what to practice.

## What we built

Misread is a responsive web app with eight short lessons covering phrases such as `raised by`, `twice as many`, `at least`, `each`, `shared equally`, `more than`, `fewer than`, and `per hour`. Each lesson has an original English question, a meaning check, a calculation check, multilingual and visual feedback, and a transfer question that switches to the look-alike phrase, with optional simple English, support-language, and visual hints. The first lesson also lets learners switch one word from `raised by` to `raised to` and see the amount added and final price change. The support language can be English, Vietnamese, Spanish, Simplified Chinese, or Traditional Chinese. It supports keyboard navigation, larger explanatory text, optional spoken English questions, and progress saved in browser storage on the same device. The site needs no backend.

The lesson engine is deliberately curated and deterministic. It does not claim to diagnose a student's ability with certainty. A future version could evaluate the feedback with students and teachers.

## Suggested 3-minute video

| Time      | Show                                                                    | Say                                                                                                                          |
| --------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 0:00–0:25 | Hero and first problem                                                  | “One word changes the answer: raised **by** versus raised **to**.”                                                           |
| 0:25–1:10 | Pick `$5`, choose the “change until $5” meaning, then solve `3 + 5 = 8` | “The first answer alone is ambiguous. Two checks reveal that the calculation works, while the phrase may have been misread.” |
| 1:10–1:55 | Feedback screen; switch between `raised by` and `raised to`               | “Changing one word turns `$3 + $5 = $8` into `$3 + $2 = $5`. The learner can see exactly what changed.”                      |
| 1:55–2:25 | Transfer question; answer `$10`                                         | “The new question swaps in ‘raised to’, so the learner has to read the phrase, not repeat a pattern.”                                                      |
| 2:25–2:50 | Show the support-language cards, switch Chinese variants, enlarge text   | “The interface supports different language and reading needs.”                                                               |
| 2:50–3:00 | Show other lesson titles                                                | “The same learning flow covers multiple kinds of mathematical English.”                                                      |

## Submission checklist

- Live demo: https://misread.vercel.app
- Register on Ryze and Devpost; enter the Ryze Submission ID in the Devpost submission.
- Opt in to **Best Accessible Education Project** and **Best Design** if the form permits both.
- Add a public repository or deployed demo link and a YouTube/Vimeo video no longer than 3 minutes.
- List the actual development tools and services used, as required by the submission form.
- Show the working flow in the video. Do not claim measured learning gains without user testing.
- If possible, ask a few learners to try the lesson and report only observations actually recorded. Do not invent usage or impact numbers.
