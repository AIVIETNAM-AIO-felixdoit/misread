# Devpost submission copy

## Title

Misread — Learn the question before solving it

## Elevator pitch

An English math word problem can go wrong before the calculation begins. Misread checks the learner's understanding of the phrase and the arithmetic separately, then teaches the tricky wording with simple English, their support language, and a visual model.

## Inspiration

“Raised by $5” and “raised to $5” differ by one word. If a notebook starts at $3, the first ends at $8 and the second ends at $5. A wrong answer alone cannot show whether the learner misunderstood the English or struggled with the calculation. Students learning math through English deserve feedback that addresses the part they actually found difficult.

## What it does

In each short lesson, the learner solves an English word problem, answers a meaning check, and completes a calculation without the tricky wording. Misread uses those two checks to suggest whether the wording, math, both, or an isolated slip may need attention. It then provides a simpler English explanation, a selected support-language explanation, a visual model, and a fresh question built on the look-alike phrase (for example “raised to” after a lesson on “raised by”), so the learner has to read the wording rather than repeat a pattern. In the first lesson, learners can switch between “raised by” and “raised to” and see the amount added and final price change immediately.

The current library contains eight curated phrase lessons. Support languages are English, Vietnamese, Spanish, Simplified Chinese, and Traditional Chinese. The interface includes keyboard-accessible controls, a larger-text option, spoken English prompts where browser speech synthesis is available, and optional hints. No account is required.

## How we built it

The app uses Next.js, React, TypeScript, and CSS. Curated lesson data and deterministic rules grade answers in the browser, so the static site needs no backend or paid API. Explored and mastered lessons are saved in browser storage on the learner's device. OpenCC was used to create the initial Traditional Chinese draft, which needs human language review before claiming professional translation quality.

## Challenges

The main design challenge was giving useful feedback without pretending a few multiple-choice answers prove the cause of a learner's mistake. Misread labels the result as a learning clue. Another challenge was keeping the English problem intact while making explanations accessible in the learner's preferred support language.

## Accomplishments

The working prototype covers the full path from a first answer to targeted feedback, an interactive phrase comparison, and a new question. The lesson catalog is available in five support languages, and progress survives a page reload in the same browser.

## What we learned

A small change in wording can be more important than a harder math operation. Separating reading comprehension from arithmetic produces clearer feedback, but the current rule-based signal still needs evaluation with real learners.

## What's next

We plan to test the explanations with students who learn math through English, revise confusing wording, and then expand the lesson library. A later version could let teachers author and review new phrase pairs and track whether students can transfer the skill across multiple sessions.

## Tools, APIs, and AI models used

- Next.js, React, TypeScript, CSS
- OpenCC for the Traditional Chinese draft
- OpenAI Codex for coding assistance and review
- Browser speech synthesis for optional spoken prompts
- No external AI model is called by the running app

## Links and form fields to complete

- Repository: https://github.com/AIVIETNAM-AIO-felixdoit/misread
- Working demo: https://misread.vercel.app
- Demo video: upload a recording of the working app, no longer than three minutes, to YouTube or Vimeo and add its URL.
- Ryze Submission ID: enter the ID issued by Ryze in the dedicated Devpost field.
- Prize opt-ins: Best Accessible Education Project; Best Design.
- Learner feedback: add only the number of actual learners tested and observations collected using [the learner check](USABILITY_TEST.md).

The final Devpost entry should describe the exact version shown in its video. Do not claim a validated diagnosis, proven learning gains, or professional translation unless those have been verified.
