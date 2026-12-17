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
      "$14",
      "$6"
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
    "contrastOther": "raised to $5 = 漲到 $5（最終價格）",
    "diagramCaption": "原價 + 漲幅 = 新價格",
    "diagramValues": [
      "$3",
      "+ $5",
      "$8"
    ],
    "transferSupport": "一支筆原價 $4，價格漲到 $10。新價格是多少？",
    "transferExplanation": "新價格是 $10。“Raised to” 表示最終價格，而不是增加的金額。"
  },
  "twice-as-many": {
    "title": "兩倍還是多兩個？",
    "answerLabels": [
      "8 個彈珠",
      "6 個彈珠",
      "2 個彈珠"
    ],
    "transferAnswerLabels": [
      "7 張貼紙",
      "10 張貼紙",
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
    "transferSupport": "Noah 有 5 張貼紙，Ava 比他多 2 張。Ava 有多少張？",
    "transferExplanation": "5 + 2 = 7。“Two more” 表示多 2，而不是兩倍。"
  },
  "at-least": {
    "title": "找最小值",
    "answerLabels": [
      "6 分",
      "5 分",
      "7 分"
    ],
    "transferAnswerLabels": [
      "8 個錯誤",
      "7 個錯誤",
      "9 個錯誤"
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
    "transferSupport": "最多犯 8 個錯誤，仍然可以通過。最多可以犯幾個錯誤？",
    "transferExplanation": "犯 8 個錯誤仍能通過。“At most” 包括這個數字本身，但不能超過它。"
  },
  "each-group": {
    "title": "“each” 是什麼意思？",
    "answerLabels": [
      "12 個蘋果",
      "7 個蘋果",
      "4 個蘋果"
    ],
    "transferAnswerLabels": [
      "10 支鉛筆",
      "50 支鉛筆",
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
    "transferSupport": "有 5 個盒子，一共裝了 10 支鉛筆。一共有多少支鉛筆？",
    "transferExplanation": "一共 10 支。“In total” 是所有盒子的總數，所以不用乘以 5。"
  },
  "shared-equally": {
    "title": "平均分配",
    "answerLabels": [
      "4 塊餅乾",
      "9 塊餅乾",
      "36 塊餅乾"
    ],
    "transferAnswerLabels": [
      "80 張貼紙",
      "5 張貼紙",
      "24 張貼紙"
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
    "transferSupport": "4 個朋友每人得到 20 張貼紙。一共多少張？",
    "transferExplanation": "20 × 4 = 80。“Each get 20” 表示每人都有 20 張，所以要相乘。"
  },
  "more-than": {
    "title": "比朋友多多少？",
    "answerLabels": [
      "10 張貼紙",
      "4 張貼紙",
      "21 張貼紙"
    ],
    "transferAnswerLabels": [
      "1 張郵票",
      "11 張郵票",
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
    "transferSupport": "Tara 有 6 張郵票，Eli 比她少 5 張。Eli 有多少張？",
    "transferExplanation": "6 − 5 = 1。“Fewer than” 表示減去，雖然看起來像 “more than”。"
  },
  "fewer-than": {
    "title": "比朋友少多少？",
    "answerLabels": [
      "5 個貝殼",
      "13 個貝殼",
      "4 個貝殼"
    ],
    "transferAnswerLabels": [
      "17 張卡片",
      "7 張卡片",
      "5 張卡片"
    ],
    "meaningPrompt": "“4 fewer than Lia” 是什麼意思？",
    "meanings": [
      {
        "id": "subtract",
        "text": "從 Lia 的 9 個開始，減去 4 個"
      },
      {
        "id": "add",
        "text": "從 Lia 的 9 個開始，再加 4 個"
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
    "diagramCaption": "從 Lia 的數量開始，減去四個",
    "diagramValues": [
      "9",
      "− 4",
      "5"
    ],
    "transferSupport": "Kai 有 12 張卡片，Jo 比他多 5 張。Jo 有多少張？",
    "transferExplanation": "12 + 5 = 17。“More than” 表示增加，雖然看起來像 “fewer than”。"
  },
  "per-hour": {
    "title": "每小時的速度",
    "answerLabels": [
      "18 公里",
      "9 公里",
      "2 公里"
    ],
    "transferAnswerLabels": [
      "4 公里",
      "100 公里",
      "20 公里"
    ],
    "meaningPrompt": "“6 kilometers per hour” 是什麼意思？",
    "meanings": [
      {
        "id": "repeat",
        "text": "每小時騎行 6 公里"
      },
      {
        "id": "total",
        "text": "全程一共騎行 6 公里"
      },
      {
        "id": "divide",
        "text": "把 6 公里平均分到 3 小時"
      }
    ],
    "mathPrompt": "6 × 3 等於多少？",
    "explanation": "腳踏車每小時騎行 6 公里，一共騎三小時。",
    "contrastThis": "6 per hour = 每小時 6 公里",
    "contrastOther": "6 in total = 全程共 6 公里",
    "diagramCaption": "三小時，每小時六公里",
    "diagramValues": [
      "6 + 6 + 6",
      "6 × 3",
      "18 公里"
    ],
    "transferSupport": "跑者以穩定速度在 5 小時內一共跑了 20 公里。每小時跑多遠？",
    "transferExplanation": "20 ÷ 5 = 4 公里。“In total” 是整段路程，所以要除以 5 得到每小時的距離。"
  }
};
