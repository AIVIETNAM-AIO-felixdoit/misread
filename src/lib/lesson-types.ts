export type Language = "en" | "vi" | "es" | "zh" | "zh-Hant";
export type ExtraLanguage = "es" | "zh" | "zh-Hant";
export type Choice = { id: string; text: string };
export type Localized = Record<"en" | "vi", string> &
  Partial<Record<ExtraLanguage, string>>;

export type Lesson = {
  id: string;
  title: Localized;
  prompt: string;
  keyword: string;
  answers: Choice[];
  correctAnswer: string;
  meaningPrompt: Localized;
  meanings: Record<"en" | "vi", Choice[]> &
    Partial<Record<ExtraLanguage, Choice[]>>;
  correctMeaning: string;
  mathPrompt: Localized;
  mathAnswers: Choice[];
  correctMath: string;
  simpleEnglish: string;
  vietnamese: string;
  contrast: { term: string; this: Localized; other: Localized };
  diagram: {
    values: string[];
    emphasisIndex: number;
    caption: Localized;
    translations?: Partial<Record<ExtraLanguage, string[]>>;
  };
  transfer: {
    prompt: string;
    answers: Choice[];
    support: {
      simpleEnglish: string;
      vietnamese: string;
      diagram: string[];
      translations?: Partial<Record<ExtraLanguage, string>>;
    };
    correct: string;
    explanation: Localized;
  };
};

export type PublicLesson = Omit<
  Lesson,
  | "correctAnswer"
  | "correctMeaning"
  | "correctMath"
  | "simpleEnglish"
  | "vietnamese"
  | "contrast"
  | "diagram"
  | "transfer"
> & {
  answersByLanguage: Record<ExtraLanguage, Choice[]>;
  transfer: Omit<Lesson["transfer"], "correct" | "explanation"> & {
    answersByLanguage: Record<ExtraLanguage, Choice[]>;
  };
};

export type Assessment = {
  attemptId: string;
  diagnosis: "correct" | "language" | "math" | "both" | "uncertain";
  originalCorrect: boolean;
  meaningCorrect: boolean;
  mathCorrect: boolean;
  correctAnswerId: string;
  explanation: Pick<
    Lesson,
    "simpleEnglish" | "vietnamese" | "contrast" | "diagram"
  > & { translations?: Partial<Record<ExtraLanguage, string>> };
};

export type TransferFeedback = {
  correct: boolean;
  attempts: number;
  completed: boolean;
  mastered: boolean;
  correctAnswerId?: string;
  explanation?: Localized;
};
