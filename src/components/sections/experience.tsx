"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/data";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 40%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="Experience"
          title="A decade of shipping — across teams and disciplines."
          description="From freelance dev to senior lecturer to founder of a small AI studio. The thread is always: useful software, well crafted."
        />

        <div ref={containerRef} className="relative mt-16 pl-8 sm:pl-12">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-border/60 sm:left-5" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-3 top-2 w-px bg-[linear-gradient(180deg,hsl(var(--violet)),hsl(var(--cyan)))] sm:left-5"
          />

          <div className="flex flex-col gap-12">
            {experiences.map((item, i) => (
              <motion.article
                key={item.company + item.period}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="relative"
              >
                <span className="absolute -left-[26px] top-1.5 grid size-6 place-items-center rounded-full border border-border/60 bg-background sm:-left-[30px]">
                  {i === 0 ? (
                    <Sparkles className="size-3 text-[hsl(var(--violet))]" />
                  ) : (
                    <Briefcase className="size-3 text-foreground/70" />
                  )}
                </span>
                <div className="glass relative overflow-hidden rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        <span className="text-foreground/90">
                          {item.company}
                        </span>{" "}
                        · {item.location}
                      </p>
                    </div>
                    <span className="rounded-full border border-border/60 bg-foreground/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-foreground/80">{item.summary}</p>
                  <ul className="mt-4 grid gap-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-[hsl(var(--violet))]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
