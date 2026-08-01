"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number;    // ms before scramble starts
  duration?: number; // ms total scramble duration
}

export function TextScramble({
  text,
  className = "",
  delay = 0,
  duration = 1200,
}: TextScrambleProps) {
  const [displayed, setDisplayed] = useState<string[]>(() =>
    text.split("").map(() => " ")
  );
  const frameRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;

    const timer = setTimeout(() => {
      hasRun.current = true;

      const letters = text.split("");
      const resolveAt = letters.map((_, i) =>
        Math.floor((i / letters.length) * duration)
      );

      const tick = (now: number) => {
        if (!startRef.current) startRef.current = now;
        const elapsed = now - startRef.current;

        setDisplayed(
          letters.map((char, i) => {
            if (char === " ") return " ";
            if (elapsed >= resolveAt[i]) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
        );

        if (elapsed < duration) {
          frameRef.current = requestAnimationFrame(tick);
        } else {
          setDisplayed(letters);
        }
      };

      frameRef.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timer);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span className={className}>
      {displayed.map((char, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            minWidth: char === " " ? "0.3em" : undefined,
            color:
              char !== text[i] && char !== " "
                ? "rgba(59,130,246,0.8)"
                : undefined,
            transition: "color 0.05s",
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
