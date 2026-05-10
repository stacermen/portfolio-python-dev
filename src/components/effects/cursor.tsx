"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMouse } from "@/lib/hooks/use-mouse";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

export function Cursor() {
  const { sx, sy } = useMouse();
  const reduced = usePrefersReducedMotion();
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setVisible(true);

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], [data-cursor="hover"], input, textarea, label, select',
      );
      setHovering(Boolean(interactive));
    };
    document.addEventListener("mouseover", onOver);
    return () => document.removeEventListener("mouseover", onOver);
  }, []);

  if (!visible || reduced) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-[hsl(var(--foreground))] mix-blend-difference md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] hidden rounded-full border border-foreground/40 mix-blend-difference md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          opacity: hovering ? 1 : 0.8,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.4 }}
      />
    </>
  );
}
