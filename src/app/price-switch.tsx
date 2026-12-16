"use client";

import { useState } from "react";
import type { Language } from "@/lib/lesson-types";

const copy: Record<Language, {
  heading: string;
  instruction: string;
  start: string;
  change: string;
  end: string;
  by: string;
  to: string;
}> = {
  en: {
    heading: "Try changing just one word",
    instruction: "The notebook starts at $3. Choose a phrase and watch the new price change.",
    start: "Starting price",
    change: "Amount added",
    end: "New price",
    by: "raised by $5",
    to: "raised to $5",
  },
  vi: {
    heading: "Thử đổi đúng một từ",
    instruction: "Quyển vở ban đầu giá $3. Chọn một cụm từ và xem giá mới thay đổi.",
    start: "Giá ban đầu",
    change: "Phần tăng thêm",
    end: "Giá mới",
    by: "tăng thêm $5",
    to: "tăng đến $5",
  },
  es: {
    heading: "Cambia una sola palabra",
    instruction: "El cuaderno cuesta $3 al principio. Elige una frase y observa el nuevo precio.",
    start: "Precio inicial",
    change: "Cantidad añadida",
    end: "Precio nuevo",
    by: "aumenta $5",
    to: "aumenta hasta $5",
  },
  zh: {
    heading: "试着只改变一个词",
    instruction: "笔记本原价 $3。选择一个短语，看看新价格如何变化。",
    start: "原价",
    change: "增加金额",
    end: "新价格",
    by: "增加 $5",
    to: "涨到 $5",
  },
  "zh-Hant": {
    heading: "試著只改變一個詞",
    instruction: "筆記本原價 $3。選擇一個短語，看看新價格如何變化。",
    start: "原價",
    change: "增加金額",
    end: "新價格",
    by: "增加 $5",
    to: "漲到 $5",
  },
};

export function PriceSwitch({ language }: { language: Language }) {
  const [phrase, setPhrase] = useState<"by" | "to">("by");
  const t = copy[language];
  const increase = phrase === "by" ? 5 : 2;
  const newPrice = 3 + increase;

  return (
    <section className="price-switch" aria-labelledby="price-switch-heading">
      <span className="block-kicker">BY ↔ TO</span>
      <h3 id="price-switch-heading">{t.heading}</h3>
      <p>{t.instruction}</p>
      <div className="price-switch-options" role="group" aria-label={t.heading}>
        {(["by", "to"] as const).map((option) => (
          <button
            key={option}
            type="button"
            lang="en"
            aria-pressed={phrase === option}
            className={phrase === option ? "active" : ""}
            onClick={() => setPhrase(option)}
          >
            raised <strong>{option}</strong> $5
          </button>
        ))}
      </div>
      <div className="price-switch-model" role="status" aria-live="polite">
        <div className="price-switch-bar" aria-hidden="true">
          <span style={{ width: `${(3 / newPrice) * 100}%` }}>$3</span>
          <span>+${increase}</span>
        </div>
        <div className="price-switch-equation" lang="en">
          $3 + ${increase} = <strong>${newPrice}</strong>
        </div>
        <p>
          {t.start}: $3 · {t.change}: ${increase} · <strong>{t.end}: ${newPrice}</strong>
        </p>
        <p className="price-switch-meaning">{t[phrase]}</p>
      </div>
    </section>
  );
}
