"use client";

import { useEffect, useState } from "react";

interface TypingTextProps {
  items: string[];
  className?: string;
}

export function TypingText({ items, className }: TypingTextProps) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing">("typing");

  useEffect(() => {
    const current = items[index];

    if (phase === "typing") {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("pausing"), 1800);
        return () => clearTimeout(t);
      }
    }

    if (phase === "pausing") {
      const t = setTimeout(() => setPhase("erasing"), 500);
      return () => clearTimeout(t);
    }

    if (phase === "erasing") {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setIndex((i) => (i + 1) % items.length);
        setPhase("typing");
      }
    }
  }, [displayed, phase, index, items]);

  return (
    <span className={className}>
      {displayed}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block w-0.5 h-[1.1em] bg-[var(--accent)] align-middle animate-pulse"
      />
      <span className="sr-only">{items[index]}</span>
    </span>
  );
}

