"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
  color?: string;
};

export function Spotlight({
  className,
  size = 360,
  color = "hsl(var(--violet) / 0.18)",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const handler = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      node.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    const parent = node.parentElement ?? window;
    parent.addEventListener("mousemove", handler as EventListener);
    return () =>
      parent.removeEventListener("mousemove", handler as EventListener);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      style={
        {
          "--mx": "50%",
          "--my": "50%",
          background: `radial-gradient(${size}px circle at var(--mx) var(--my), ${color}, transparent 60%)`,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 transition-opacity duration-300",
        className,
      )}
    />
  );
}
