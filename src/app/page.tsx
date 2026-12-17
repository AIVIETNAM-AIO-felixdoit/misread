"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "./icons";
import { PriceSwitch } from "./price-switch";
import type { Diagnosis } from "@/lib/diagnosis";
import { extraFeedback, extraUi } from "@/lib/extra-ui";
import { gradeAssessment, gradeTransfer, validAnswers } from "@/lib/grading";
import { lessons as lessonSources, publicLesson } from "@/lib/lessons";
import { loadProgress, markProgress, storeProgress } from "@/lib/progress";
import type {
  Assessment,
  Choice,
  ExtraLanguage,
  Language,
  Localized,
  PublicLesson,
  TransferFeedback,
} from "@/lib/lesson-types";

type Step =
  | "question"
  | "meaning"
  | "math"
  | "result"
  | "transfer"
  | "complete";

const ui = {
  en: {
    tagline: "MATH × LANGUAGE, MADE CLEAR",
    heroFirst: "One word can change",
    heroSecond: "the whole answer.",
    intro:
      "Misread helps you find out whether a tricky word or a math step got in the way, then gives you a better way to try again.",
    begin: "Try a 2-minute lesson",
    noAccount: "No account needed · Keyboard friendly · Free to explore",
    how: "A little clarity goes a long way.",
    how1: "Solve a word problem",
    how2: "Check meaning and math",
    how3: "Learn, then try again",
    libraryTitle: "Explore the word library.",
    libraryIntro:
      "Eight short lessons, each built around one phrase that changes the math.",
    openLesson: "Open lesson",
    masteredBadge: "Mastered",
    exploredBadge: "Explored",
    lesson: "LESSON",
    question: "Read the question",
    questionHint:
      "Choose the answer you think is right. It is okay to be unsure.",
    meaning: "What does the sentence mean?",
    meaningHint: "Choose the math idea that matches the English wording.",
    math: "Quick math check",
    mathHint: "Solve this without the tricky wording.",
    result: "What we noticed",
    resultHint: "Your two checks help us suggest what to practice.",
    resultCorrectHint: "The phrase and diagram show why your answer works.",
    transfer: "Try a new one",
    transferHint: "Read closely: this question uses a look-alike phrase.",
    complete: "Lesson complete",
    completeHint: "Your progress has been saved.",
    masteredTitle: "You got it!",
    masteredHint: "You used the key phrase correctly in a new question.",
    exploredTitle: "Keep practicing this phrase.",
    exploredHint:
      "You saw the answer after two tries. Come back and try it again later.",
    listen: "Listen to the question",
    back: "Back",
    continue: "Continue",
    feedback: "See my feedback",
    newQuestion: "Try a new question",
    next: "Next lesson",
    restart: "Start again",
    yourAnswer: "Your answer",
    correctAnswer: "Question answer",
    meaningCheck: "Meaning check",
    mathCheck: "Math check",
    correct: "Got it",
    needsLook: "Needs a look",
    simple: "IN SIMPLER ENGLISH",
    vietnamese: "IN VIETNAMESE",
    compare: "ONE SMALL WORD, TWO MEANINGS",
    diagram: "SEE THE MATH",
    practice: "What to practice",
    tryAgain: "Not quite. Check the key phrase, then try once more.",
    reveal: "Here is the answer. You can move on and return later.",
    yes: "You got it!",
    soundMissing: "Audio is unavailable in this browser.",
    learning: "Learn the question before solving it.",
    explored: "lessons explored",
    englishProblem: "ENGLISH WORD PROBLEM",
    originalQuestion: "ORIGINAL QUESTION",
    learningClue: "YOUR LEARNING CLUE",
    wordNotice: "THE WORD TO NOTICE",
    changesAction: "changes the action",
    newEnglishProblem: "ONE MORE ENGLISH WORD PROBLEM",
    transferSupport: "Need help? View simple English, Vietnamese and a diagram",
    loadError: "Lessons could not load. Please reload the page.",
    saveError: "Progress could not be saved on this device. Check browser storage settings.",
    checking: "Checking...",
    languageLabel: "Support language",
    largeText: "Toggle larger text",
    how1Body: "Start with a short English problem.",
    how2Body: "Two small checks find the snag.",
    how3Body: "Understand the word, then use it.",
    heroCardLabel: "A little word, a big difference",
    heroPill: "Oh, I get it now!",
    journey: "THE JOURNEY",
    wordLibrary: "WORD LIBRARY",
    progressLabel: "Lesson progress",
    homeLabel: "Misread home",
  },
  vi: {
    tagline: "HỌC TOÁN TIẾNG ANH DỄ HIỂU HƠN",
    heroFirst: "Một từ có thể đổi",
    heroSecond: "cả đáp án.",
    intro:
      "Misread giúp bạn xem mình vướng ở cách hiểu câu hay phép tính, rồi hướng dẫn thử lại bằng một bài mới.",
    begin: "Thử bài học 2 phút",
    noAccount: "Không cần tài khoản · Dùng được bàn phím · Miễn phí",
    how: "Hiểu rõ hơn, từng bước một.",
    how1: "Làm bài toán có lời văn",
    how2: "Kiểm tra cách hiểu và phép tính",
    how3: "Học rồi thử lại",
    libraryTitle: "Khám phá thư viện từ khóa.",
    libraryIntro:
      "Tám bài học ngắn, mỗi bài tập trung vào một cụm từ làm thay đổi phép tính.",
    openLesson: "Mở bài học",
    masteredBadge: "Đã làm đúng",
    exploredBadge: "Đã học",
    lesson: "BÀI",
    question: "Đọc đề bài",
    questionHint: "Chọn đáp án bạn nghĩ đúng. Chưa chắc cũng không sao.",
    meaning: "Câu tiếng Anh có nghĩa gì?",
    meaningHint: "Chọn ý toán học khớp với câu tiếng Anh.",
    math: "Kiểm tra phép tính",
    mathHint: "Giải bài này khi không còn câu chữ dễ nhầm.",
    result: "Misread nhận thấy gì?",
    resultHint: "Hai câu kiểm tra giúp gợi ý phần bạn nên ôn.",
    resultCorrectHint: "Cụm từ và sơ đồ cho thấy vì sao đáp án của bạn đúng.",
    transfer: "Thử bài mới",
    transferHint: "Đọc kỹ: câu này dùng một cụm từ trông gần giống.",
    complete: "Hoàn thành bài học",
    completeHint: "Tiến độ của bạn đã được lưu.",
    masteredTitle: "Bạn đã làm đúng!",
    masteredHint: "Bạn dùng đúng cụm từ trong một câu hỏi mới.",
    exploredTitle: "Hãy luyện thêm cụm từ này.",
    exploredHint:
      "Bạn đã xem đáp án sau hai lần thử. Hãy quay lại làm bài này sau.",
    listen: "Nghe đề bài",
    back: "Quay lại",
    continue: "Tiếp tục",
    feedback: "Xem nhận xét",
    newQuestion: "Thử câu mới",
    next: "Bài tiếp theo",
    restart: "Bắt đầu lại",
    yourAnswer: "Bạn đã chọn",
    correctAnswer: "Đáp án đề bài",
    meaningCheck: "Hiểu câu",
    mathCheck: "Phép tính",
    correct: "Đã hiểu",
    needsLook: "Cần xem lại",
    simple: "TIẾNG ANH ĐƠN GIẢN",
    vietnamese: "TIẾNG VIỆT",
    compare: "MỘT TỪ NHỎ, HAI CÁCH HIỂU",
    diagram: "NHÌN BẰNG SƠ ĐỒ",
    practice: "Nên ôn phần nào?",
    tryAgain: "Chưa đúng. Xem lại cụm từ quan trọng rồi thử thêm một lần.",
    reveal: "Đây là đáp án. Bạn có thể sang bài mới và quay lại sau.",
    yes: "Đúng rồi!",
    soundMissing: "Trình duyệt này chưa hỗ trợ đọc thành tiếng.",
    learning: "Hiểu đề trước khi giải.",
    explored: "bài đã khám phá",
    englishProblem: "ĐỀ TOÁN TIẾNG ANH",
    originalQuestion: "ĐỀ BÀI BAN ĐẦU",
    learningClue: "GỢI Ý HỌC TẬP",
    wordNotice: "CỤM TỪ CẦN CHÚ Ý",
    changesAction: "làm thay đổi phép tính",
    newEnglishProblem: "THÊM MỘT ĐỀ TOÁN TIẾNG ANH",
    transferSupport: "Cần gợi ý? Xem tiếng Anh đơn giản, tiếng Việt và sơ đồ",
    loadError: "Không tải được bài học. Hãy tải lại trang.",
    saveError: "Chưa lưu được tiến độ trên thiết bị này. Hãy kiểm tra cài đặt lưu trữ của trình duyệt.",
    checking: "Đang kiểm tra...",
    languageLabel: "Ngôn ngữ hỗ trợ",
    largeText: "Bật tắt chữ lớn",
    how1Body: "Bắt đầu với một đề toán tiếng Anh ngắn.",
    how2Body: "Hai câu hỏi nhỏ giúp tìm chỗ vướng.",
    how3Body: "Hiểu từ khóa rồi dùng ngay trong bài mới.",
    heroCardLabel: "Một từ nhỏ, khác biệt lớn",
    heroPill: "À, mình hiểu rồi!",
    journey: "HÀNH TRÌNH",
    wordLibrary: "THƯ VIỆN TỪ",
    progressLabel: "Tiến độ bài học",
    homeLabel: "Trang chủ Misread",
  },
  ...extraUi,
} as const;

const feedback: Record<
  Diagnosis,
  Record<Language, { title: string; body: string; practice: string }>
> = {
  correct: {
    en: {
      title: "You read it right.",
      body: "Your answer matches the English sentence. Let's make sure it sticks with a new example.",
      practice:
        "Notice the highlighted phrase and use it in the next question.",
    },
    vi: {
      title: "Bạn đã hiểu đúng đề.",
      body: "Đáp án của bạn khớp với câu tiếng Anh. Hãy thử thêm một ví dụ để nhớ lâu hơn.",
      practice: "Chú ý cụm từ được đánh dấu và áp dụng ở câu tiếp theo.",
    },
    ...extraFeedback.correct,
  },
  language: {
    en: {
      title: "The wording may be the snag.",
      body: "You solved the math check, but interpreted the English phrase differently. This suggests a language mix-up, not a proven diagnosis.",
      practice: "Compare the highlighted phrase with its look-alike below.",
    },
    vi: {
      title: "Có thể bạn vướng ở câu chữ.",
      body: "Bạn làm đúng phép tính nhưng hiểu cụm tiếng Anh theo nghĩa khác. Đây là gợi ý, chưa phải kết luận chắc chắn.",
      practice: "So sánh cụm được đánh dấu với cụm gần giống bên dưới.",
    },
    ...extraFeedback.language,
  },
  math: {
    en: {
      title: "The math step may need practice.",
      body: "You understood the phrase, but the calculation check needs another look.",
      practice: "Follow the visual steps below, then solve the new problem.",
    },
    vi: {
      title: "Có thể bạn cần ôn phép tính.",
      body: "Bạn hiểu đúng cụm từ nhưng chưa làm đúng câu kiểm tra phép tính.",
      practice: "Xem các bước bằng sơ đồ rồi giải bài mới.",
    },
    ...extraFeedback.math,
  },
  both: {
    en: {
      title: "Let's work on both steps.",
      body: "Both check questions were tricky. We cannot pin the mistake on just one cause.",
      practice: "First compare the phrases, then follow the diagram.",
    },
    vi: {
      title: "Hãy xem lại cả hai bước.",
      body: "Cả hai câu kiểm tra đều gây khó khăn. Chưa thể quy lỗi cho một nguyên nhân duy nhất.",
      practice: "Trước tiên so sánh cụm từ, sau đó xem sơ đồ.",
    },
    ...extraFeedback.both,
  },
  uncertain: {
    en: {
      title: "It may have been a slip.",
      body: "You answered both checks correctly, so the first mistake does not clearly point to a language or math gap.",
      practice: "Read the original sentence again and try the new example.",
    },
    vi: {
      title: "Có thể bạn chỉ sơ suất.",
      body: "Bạn làm đúng cả hai câu kiểm tra, nên lỗi đầu tiên chưa cho thấy rõ vướng mắc ở ngôn ngữ hay toán.",
      practice: "Đọc lại đề gốc và thử ví dụ mới.",
    },
    ...extraFeedback.uncertain,
  },
};

function localized(value: Localized | undefined, language: Language): string {
  return value?.[language] ?? value?.en ?? "";
}

function isExtraLanguage(language: Language): language is ExtraLanguage {
  return language === "es" || language === "zh" || language === "zh-Hant";
}

const lessonCatalog = lessonSources.map(publicLesson);

let languageFallback: Language = "en";

function savedLanguage(): Language {
  try {
    const saved = localStorage.getItem("misread-language");
    if (saved === "vi" || saved === "es" || saved === "zh" || saved === "zh-Hant") return saved;
  } catch {}
  return languageFallback;
}

function subscribeLanguage(update: () => void): () => void {
  window.addEventListener("storage", update);
  window.addEventListener("misread-language", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("misread-language", update);
  };
}

function Arrow({ left = false }: { left?: boolean }) {
  return (
    <svg
      className={left ? "arrow left" : "arrow"}
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M3 10h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Speaker() {
  return (
    <svg className="speaker" aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 8v4h3l4 3V5L6 8H3Zm10-1a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const diagramMarkLabel: Record<Language, { valid: string; invalid: string }> = {
  en: { valid: "meets the condition", invalid: "does not meet the condition" },
  vi: { valid: "đáp ứng điều kiện", invalid: "không đáp ứng điều kiện" },
  es: { valid: "cumple la condición", invalid: "no cumple la condición" },
  zh: { valid: "符合条件", invalid: "不符合条件" },
  "zh-Hant": { valid: "符合條件", invalid: "不符合條件" },
};

function DiagramValue({ value, language }: { value: string; language: Language }) {
  const mark = value.match(/^(.*)\s([✓✕])$/);
  const valid = mark?.[2] === "✓";
  return (
    <>
      {mark ? mark[1] : value}
      {mark && (
        <>
          <Icon
            name={valid ? "check" : "close"}
            className={valid ? "diagram-mark" : "diagram-mark diagram-mark-invalid"}
          />
          <span className="sr-only">
            {valid ? diagramMarkLabel[language].valid : diagramMarkLabel[language].invalid}
          </span>
        </>
      )}
    </>
  );
}

/** Stable per-question order so the right answer is not always first. */
function orderChoices(choices: Choice[], seed: string): Choice[] {
  const rank = (id: string) => {
    let hash = 2166136261;
    for (const char of `${seed}:${id}`) {
      hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    }
    return hash >>> 0;
  };
  return [...choices].sort((a, b) => rank(a.id) - rank(b.id));
}

function Choices({
  choices,
  seed,
  selected,
  choose,
  label,
}: {
  choices: Choice[];
  seed: string;
  selected: string | null;
  choose: (value: string) => void;
  label: string;
}) {
  return (
    <fieldset className="choices">
      <legend className="sr-only">{label}</legend>
      {orderChoices(choices, seed).map((choice, index) => (
        <label
          key={choice.id}
          className={`choice ${selected === choice.id ? "selected" : ""}`}
        >
          <span className="choice-letter">
            {String.fromCharCode(65 + index)}
          </span>
          <span>{choice.text}</span>
          <input
            type="radio"
            name={label}
            value={choice.id}
            checked={selected === choice.id}
            onChange={() => choose(choice.id)}
          />
        </label>
      ))}
    </fieldset>
  );
}

function Prompt({ lesson }: { lesson: PublicLesson }) {
  const index = lesson.prompt.indexOf(lesson.keyword);
  return (
    <p className="problem-text" lang="en">
      {lesson.prompt.slice(0, index)}
      <mark>{lesson.keyword}</mark>
      {lesson.prompt.slice(index + lesson.keyword.length)}
    </p>
  );
}

export default function Home() {
  const lessons = lessonCatalog;
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const language = useSyncExternalStore<Language>(
    subscribeLanguage,
    savedLanguage,
    () => "en",
  );
  const [large, setLarge] = useState(false);
  const [started, setStarted] = useState(false);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [step, setStep] = useState<Step>("question");
  const [answer, setAnswer] = useState<string | null>(null);
  const [meaning, setMeaning] = useState<string | null>(null);
  const [math, setMath] = useState<string | null>(null);
  const [transfer, setTransfer] = useState<string | null>(null);
  const [grade, setGrade] = useState<Assessment | null>(null);
  const [transferFeedback, setTransferFeedback] =
    useState<TransferFeedback | null>(null);
  const [checkedTransfer, setCheckedTransfer] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [mastered, setMastered] = useState<string[]>([]);
  const [error, setError] = useState<"" | "save">("");
  const [audioMessage, setAudioMessage] = useState("");

  function chooseLanguage(next: Language) {
    languageFallback = next;
    try {
      localStorage.setItem("misread-language", next);
    } catch {}
    window.dispatchEvent(new Event("misread-language"));
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const progress = loadProgress(lessonSources.map((lesson) => lesson.id));
      setCompleted(progress.completedLessonIds);
      setMastered(progress.masteredLessonIds);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const t = ui[language];
  const lesson = lessons[lessonIndex];
  const sourceLesson = lessonSources[lessonIndex];
  const answerChoices = lesson
    ? isExtraLanguage(language)
      ? lesson.answersByLanguage[language]
      : lesson.answers
    : [];
  const transferChoices = lesson
    ? isExtraLanguage(language)
      ? lesson.transfer.answersByLanguage[language]
      : lesson.transfer.answers
    : [];
  const firstCorrect = grade?.originalCorrect ?? false;
  const diagnosis = grade?.diagnosis ?? "uncertain";
  const assessment = feedback[diagnosis][language];
  const explanation = grade?.explanation;
  const sequence: Step[] = [
    "question",
    "meaning",
    "math",
    "result",
    "transfer",
    "complete",
  ];
  const stepNumber = sequence.indexOf(step) + 1;

  function speak(text: string) {
    if (!("speechSynthesis" in window)) {
      setAudioMessage(t.soundMissing);
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    speechSynthesis.speak(utterance);
    setAudioMessage("");
  }

  function reset(index: number) {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    setLessonIndex(index);
    setStep("question");
    setAnswer(null);
    setMeaning(null);
    setMath(null);
    setTransfer(null);
    setGrade(null);
    setTransferFeedback(null);
    setCheckedTransfer(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function advance() {
    if (step === "question") setStep("meaning");
    else if (step === "meaning") setStep("math");
    else if (step === "math") {
      if (!sourceLesson || !answer || !meaning || !math) return;
      const answers = { answerId: answer, meaningId: meaning, mathId: math };
      if (!validAnswers(sourceLesson, answers)) return;
      setGrade(gradeAssessment(sourceLesson, answers));
      setStep("result");
    } else if (step === "result") setStep("transfer");
    else if (step === "transfer") {
      if (transferFeedback?.completed && !transferFeedback.correct) {
        setStep("complete");
      } else {
        if (!sourceLesson || !transfer || !grade) return;
        if (!sourceLesson.transfer.answers.some((choice) => choice.id === transfer)) return;
        const result = gradeTransfer(
          sourceLesson,
          transfer,
          transferFeedback?.attempts ?? 0,
        );
        setTransferFeedback(result);
        setCheckedTransfer(transfer);
        if (result.completed) {
          const progress = markProgress(
            { completedLessonIds: completed, masteredLessonIds: mastered },
            sourceLesson.id,
            result.mastered,
          );
          setCompleted(progress.completedLessonIds);
          setMastered(progress.masteredLessonIds);
          if (!storeProgress(progress)) setError("save");
          if (result.correct) setStep("complete");
        }
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    if (stepNumber > 1) setStep(sequence[stepNumber - 2]);
    else setStarted(false);
  }
  // Each step replaces the screen, so move keyboard and screen reader focus to
  // its heading instead of leaving it on a button that no longer exists.
  useEffect(() => {
    if (started) stepHeading.current?.focus();
  }, [started, step, lessonIndex]);

  const canContinue =
    step === "result" ||
    (step === "question" && answer !== null) ||
    (step === "meaning" && meaning !== null) ||
    (step === "math" && math !== null) ||
    (step === "transfer" &&
      (transfer !== null || Boolean(transferFeedback?.completed)));

  return (
    <main lang={language} className={large ? "site large-text" : "site"}>
      <div className="site-shell">
        <header className="topbar">
          <button
            className="brand"
            type="button"
            onClick={() => {
              setStarted(false);
              if ("speechSynthesis" in window) speechSynthesis.cancel();
            }}
          >
            <span className="sr-only">{t.homeLabel}</span>
            <span className="brand-icon" aria-hidden="true">
              m<i />
            </span>
            <span aria-hidden="true">
              misread<span className="brand-dot">.</span>
            </span>
          </button>
          <div className="top-actions">
            <button
              className="utility-button text-button"
              type="button"
              aria-label={`A+ ${t.largeText}`}
              aria-pressed={large}
              onClick={() => setLarge(!large)}
            >
              A<span>+</span>
            </button>
            <label className="language-picker">
              <span className="sr-only">{t.languageLabel}</span>
              <select
                value={language}
                aria-label={t.languageLabel}
                onChange={(event) => chooseLanguage(event.target.value as Language)}
              >
                <option value="en">English</option>
                <option value="vi">Tiếng Việt</option>
                <option value="es">Español</option>
                <option value="zh">简体中文</option>
                <option value="zh-Hant">繁體中文</option>
              </select>
            </label>
          </div>
        </header>

        {!started ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <Icon name="spark" className="eyebrow-icon" />
                  {t.tagline}
                </div>
                <h1>
                  {t.heroFirst}
                  <br />
                  <em>{t.heroSecond}</em>
                </h1>
                <p className="hero-description">{t.intro}</p>
                <button
                  className="primary-button hero-button"
                  type="button"
                  disabled={lessons.length === 0}
                  onClick={() => {
                    reset(0);
                    setStarted(true);
                  }}
                >
                  {t.begin}
                  <Arrow />
                </button>
                <p className="micro-copy">{t.noAccount}</p>
              </div>
              <div className="hero-art" aria-hidden="true">
                <Icon name="spark" className="art-star art-star-one" />
                <Icon name="spark" className="art-star art-star-two" />
                <div className="floating-pill pill-top">
                  MATH <span>×</span> ENGLISH
                </div>
                <div className="hero-card">
                  <div className="hero-card-label">
                    <span /> {t.heroCardLabel}
                  </div>
                  <div className="hero-equation">
                    <span>$3</span>
                    <span className="muted">+ $5</span>
                    <span className="muted">=</span>
                    <strong>$8</strong>
                  </div>
                  <div className="hero-sentence">
                    raised <b>by</b> $5 <span>vs</span> raised <b>to</b> $5
                  </div>
                  <div className="hero-stroke" />
                </div>
                <div className="floating-pill pill-bottom">
                  <Icon name="spark" className="pill-icon" /> {t.heroPill}
                </div>
              </div>
            </section>
            <section className="how-section" aria-labelledby="how-heading">
              <div className="section-heading">
                <span className="section-kicker">01 / {t.journey}</span>
                <h2 id="how-heading">{t.how}</h2>
              </div>
              <div className="how-grid">
                <div className="how-item">
                  <span className="how-number">01</span>
                  <div className="how-icon"><Icon name="question" /></div>
                  <h3>{t.how1}</h3>
                  <p>{t.how1Body}</p>
                </div>
                <div className="how-item">
                  <span className="how-number">02</span>
                  <div className="how-icon yellow"><Icon name="compare" /></div>
                  <h3>{t.how2}</h3>
                  <p>{t.how2Body}</p>
                </div>
                <div className="how-item">
                  <span className="how-number">03</span>
                  <div className="how-icon pink"><Icon name="spark" /></div>
                  <h3>{t.how3}</h3>
                  <p>{t.how3Body}</p>
                </div>
              </div>
            </section>
            <section
              className="library-section"
              aria-labelledby="library-heading"
            >
              <div className="section-heading">
                <span className="section-kicker">02 / {t.wordLibrary}</span>
                <h2 id="library-heading">{t.libraryTitle}</h2>
                <p>{t.libraryIntro}</p>
              </div>
              <div className="library-grid">
                {lessons.map((item, index) => (
                  <button
                    type="button"
                    className="library-card"
                    key={item.id}
                    onClick={() => {
                      reset(index);
                      setStarted(true);
                    }}
                  >
                    <span className="library-card-top">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {mastered.includes(item.id) ? (
                        <span className="library-badge mastered">
                          <Icon name="check" /> {t.masteredBadge}
                        </span>
                      ) : completed.includes(item.id) ? (
                        <span className="library-badge">{t.exploredBadge}</span>
                      ) : null}
                    </span>
                    <strong>{localized(item.title, language)}</strong>
                    <span className="library-keyword">{item.keyword}</span>
                    <span className="library-open">
                      {t.openLesson} <Arrow />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : lesson ? (
          <section className="lesson-shell">
            <div className="lesson-topline">
              <span>
                {t.lesson} {lessonIndex + 1} / {lessons.length}
              </span>
              <span>{localized(lesson.title, language)}</span>
            </div>
            <div
              className="progress"
              role="progressbar"
              aria-valuenow={stepNumber}
              aria-valuemin={1}
              aria-valuemax={sequence.length}
              aria-label={t.progressLabel}
            >
              <span
                style={{ width: `${(stepNumber / sequence.length) * 100}%` }}
              />
            </div>
            <div className="lesson-card">
              <div className="card-heading">
                <span className="card-step">
                  {String(stepNumber).padStart(2, "0")} /{" "}
                  {String(sequence.length).padStart(2, "0")}
                </span>
                <h1 ref={stepHeading} tabIndex={-1}>
                  {t[step]}
                </h1>
                <p>
                  {step === "question"
                    ? t.questionHint
                    : step === "meaning"
                      ? t.meaningHint
                      : step === "math"
                        ? t.mathHint
                        : step === "result"
                          ? firstCorrect
                            ? t.resultCorrectHint
                            : t.resultHint
                          : step === "transfer"
                            ? t.transferHint
                          : error === "save"
                            ? t.saveError
                            : t.completeHint}
                </p>
              </div>

              {step === "question" && (
                <div className="step-content">
                  <div className="problem-panel">
                    <span className="panel-label">{t.englishProblem}</span>
                    <Prompt lesson={lesson} />
                    <button
                      className="listen-button"
                      type="button"
                      onClick={() => speak(lesson.prompt)}
                    >
                      <Speaker />
                      {t.listen}
                    </button>
                    {audioMessage && <p role="status">{audioMessage}</p>}
                  </div>
                  <Choices
                    choices={answerChoices}
                    seed={`${lesson.id}:question`}
                    selected={answer}
                    choose={setAnswer}
                    label={t.question}
                  />
                </div>
              )}
              {step === "meaning" && (
                <div className="step-content">
                  <div className="problem-panel compact">
                    <span className="panel-label">{t.originalQuestion}</span>
                    <Prompt lesson={lesson} />
                  </div>
                  <p className="check-prompt">
                    {localized(lesson.meaningPrompt, language)}
                  </p>
                  <Choices
                    choices={lesson.meanings[language] ?? lesson.meanings.en}
                    seed={`${lesson.id}:meaning`}
                    selected={meaning}
                    choose={setMeaning}
                    label={t.meaning}
                  />
                </div>
              )}
              {step === "math" && (
                <div className="step-content">
                  <div className="math-panel">
                    <span className="math-icon"><Icon name="calculator" /></span>
                    <p>{localized(lesson.mathPrompt, language)}</p>
                  </div>
                  <Choices
                    choices={lesson.mathAnswers}
                    seed={`${lesson.id}:math`}
                    selected={math}
                    choose={setMath}
                    label={t.math}
                  />
                </div>
              )}
              {step === "result" && (
                <div className="step-content result-content">
                  <div className={`diagnosis-banner diagnosis-${diagnosis}`}>
                    <span className="diagnosis-icon">
                      <Icon
                        name={diagnosis === "correct"
                          ? "check"
                          : diagnosis === "language"
                            ? "book"
                            : diagnosis === "math"
                              ? "calculator"
                              : diagnosis === "both"
                                ? "layers"
                                : "uncertain"}
                      />
                    </span>
                    <div>
                      <span className="block-kicker">{t.learningClue}</span>
                      <h2>{assessment.title}</h2>
                      <p>{assessment.body}</p>
                    </div>
                  </div>
                  <div className="evidence-grid">
                    <div>
                      <span>{t.yourAnswer}</span>
                      <strong>
                        {answerChoices.find((x) => x.id === answer)?.text}
                      </strong>
                    </div>
                    <div>
                      <span>{t.correctAnswer}</span>
                      <strong>
                        {
                          answerChoices.find(
                            (x) => x.id === grade?.correctAnswerId,
                          )?.text
                        }
                      </strong>
                    </div>
                    {!firstCorrect && (
                      <>
                        <div>
                          <span>{t.meaningCheck}</span>
                          <strong>
                            {grade?.meaningCorrect ? t.correct : t.needsLook}
                          </strong>
                        </div>
                        <div>
                          <span>{t.mathCheck}</span>
                          <strong>
                            {grade?.mathCorrect ? t.correct : t.needsLook}
                          </strong>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="word-card">
                    <span className="block-kicker">{t.wordNotice}</span>
                    <h3>
                      <mark>{lesson.keyword}</mark>{" "}
                      <span>{t.changesAction}</span>
                    </h3>
                  </div>
                  <div className="language-grid">
                    <div>
                      <span className="block-kicker">{t.simple}</span>
                      <p lang="en">{explanation?.simpleEnglish}</p>
                    </div>
                    <div>
                      <span className="block-kicker">{t.vietnamese}</span>
                      <p lang={language === "en" ? "vi" : language}>
                        {isExtraLanguage(language)
                          ? explanation?.translations?.[language]
                          : explanation?.vietnamese}
                      </p>
                    </div>
                  </div>
                  <div className="comparison">
                    <span className="block-kicker">{t.compare}</span>
                    <div className="comparison-grid">
                      <div>
                        <strong>{lesson.keyword}</strong>
                        <p>{localized(explanation?.contrast.this, language)}</p>
                      </div>
                      <div>
                        <strong>{explanation?.contrast.term}</strong>
                        <p>{localized(explanation?.contrast.other, language)}</p>
                      </div>
                    </div>
                  </div>
                  {lesson.id === "raised-by" && (
                    <PriceSwitch language={language} />
                  )}
                  <div className="diagram">
                    <span className="block-kicker">{t.diagram}</span>
                    <div className="diagram-values">
                      {(isExtraLanguage(language)
                        ? explanation?.diagram.translations?.[language]
                        : explanation?.diagram.values
                      )?.map((item, i, values) => (
                        <span
                          className={
                            i === explanation?.diagram.emphasisIndex
                              ? "emphasis"
                              : ""
                          }
                          key={`${item}-${i}`}
                        >
                          <DiagramValue value={item} language={language} />
                          {i < values.length - 1 && (
                            <b aria-hidden="true"><Icon name="arrow" /></b>
                          )}
                        </span>
                      ))}
                    </div>
                    <p>{localized(explanation?.diagram.caption, language)}</p>
                  </div>
                  <div className="practice-note">
                    <span><Icon name="spark" /></span>
                    <div>
                      <strong>{t.practice}</strong>
                      <p>{assessment.practice}</p>
                    </div>
                  </div>
                </div>
              )}
              {step === "transfer" && (
                <div className="step-content">
                  <div className="problem-panel">
                    <span className="panel-label">{t.newEnglishProblem}</span>
                    <p className="problem-text" lang="en">
                      {lesson.transfer.prompt}
                    </p>
                    <button
                      className="listen-button"
                      type="button"
                      onClick={() => speak(lesson.transfer.prompt)}
                    >
                      <Speaker />
                      {t.listen}
                    </button>
                  </div>
                  <details className="transfer-support">
                    <summary>{t.transferSupport}</summary>
                    <div className="language-grid">
                      <div>
                        <span className="block-kicker">{t.simple}</span>
                        <p lang="en">{lesson.transfer.support.simpleEnglish}</p>
                      </div>
                      <div>
                        <span className="block-kicker">{t.vietnamese}</span>
                        <p lang={language === "en" ? "vi" : language}>
                          {isExtraLanguage(language)
                            ? lesson.transfer.support.translations?.[language]
                            : lesson.transfer.support.vietnamese}
                        </p>
                      </div>
                    </div>
                    <div className="diagram">
                      <span className="block-kicker">{t.diagram}</span>
                      <div className="diagram-values">
                        {lesson.transfer.support.diagram.map((item, i) => (
                          <span key={`${item}-${i}`}>
                            <DiagramValue value={item} language={language} />
                            {i < lesson.transfer.support.diagram.length - 1 && (
                              <b aria-hidden="true"><Icon name="arrow" /></b>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </details>
                  <Choices
                    choices={transferChoices}
                    seed={`${lesson.id}:transfer`}
                    selected={transfer}
                    choose={setTransfer}
                    label={t.transfer}
                  />
                  {transferFeedback &&
                    (checkedTransfer === transfer ||
                      transferFeedback.completed) && (
                      <div className="transfer-feedback" role="status">
                        <strong>
                          {transferFeedback.correct
                            ? t.yes
                            : transferFeedback.completed
                              ? t.reveal
                              : t.tryAgain}
                        </strong>
                        {transferFeedback.completed && (
                          <>
                            <p>
                              <strong>
                                {t.correctAnswer}:{" "}
                                {
                                  transferChoices.find(
                                    (choice) =>
                                      choice.id ===
                                      transferFeedback.correctAnswerId,
                                  )?.text
                                }
                              </strong>
                            </p>
                            <p>{localized(transferFeedback.explanation, language)}</p>
                          </>
                        )}
                      </div>
                    )}
                </div>
              )}
              {step === "complete" && (
                <div className="complete-content">
                  <span className="complete-icon"><Icon name="check" /></span>
                  <h2>
                    {transferFeedback?.mastered
                      ? t.masteredTitle
                      : t.exploredTitle}
                  </h2>
                  <p>
                    {transferFeedback?.mastered
                      ? t.masteredHint
                      : t.exploredHint}
                  </p>
                  <div className="complete-count">
                    <strong>{completed.length}</strong>
                    <span>{t.explored}</span>
                  </div>
                </div>
              )}

              <div className="lesson-actions">
                <button className="back-button" type="button" onClick={back}>
                  <Arrow left />
                  {t.back}
                </button>
                {step === "complete" ? (
                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => reset((lessonIndex + 1) % lessons.length)}
                  >
                    {lessonIndex === lessons.length - 1 ? t.restart : t.next}
                    <Arrow />
                  </button>
                ) : (
                  <button
                    className="primary-button"
                    type="button"
                    disabled={!canContinue}
                    onClick={advance}
                  >
                    {step === "math"
                      ? t.feedback
                      : step === "result"
                        ? t.newQuestion
                        : t.continue}
                    <Arrow />
                  </button>
                )}
              </div>
              {error === "save" && (
                <p role="alert" className="api-error">
                  {t.saveError}
                </p>
              )}
            </div>
          </section>
        ) : null}
        <footer className="site-footer">
          <span>
            misread<span className="brand-dot">.</span>
          </span>
          <span>{t.learning}</span>
        </footer>
      </div>
    </main>
  );
}
