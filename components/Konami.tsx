"use client";

import { useEffect, useState } from "react";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

export default function Konami() {
  const [party, setParty] = useState(false);

  useEffect(() => {
    let progress = 0;
    const onKey = (e: KeyboardEvent) => {
      progress = e.code === SEQUENCE[progress] ? progress + 1 : 0;
      if (progress === SEQUENCE.length) {
        progress = 0;
        setParty((p) => {
          const next = !p;
          document.documentElement.classList.toggle("party", next);
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!party) return null;

  return (
    <div className="party-toast fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 border border-neon bg-panel px-6 py-3 text-sm tracking-widest text-neon shadow-[0_0_30px_rgba(179,255,0,0.4)]">
      PARTY MODE UNLOCKED — もう一回で解除
    </div>
  );
}
