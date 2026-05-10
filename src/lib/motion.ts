import type { Variants } from "framer-motion";

export const easeOutExpo: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const easeOutCubic: [number, number, number, number] = [
  0.33, 1, 0.68, 1,
];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOutExpo },
  }),
};
