export type Language = "en" | "vi";
export type Choice = { id: string; text: string };
export type Localized = Record<Language, string>;

export type Lesson = {
  id: string;
  title: Localized;
  prompt: string;
  keyword: string;
  answers: Choice[];
  correctAnswer: string;
  meaningPrompt: Localized;
  meanings: Record<Language, Choice[]>;
  correctMeaning: string;
  mathPrompt: Localized;
  mathAnswers: Choice[];
  correctMath: string;
  simpleEnglish: string;
  vietnamese: string;
  contrast: { term: string; this: Localized; other: Localized };
  diagram: { values: string[]; emphasisIndex: number; caption: Localized };
  transfer: {
    prompt: string;
    answers: Choice[];
    support: {
      simpleEnglish: string;
      vietnamese: string;
      diagram: string[];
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
  transfer: Omit<Lesson["transfer"], "correct" | "explanation">;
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
  >;
};

export type TransferFeedback = {
  correct: boolean;
  attempts: number;
  completed: boolean;
  mastered: boolean;
  correctAnswerId?: string;
  explanation?: Localized;
};
