"use client";

import { useEffect, useState } from "react";

type Props = {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pause?: number;
  className?: string;
};

export function Typewriter({
  words,
  typingSpeed = 70,
  deletingSpeed = 35,
  pause = 1400,
  className,
}: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    if (!deleting && text === word) {
      const id = window.setTimeout(() => setDeleting(true), pause);
      return () => window.clearTimeout(id);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const id = window.setTimeout(
      () => {
        setText((current) =>
          deleting
            ? word.substring(0, current.length - 1)
            : word.substring(0, current.length + 1),
        );
      },
      deleting ? deletingSpeed : typingSpeed,
    );
    return () => window.clearTimeout(id);
  }, [text, deleting, index, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span className={className}>
      <span aria-live="polite">{text}</span>
      <span
        aria-hidden
        className="ml-1 inline-block h-[1em] w-[2px] -translate-y-[-0.1em] animate-[pulse-slow_1.1s_ease-in-out_infinite] bg-[hsl(var(--violet))] align-middle"
      />
    </span>
  );
}
