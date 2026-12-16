export const zhHantLessons = {
  "raised-by": {
    "title": "價格變化",
    "answerLabels": [
      "$8",
      "$5",
      "$2"
    ],
    "transferAnswerLabels": [
      "$10",
      "$6",
      "$2"
    ],
    "meaningPrompt": "“raised by $5” 對應哪種計算？",
    "meanings": [
      {
        "id": "add",
        "text": "從 $3 開始，再加 $5"
      },
      {
        "id": "to",
        "text": "把價格改到 $5"
      },
      {
        "id": "subtract",
        "text": "從 $3 中減去 $5"
      }
    ],
    "mathPrompt": "先不看英文句子：3 + 5 等於多少？",
    "explanation": "原價是 $3，再加 $5。",
    "contrastThis": "raised by $5 = 增加 $5",
    "contrastOther": "raised to $5 = 增加到 $5",
    "diagramCaption": "原價 + 漲幅 = 新價格",
    "diagramValues": [
      "$3",
      "+ $5",
      "$8"
    ],
    "transferSupport": "一支筆原價 $4，漲價 $6。新價格是多少？",
    "transferExplanation": "$4 + $6 = $10。“By” 表示增加的金額。"
  },
  "twice-as-many": {
    "title": "兩倍還是多兩個？",
    "answerLabels": [
      "8 個彈珠",
      "6 個彈珠",
      "2 個彈珠"
    ],
    "transferAnswerLabels": [
      "10 張貼紙",
      "7 張貼紙",
      "3 張貼紙"
    ],
    "meaningPrompt": "“twice as many” 是什麼意思？",
    "meanings": [
      {
        "id": "multiply",
        "text": "分成兩組，每組 4 個"
      },
      {
        "id": "add",
        "text": "給 4 個彈珠再加 2 個"
      },
      {
        "id": "divide",
        "text": "把 4 個彈珠分給 2 個人"
      }
    ],
    "mathPrompt": "不看英文句子：4 × 2 等於多少？",
    "explanation": "Leo 有兩組彈珠，每組 4 個。",
    "contrastThis": "twice as many = 乘以 2",
    "contrastOther": "two more = 加 2",
    "diagramCaption": "兩組相同的彈珠，每組四個",
    "diagramValues": [
      "4",
      "× 2",
      "8"
    ],
    "transferSupport": "Noah 有 5 張貼紙，Ava 的數量是他的兩倍。Ava 有多少張？",
    "transferExplanation": "5 × 2 = 10。“Twice” 表示兩個相同的組。"
  },
  "at-least": {
    "title": "找最小值",
    "answerLabels": [
      "6 分",
      "5 分",
      "7 分"
    ],
    "transferAnswerLabels": [
      "8 顆星",
      "7 顆星",
      "9 顆星"
    ],
    "meaningPrompt": "“at least 6” 包括哪些數？",
    "meanings": [
      {
        "id": "minimum",
        "text": "6 或更多"
      },
      {
        "id": "maximum",
        "text": "6 或更少"
      },
      {
        "id": "greater",
        "text": "大於 6，但不包括 6"
      }
    ],
    "mathPrompt": "滿足 x ≥ 6 的最小整數 x 是多少？",
    "explanation": "6 分可以通過，更高的分數也可以。",
    "contrastThis": "at least 6 = 6 或更多",
    "contrastOther": "at most 6 = 6 或更少",
    "diagramCaption": "6 包含在內；5 低於最低要求",
    "diagramValues": [
      "5 ✕",
      "6 ✓",
      "7 ✓"
    ],
    "transferSupport": "需要至少 8 顆星才能解鎖。最少需要幾顆？",
    "transferExplanation": "8 也算。“At least” 包括提到的數字本身。"
  },
  "each-group": {
    "title": "每組是什麼意思？",
    "answerLabels": [
      "12 個蘋果",
      "7 個蘋果",
      "4 個蘋果"
    ],
    "transferAnswerLabels": [
      "10 支鉛筆",
      "7 支鉛筆",
      "2 支鉛筆"
    ],
    "meaningPrompt": "“each bag has 4” 表示什麼？",
    "meanings": [
      {
        "id": "groups",
        "text": "3 個袋子每個都有 4 個蘋果"
      },
      {
        "id": "total",
        "text": "3 個袋子一共只有 4 個蘋果"
      },
      {
        "id": "extra",
        "text": "在原來 3 個袋子上再加 4 個袋子"
      }
    ],
    "mathPrompt": "3 × 4 等於多少？",
    "explanation": "有三個袋子，每個袋子有四個蘋果。",
    "contrastThis": "4 in each bag = 每袋 4 個",
    "contrastOther": "4 in total = 所有袋子共 4 個",
    "diagramCaption": "三組相同的蘋果，每組四個",
    "diagramValues": [
      "4 + 4 + 4",
      "3 × 4",
      "12"
    ],
    "transferSupport": "有 5 個盒子，每盒 2 支鉛筆。一共有多少支？",
    "transferExplanation": "五組，每組兩支，一共 10 支鉛筆。"
  },
  "shared-equally": {
    "title": "平均分配",
    "answerLabels": [
      "4 塊餅乾",
      "9 塊餅乾",
      "36 塊餅乾"
    ],
    "transferAnswerLabels": [
      "5 張貼紙",
      "16 張貼紙",
      "80 張貼紙"
    ],
    "meaningPrompt": "12 塊餅乾要怎樣分？",
    "meanings": [
      {
        "id": "divide",
        "text": "把 12 分成 3 個相等的組"
      },
      {
        "id": "subtract",
        "text": "從 12 塊餅乾中拿走 3 塊"
      },
      {
        "id": "multiply",
        "text": "每個孩子都得到 12 塊餅乾"
      }
    ],
    "mathPrompt": "12 ÷ 3 等於多少？",
    "explanation": "把十二塊餅乾平均分成三份。",
    "contrastThis": "12 shared among 3 = 12 ÷ 3",
    "contrastOther": "12 each for 3 = 12 × 3",
    "diagramCaption": "每個孩子得到一樣多的餅乾",
    "diagramValues": [
      "12 塊餅乾",
      "÷ 3 個孩子",
      "每人 4 塊"
    ],
    "transferSupport": "把 20 張貼紙平均分給 4 個朋友。每人得到幾張？",
    "transferExplanation": "20 ÷ 4 = 5，每人得到 5 張貼紙。"
  },
  "more-than": {
    "title": "比朋友多多少？",
    "answerLabels": [
      "10 張貼紙",
      "4 張貼紙",
      "21 張貼紙"
    ],
    "transferAnswerLabels": [
      "11 張郵票",
      "1 張郵票",
      "30 張郵票"
    ],
    "meaningPrompt": "“3 more than Nina” 是什麼意思？",
    "meanings": [
      {
        "id": "add",
        "text": "從 Nina 的 7 張開始，再加 3 張"
      },
      {
        "id": "subtract",
        "text": "從 Nina 的 7 張開始，減去 3 張"
      },
      {
        "id": "multiply",
        "text": "分成 3 組，每組 7 張"
      }
    ],
    "mathPrompt": "7 + 3 等於多少？",
    "explanation": "Omar 的貼紙數量比 Nina 多三張。",
    "contrastThis": "3 more than 7 = 7 + 3",
    "contrastOther": "3 fewer than 7 = 7 − 3",
    "diagramCaption": "從 Nina 的數量開始，再加三",
    "diagramValues": [
      "7",
      "+ 3",
      "10"
    ],
    "transferSupport": "Tara 有 6 張郵票，Eli 比她多 5 張。Eli 有多少張？",
    "transferExplanation": "6 + 5 = 11。“More than” 表示在原數上增加。"
  },
  "fewer-than": {
    "title": "比朋友少多少？",
    "answerLabels": [
      "5 個貝殼",
      "13 個貝殼",
      "4 個貝殼"
    ],
    "transferAnswerLabels": [
      "7 張卡片",
      "17 張卡片",
      "5 張卡片"
    ],
    "meaningPrompt": "“4 fewer than Lia” 是什麼意思？",
    "meanings": [
      {
        "id": "subtract",
        "text": "從 Lia 的 9 張開始，減去 4 張"
      },
      {
        "id": "add",
        "text": "從 Lia 的 9 張開始，再加 4 張"
      },
      {
        "id": "fixed",
        "text": "Ben 正好有 4 個貝殼"
      }
    ],
    "mathPrompt": "9 − 4 等於多少？",
    "explanation": "Ben 比 Lia 少四個貝殼。",
    "contrastThis": "4 fewer than 9 = 9 − 4",
    "contrastOther": "4 more than 9 = 9 + 4",
    "diagramCaption": "從 Lia 的數量開始，再減去四",
    "diagramValues": [
      "9",
      "− 4",
      "5"
    ],
    "transferSupport": "Kai 有 12 張卡片，Jo 比他少 5 張。Jo 有多少張？",
    "transferExplanation": "12 − 5 = 7。“Fewer than” 表示從原數中減去。"
  },
  "per-hour": {
    "title": "每小時的速度",
    "answerLabels": [
      "18 公里",
      "9 公里",
      "2 公里"
    ],
    "transferAnswerLabels": [
      "20 公里",
      "9 公里",
      "1 公里"
    ],
    "meaningPrompt": "“6 kilometers per hour” 是什麼意思？",
    "meanings": [
      {
        "id": "repeat",
        "text": "每小時走 6 公里"
      },
      {
        "id": "total",
        "text": "全程一共走 6 公里"
      },
      {
        "id": "divide",
        "text": "把 6 公里分到 3 小時"
      }
    ],
    "mathPrompt": "6 × 3 等於多少？",
    "explanation": "腳踏車每小時走 6 公里，共騎行三小時。",
    "contrastThis": "6 per hour = 每小時 6 公里",
    "contrastOther": "6 in total = 全程共 6 公里",
    "diagramCaption": "三小時，每小時六公里",
    "diagramValues": [
      "6 + 6 + 6",
      "6 × 3",
      "18 公里"
    ],
    "transferSupport": "跑者每小時跑 4 公里，持續 5 小時。總共跑了多遠？",
    "transferExplanation": "4 × 5 = 20 公里。"
  }
};
