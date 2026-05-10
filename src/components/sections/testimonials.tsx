"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const current = testimonials[index];

  return (
    <section id="testimonials" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[40%] bg-[radial-gradient(ellipse_at_top,hsl(var(--cyan)/0.10),transparent_70%)]" />
      <div className="mx-auto w-[min(1100px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="Praise"
          title="What collaborators say."
          description="Selected words from clients, founders, and former students."
          align="center"
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto mt-12 max-w-3xl"
        >
          <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
            <Quote className="absolute right-6 top-6 size-12 text-foreground/10" />
            <div className="relative min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
                >
                  <p className="font-display text-balance text-xl leading-relaxed text-foreground/90 sm:text-2xl">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-full bg-[linear-gradient(120deg,hsl(var(--violet)),hsl(var(--cyan)))] font-display text-sm font-semibold text-background">
                      {current.author
                        .split(" ")
                        .map((s) => s[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold tracking-tight text-foreground">
                        {current.author}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {current.role} · {current.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index
                      ? "w-8 bg-foreground"
                      : "w-2 bg-foreground/20 hover:bg-foreground/40",
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous"
                onClick={prev}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-foreground/[0.03] text-foreground/70 transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={next}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-foreground/[0.03] text-foreground/70 transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
