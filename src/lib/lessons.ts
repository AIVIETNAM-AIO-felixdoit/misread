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
    correct: string;
    explanation: Localized;
  };
};

export const lessons: Lesson[] = [
  {
    id: "raised-by",
    title: { en: "A price changes", vi: "Giá thay đổi" },
    prompt:
      "A notebook costs $3. Its price is raised by $5. What is the new price?",
    keyword: "by",
    answers: [
      { id: "8", text: "$8" },
      { id: "5", text: "$5" },
      { id: "2", text: "$2" },
    ],
    correctAnswer: "8",
    meaningPrompt: {
      en: "Which calculation matches ‘raised by $5’?",
      vi: "Phép tính nào đúng với ‘raised by $5’?",
    },
    meanings: {
      en: [
        { id: "add", text: "Start at $3, then add $5" },
        { id: "to", text: "Change the price until it is $5" },
        { id: "subtract", text: "Take $5 away from $3" },
      ],
      vi: [
        { id: "add", text: "Bắt đầu từ $3, rồi cộng thêm $5" },
        { id: "to", text: "Đổi giá thành $5" },
        { id: "subtract", text: "Lấy $3 trừ $5" },
      ],
    },
    correctMeaning: "add",
    mathPrompt: {
      en: "Forget the sentence for a moment. What is 3 + 5?",
      vi: "Tạm bỏ qua câu tiếng Anh. 3 + 5 bằng bao nhiêu?",
    },
    mathAnswers: [
      { id: "8", text: "8" },
      { id: "5", text: "5" },
      { id: "2", text: "2" },
    ],
    correctMath: "8",
    simpleEnglish: "The price starts at $3. Add $5 to it.",
    vietnamese: "Giá ban đầu là $3. Giá tăng thêm $5.",
    contrast: {
      term: "to",
      this: { en: "raised by $5 = add $5", vi: "raised by $5 = tăng thêm $5" },
      other: {
        en: "raised to $5 = end at $5",
        vi: "raised to $5 = tăng đến mức $5",
      },
    },
    diagram: {
      values: ["$3", "+ $5", "$8"],
      emphasisIndex: 2,
      caption: {
        en: "Starting price + increase = new price",
        vi: "Giá ban đầu + phần tăng = giá mới",
      },
    },
    transfer: {
      prompt:
        "A pen costs $4. Its price is raised by $6. What is the new price?",
      answers: [
        { id: "10", text: "$10" },
        { id: "6", text: "$6" },
        { id: "2", text: "$2" },
      ],
      correct: "10",
      explanation: {
        en: "$4 + $6 = $10. ‘By’ tells you how much to add.",
        vi: "$4 + $6 = $10. ‘By’ chỉ phần được cộng thêm.",
      },
    },
  },
  {
    id: "twice-as-many",
    title: { en: "Twice or two more?", vi: "Gấp đôi hay thêm hai?" },
    prompt:
      "Mia has 4 marbles. Leo has twice as many marbles as Mia. How many marbles does Leo have?",
    keyword: "twice",
    answers: [
      { id: "8", text: "8 marbles" },
      { id: "6", text: "6 marbles" },
      { id: "2", text: "2 marbles" },
    ],
    correctAnswer: "8",
    meaningPrompt: {
      en: "What does ‘twice as many’ tell you to do?",
      vi: "‘Twice as many’ yêu cầu làm gì?",
    },
    meanings: {
      en: [
        { id: "multiply", text: "Make two groups of 4" },
        { id: "add", text: "Add 2 marbles to 4" },
        { id: "divide", text: "Share 4 marbles between 2 people" },
      ],
      vi: [
        { id: "multiply", text: "Lấy hai nhóm, mỗi nhóm 4 viên" },
        { id: "add", text: "Cộng thêm 2 viên vào 4 viên" },
        { id: "divide", text: "Chia 4 viên cho 2 người" },
      ],
    },
    correctMeaning: "multiply",
    mathPrompt: {
      en: "Without the English sentence: what is 4 × 2?",
      vi: "Không cần đọc câu tiếng Anh: 4 × 2 bằng bao nhiêu?",
    },
    mathAnswers: [
      { id: "8", text: "8" },
      { id: "6", text: "6" },
      { id: "2", text: "2" },
    ],
    correctMath: "8",
    simpleEnglish: "Leo has two groups of 4 marbles.",
    vietnamese: "Leo có số viên bi gấp đôi Mia: 2 nhóm, mỗi nhóm 4 viên.",
    contrast: {
      term: "two more",
      this: {
        en: "twice as many = multiply by 2",
        vi: "twice as many = gấp 2 lần",
      },
      other: { en: "two more = add 2", vi: "two more = nhiều hơn 2" },
    },
    diagram: {
      values: ["4", "× 2", "8"],
      emphasisIndex: 2,
      caption: {
        en: "Two equal groups of four marbles",
        vi: "Hai nhóm bằng nhau, mỗi nhóm bốn viên",
      },
    },
    transfer: {
      prompt:
        "Noah has 5 stickers. Ava has twice as many stickers as Noah. How many stickers does Ava have?",
      answers: [
        { id: "10", text: "10 stickers" },
        { id: "7", text: "7 stickers" },
        { id: "3", text: "3 stickers" },
      ],
      correct: "10",
      explanation: {
        en: "5 × 2 = 10. Twice means two equal groups.",
        vi: "5 × 2 = 10. Twice nghĩa là gấp đôi.",
      },
    },
  },
  {
    id: "at-least",
    title: { en: "Finding the minimum", vi: "Tìm mức tối thiểu" },
    prompt:
      "You need at least 6 points to pass. What is the smallest score that passes?",
    keyword: "at least",
    answers: [
      { id: "6", text: "6 points" },
      { id: "5", text: "5 points" },
      { id: "7", text: "7 points" },
    ],
    correctAnswer: "6",
    meaningPrompt: {
      en: "What does ‘at least 6’ allow?",
      vi: "‘At least 6’ cho phép số điểm nào?",
    },
    meanings: {
      en: [
        { id: "minimum", text: "6 or more" },
        { id: "maximum", text: "6 or less" },
        { id: "greater", text: "More than 6, but not 6" },
      ],
      vi: [
        { id: "minimum", text: "6 hoặc nhiều hơn" },
        { id: "maximum", text: "6 hoặc ít hơn" },
        { id: "greater", text: "Nhiều hơn 6, nhưng không gồm 6" },
      ],
    },
    correctMeaning: "minimum",
    mathPrompt: {
      en: "Which is the smallest whole number x with x ≥ 6?",
      vi: "Số nguyên không âm nhỏ nhất x sao cho x ≥ 6 là số nào?",
    },
    mathAnswers: [
      { id: "6", text: "6" },
      { id: "5", text: "5" },
      { id: "7", text: "7" },
    ],
    correctMath: "6",
    simpleEnglish: "A score of 6 passes. Higher scores pass too.",
    vietnamese: "Cần tối thiểu 6 điểm để đậu. 6 điểm cũng được tính.",
    contrast: {
      term: "at most",
      this: { en: "at least 6 = 6 or more", vi: "at least 6 = từ 6 trở lên" },
      other: { en: "at most 6 = 6 or less", vi: "at most 6 = không quá 6" },
    },
    diagram: {
      values: ["5 ✕", "6 ✓", "7 ✓"],
      emphasisIndex: 1,
      caption: {
        en: "6 is included; 5 is below the minimum",
        vi: "6 được tính; 5 thấp hơn mức tối thiểu",
      },
    },
    transfer: {
      prompt:
        "You need at least 8 stars to unlock a level. What is the smallest number of stars that works?",
      answers: [
        { id: "8", text: "8 stars" },
        { id: "7", text: "7 stars" },
        { id: "9", text: "9 stars" },
      ],
      correct: "8",
      explanation: {
        en: "8 counts. ‘At least’ includes the number named.",
        vi: "8 được tính. ‘At least’ bao gồm chính con số được nêu.",
      },
    },
  },
];
