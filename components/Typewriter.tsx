"use client";

import { useEffect, useState } from "react";

type Props = {
  phrases: string[];
  typeMs?: number;
  eraseMs?: number;
  pauseMs?: number;
};

export default function Typewriter({
  phrases,
  typeMs = 70,
  eraseMs = 30,
  pauseMs = 1800,
}: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];

    if (!erasing && text === current) {
      const t = setTimeout(() => setErasing(true), pauseMs);
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => {
        if (!erasing) {
          setText(current.slice(0, text.length + 1));
          return;
        }
        const next = current.slice(0, text.length - 1);
        setText(next);
        // 消し終わったら次のフレーズへ
        if (next === "") {
          setErasing(false);
          setIndex((i) => (i + 1) % phrases.length);
        }
      },
      erasing ? eraseMs : typeMs
    );
    return () => clearTimeout(t);
  }, [text, erasing, index, phrases, typeMs, eraseMs, pauseMs]);

  return (
    <span>
      <span className="text-neon">&gt;</span> {text}
      <span className="blink text-neon">▌</span>
    </span>
  );
}
