import type { Lesson, PublicLesson } from "../lib/lesson-types";
import { lessonTranslations } from "./lesson-translations.ts";

export function publicLesson(lesson: Lesson): PublicLesson {
  const { es, zh } = lessonTranslations[lesson.id];
  const hant = lessonTranslations[lesson.id]["zh-Hant"];
  return {
    id: lesson.id,
    title: { ...lesson.title, es: es.title, zh: zh.title, "zh-Hant": hant.title },
    prompt: lesson.prompt,
    keyword: lesson.keyword,
    answers: lesson.answers,
    answersByLanguage: {
      es: lesson.answers.map((choice, i) => ({
        ...choice,
        text: es.answerLabels[i],
      })),
      zh: lesson.answers.map((choice, i) => ({
        ...choice,
        text: zh.answerLabels[i],
      })),
      "zh-Hant": lesson.answers.map((choice, i) => ({
        ...choice,
        text: hant.answerLabels[i],
      })),
    },
    meaningPrompt: {
      ...lesson.meaningPrompt,
      es: es.meaningPrompt,
      zh: zh.meaningPrompt,
      "zh-Hant": hant.meaningPrompt,
    },
    meanings: {
      ...lesson.meanings,
      es: es.meanings,
      zh: zh.meanings,
      "zh-Hant": hant.meanings,
    },
    mathPrompt: {
      ...lesson.mathPrompt,
      es: es.mathPrompt,
      zh: zh.mathPrompt,
      "zh-Hant": hant.mathPrompt,
    },
    mathAnswers: lesson.mathAnswers,
    transfer: {
      prompt: lesson.transfer.prompt,
      answers: lesson.transfer.answers,
      answersByLanguage: {
        es: lesson.transfer.answers.map((choice, i) => ({
          ...choice,
          text: es.transferAnswerLabels[i],
        })),
        zh: lesson.transfer.answers.map((choice, i) => ({
          ...choice,
          text: zh.transferAnswerLabels[i],
        })),
        "zh-Hant": lesson.transfer.answers.map((choice, i) => ({
          ...choice,
          text: hant.transferAnswerLabels[i],
        })),
      },
      support: {
        ...lesson.transfer.support,
        translations: {
          es: es.transferSupport,
          zh: zh.transferSupport,
          "zh-Hant": hant.transferSupport,
        },
      },
    },
  };
}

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
      support: {
        simpleEnglish: "A pen starts at $4. Add $6 to its price. What is the new price?",
        vietnamese: "Bút ban đầu giá $4. Giá tăng thêm $6. Giá mới là bao nhiêu?",
        diagram: ["$4", "+ $6", "?"],
      },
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
      support: {
        simpleEnglish: "Ava has two groups of 5 stickers. How many stickers?",
        vietnamese: "Noah có 5 nhãn dán. Ava có gấp đôi số đó. Ava có bao nhiêu?",
        diagram: ["5", "× 2", "?"],
      },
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
      support: {
        simpleEnglish: "You need 8 or more stars. What is the smallest number that works?",
        vietnamese: "Cần từ 8 ngôi sao trở lên. Ít nhất bao nhiêu ngôi sao là đủ?",
        diagram: ["7 ✕", "8 ✓", "9 ✓"],
      },
      correct: "8",
      explanation: {
        en: "8 counts. ‘At least’ includes the number named.",
        vi: "8 được tính. ‘At least’ bao gồm chính con số được nêu.",
      },
    },
  },
  {
    id: "each-group",
    title: { en: "What does each mean?", vi: "Mỗi nhóm có bao nhiêu?" },
    prompt:
      "There are 3 bags. Each bag has 4 apples. How many apples are there altogether?",
    keyword: "Each",
    answers: [
      { id: "12", text: "12 apples" },
      { id: "7", text: "7 apples" },
      { id: "4", text: "4 apples" },
    ],
    correctAnswer: "12",
    meaningPrompt: {
      en: "What does ‘each bag has 4’ tell you?",
      vi: "‘Each bag has 4’ cho biết điều gì?",
    },
    meanings: {
      en: [
        { id: "groups", text: "All 3 bags contain 4 apples" },
        { id: "total", text: "All 3 bags contain 4 apples in total" },
        { id: "extra", text: "Add 4 bags to the 3 bags" },
      ],
      vi: [
        { id: "groups", text: "Cả 3 túi, mỗi túi đều có 4 quả" },
        { id: "total", text: "Cả 3 túi gộp lại chỉ có 4 quả" },
        { id: "extra", text: "Thêm 4 túi vào 3 túi ban đầu" },
      ],
    },
    correctMeaning: "groups",
    mathPrompt: { en: "What is 3 × 4?", vi: "3 × 4 bằng bao nhiêu?" },
    mathAnswers: [
      { id: "12", text: "12" },
      { id: "7", text: "7" },
      { id: "4", text: "4" },
    ],
    correctMath: "12",
    simpleEnglish: "Three bags have four apples in every bag.",
    vietnamese: "Có 3 túi, mỗi túi có 4 quả táo.",
    contrast: {
      term: "in total",
      this: {
        en: "4 in each bag = 4 per bag",
        vi: "4 in each bag = mỗi túi 4 quả",
      },
      other: {
        en: "4 in total = 4 across all bags",
        vi: "4 in total = tất cả túi gộp lại có 4 quả",
      },
    },
    diagram: {
      values: ["4 + 4 + 4", "3 × 4", "12"],
      emphasisIndex: 2,
      caption: {
        en: "Three equal groups of four",
        vi: "Ba nhóm bằng nhau, mỗi nhóm bốn quả",
      },
    },
    transfer: {
      prompt:
        "There are 5 boxes. Each box has 2 pencils. How many pencils are there altogether?",
      answers: [
        { id: "10", text: "10 pencils" },
        { id: "7", text: "7 pencils" },
        { id: "2", text: "2 pencils" },
      ],
      support: {
        simpleEnglish: "Five boxes have two pencils in every box. How many pencils altogether?",
        vietnamese: "Có 5 hộp, mỗi hộp 2 bút chì. Tổng cộng có bao nhiêu bút?",
        diagram: ["2 + 2 + 2 + 2 + 2", "?"],
      },
      correct: "10",
      explanation: {
        en: "Five groups of two make 10 pencils.",
        vi: "Năm nhóm, mỗi nhóm hai chiếc, có 10 chiếc bút chì.",
      },
    },
  },
  {
    id: "shared-equally",
    title: { en: "Sharing fairly", vi: "Chia đều" },
    prompt:
      "Twelve cookies are shared equally among 3 children. How many cookies does each child get?",
    keyword: "shared equally",
    answers: [
      { id: "4", text: "4 cookies" },
      { id: "9", text: "9 cookies" },
      { id: "36", text: "36 cookies" },
    ],
    correctAnswer: "4",
    meaningPrompt: {
      en: "How are the 12 cookies used?",
      vi: "12 chiếc bánh được chia như thế nào?",
    },
    meanings: {
      en: [
        { id: "divide", text: "Split 12 into 3 equal groups" },
        { id: "subtract", text: "Take 3 cookies away from 12" },
        { id: "multiply", text: "Give every child 12 cookies" },
      ],
      vi: [
        { id: "divide", text: "Chia 12 bánh thành 3 phần bằng nhau" },
        { id: "subtract", text: "Lấy 12 bánh trừ đi 3 bánh" },
        { id: "multiply", text: "Mỗi em nhận 12 chiếc bánh" },
      ],
    },
    correctMeaning: "divide",
    mathPrompt: { en: "What is 12 ÷ 3?", vi: "12 ÷ 3 bằng bao nhiêu?" },
    mathAnswers: [
      { id: "4", text: "4" },
      { id: "9", text: "9" },
      { id: "36", text: "36" },
    ],
    correctMath: "4",
    simpleEnglish: "Make three equal groups from twelve cookies.",
    vietnamese: "Chia đều 12 chiếc bánh cho 3 em.",
    contrast: {
      term: "each",
      this: {
        en: "12 shared among 3 = 12 ÷ 3",
        vi: "12 chia đều cho 3 = 12 ÷ 3",
      },
      other: {
        en: "12 each for 3 = 12 × 3",
        vi: "Mỗi người 12, có 3 người = 12 × 3",
      },
    },
    diagram: {
      values: ["12 cookies", "÷ 3 children", "4 each"],
      emphasisIndex: 2,
      caption: {
        en: "Every child gets the same number",
        vi: "Mỗi em nhận số bánh bằng nhau",
      },
    },
    transfer: {
      prompt:
        "Twenty stickers are shared equally among 4 friends. How many stickers does each friend get?",
      answers: [
        { id: "5", text: "5 stickers" },
        { id: "16", text: "16 stickers" },
        { id: "80", text: "80 stickers" },
      ],
      support: {
        simpleEnglish: "Split 20 stickers into 4 equal groups. How many in each group?",
        vietnamese: "Chia đều 20 nhãn dán cho 4 bạn. Mỗi bạn được bao nhiêu?",
        diagram: ["20", "÷ 4", "?"],
      },
      correct: "5",
      explanation: {
        en: "20 ÷ 4 = 5 stickers for each friend.",
        vi: "20 ÷ 4 = 5 nhãn dán cho mỗi bạn.",
      },
    },
  },
  {
    id: "more-than",
    title: { en: "More than a friend", vi: "Nhiều hơn một bạn" },
    prompt:
      "Nina has 7 stickers. Omar has 3 more than Nina. How many stickers does Omar have?",
    keyword: "more than",
    answers: [
      { id: "10", text: "10 stickers" },
      { id: "4", text: "4 stickers" },
      { id: "21", text: "21 stickers" },
    ],
    correctAnswer: "10",
    meaningPrompt: {
      en: "What does ‘3 more than Nina’ mean?",
      vi: "‘3 more than Nina’ có nghĩa gì?",
    },
    meanings: {
      en: [
        { id: "add", text: "Start with Nina’s 7 and add 3" },
        { id: "subtract", text: "Start with Nina’s 7 and take away 3" },
        { id: "multiply", text: "Make 3 groups of Nina’s 7" },
      ],
      vi: [
        { id: "add", text: "Lấy 7 nhãn dán của Nina rồi cộng thêm 3" },
        { id: "subtract", text: "Lấy 7 nhãn dán của Nina rồi trừ đi 3" },
        { id: "multiply", text: "Lấy 3 nhóm, mỗi nhóm 7 nhãn dán" },
      ],
    },
    correctMeaning: "add",
    mathPrompt: { en: "What is 7 + 3?", vi: "7 + 3 bằng bao nhiêu?" },
    mathAnswers: [
      { id: "10", text: "10" },
      { id: "4", text: "4" },
      { id: "21", text: "21" },
    ],
    correctMath: "10",
    simpleEnglish: "Omar has Nina’s amount, plus three stickers.",
    vietnamese: "Omar có nhiều hơn Nina 3 nhãn dán.",
    contrast: {
      term: "fewer than",
      this: {
        en: "3 more than 7 = 7 + 3",
        vi: "Nhiều hơn 7 ba đơn vị = 7 + 3",
      },
      other: { en: "3 fewer than 7 = 7 − 3", vi: "Ít hơn 7 ba đơn vị = 7 − 3" },
    },
    diagram: {
      values: ["7", "+ 3", "10"],
      emphasisIndex: 2,
      caption: {
        en: "Start with Nina’s amount, then add three",
        vi: "Bắt đầu từ số của Nina rồi cộng thêm ba",
      },
    },
    transfer: {
      prompt:
        "Tara has 6 stamps. Eli has 5 more than Tara. How many stamps does Eli have?",
      answers: [
        { id: "11", text: "11 stamps" },
        { id: "1", text: "1 stamp" },
        { id: "30", text: "30 stamps" },
      ],
      support: {
        simpleEnglish: "Tara has 6 stamps. Eli has 5 more than Tara. How many does Eli have?",
        vietnamese: "Tara có 6 con tem, Eli nhiều hơn 5 con tem. Eli có bao nhiêu?",
        diagram: ["6", "+ 5", "?"],
      },
      correct: "11",
      explanation: {
        en: "6 + 5 = 11. ‘More than’ adds to the starting amount.",
        vi: "6 + 5 = 11. ‘More than’ cộng thêm vào số ban đầu.",
      },
    },
  },
  {
    id: "fewer-than",
    title: { en: "Fewer than a friend", vi: "Ít hơn một bạn" },
    prompt:
      "Lia has 9 shells. Ben has 4 fewer than Lia. How many shells does Ben have?",
    keyword: "fewer than",
    answers: [
      { id: "5", text: "5 shells" },
      { id: "13", text: "13 shells" },
      { id: "4", text: "4 shells" },
    ],
    correctAnswer: "5",
    meaningPrompt: {
      en: "What does ‘4 fewer than Lia’ mean?",
      vi: "‘4 fewer than Lia’ có nghĩa gì?",
    },
    meanings: {
      en: [
        { id: "subtract", text: "Take 4 away from Lia’s 9" },
        { id: "add", text: "Add 4 to Lia’s 9" },
        { id: "fixed", text: "Ben has exactly 4 shells" },
      ],
      vi: [
        { id: "subtract", text: "Lấy 9 vỏ sò của Lia trừ đi 4" },
        { id: "add", text: "Lấy 9 vỏ sò của Lia cộng thêm 4" },
        { id: "fixed", text: "Ben có đúng 4 vỏ sò" },
      ],
    },
    correctMeaning: "subtract",
    mathPrompt: { en: "What is 9 − 4?", vi: "9 − 4 bằng bao nhiêu?" },
    mathAnswers: [
      { id: "5", text: "5" },
      { id: "13", text: "13" },
      { id: "4", text: "4" },
    ],
    correctMath: "5",
    simpleEnglish: "Ben has Lia’s amount, minus four shells.",
    vietnamese: "Ben có ít hơn Lia 4 vỏ sò.",
    contrast: {
      term: "more than",
      this: { en: "4 fewer than 9 = 9 − 4", vi: "Ít hơn 9 bốn đơn vị = 9 − 4" },
      other: {
        en: "4 more than 9 = 9 + 4",
        vi: "Nhiều hơn 9 bốn đơn vị = 9 + 4",
      },
    },
    diagram: {
      values: ["9", "− 4", "5"],
      emphasisIndex: 2,
      caption: {
        en: "Start with Lia’s amount, then remove four",
        vi: "Bắt đầu từ số của Lia rồi bớt đi bốn",
      },
    },
    transfer: {
      prompt:
        "Kai has 12 cards. Jo has 5 fewer than Kai. How many cards does Jo have?",
      answers: [
        { id: "7", text: "7 cards" },
        { id: "17", text: "17 cards" },
        { id: "5", text: "5 cards" },
      ],
      support: {
        simpleEnglish: "Jo has five less than Kai's 12 cards. How many cards?",
        vietnamese: "Kai có 12 thẻ, Jo ít hơn 5 thẻ. Jo có bao nhiêu?",
        diagram: ["12", "− 5", "?"],
      },
      correct: "7",
      explanation: {
        en: "12 − 5 = 7. ‘Fewer than’ subtracts from the starting amount.",
        vi: "12 − 5 = 7. ‘Fewer than’ bớt đi từ số ban đầu.",
      },
    },
  },
  {
    id: "per-hour",
    title: { en: "A rate over time", vi: "Tốc độ theo thời gian" },
    prompt:
      "A bicycle travels 6 kilometers per hour. How far does it travel in 3 hours?",
    keyword: "per hour",
    answers: [
      { id: "18", text: "18 kilometers" },
      { id: "9", text: "9 kilometers" },
      { id: "2", text: "2 kilometers" },
    ],
    correctAnswer: "18",
    meaningPrompt: {
      en: "What does ‘6 kilometers per hour’ mean?",
      vi: "‘6 kilometers per hour’ có nghĩa gì?",
    },
    meanings: {
      en: [
        { id: "repeat", text: "Travel 6 kilometers in every hour" },
        { id: "total", text: "Travel 6 kilometers over all 3 hours" },
        { id: "divide", text: "Split 6 kilometers into 3 hours" },
      ],
      vi: [
        { id: "repeat", text: "Mỗi giờ đi được 6 ki-lô-mét" },
        { id: "total", text: "Tổng cộng 3 giờ chỉ đi được 6 ki-lô-mét" },
        { id: "divide", text: "Chia 6 ki-lô-mét cho 3 giờ" },
      ],
    },
    correctMeaning: "repeat",
    mathPrompt: { en: "What is 6 × 3?", vi: "6 × 3 bằng bao nhiêu?" },
    mathAnswers: [
      { id: "18", text: "18" },
      { id: "9", text: "9" },
      { id: "2", text: "2" },
    ],
    correctMath: "18",
    simpleEnglish: "The bicycle goes 6 kilometers each hour, for three hours.",
    vietnamese: "Xe đạp đi 6 ki-lô-mét mỗi giờ trong 3 giờ.",
    contrast: {
      term: "in total",
      this: { en: "6 per hour = 6 every hour", vi: "6 per hour = mỗi giờ 6" },
      other: {
        en: "6 in total = 6 across the whole trip",
        vi: "6 in total = cả chuyến đi tổng cộng 6",
      },
    },
    diagram: {
      values: ["6 + 6 + 6", "6 × 3", "18 km"],
      emphasisIndex: 2,
      caption: {
        en: "Three hours, six kilometers in each",
        vi: "Ba giờ, mỗi giờ sáu ki-lô-mét",
      },
    },
    transfer: {
      prompt:
        "A runner covers 4 kilometers per hour. How far does the runner go in 5 hours?",
      answers: [
        { id: "20", text: "20 kilometers" },
        { id: "9", text: "9 kilometers" },
        { id: "1", text: "1 kilometer" },
      ],
      support: {
        simpleEnglish: "The runner goes 4 kilometers every hour for 5 hours. How far?",
        vietnamese: "Người chạy đi 4 ki-lô-mét mỗi giờ trong 5 giờ. Tổng quãng đường là bao nhiêu?",
        diagram: ["4 km/hour", "× 5 hours", "?"],
      },
      correct: "20",
      explanation: {
        en: "4 × 5 = 20 kilometers over five hours.",
        vi: "4 × 5 = 20 ki-lô-mét trong năm giờ.",
      },
    },
  },
];
