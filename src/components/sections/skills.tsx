"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, BrainCircuit, Database, Cloud } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups, type SkillGroup } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentClass: Record<SkillGroup["accent"], string> = {
  violet: "from-[hsl(var(--violet))] to-[hsl(var(--violet)/0.4)]",
  cyan: "from-[hsl(var(--cyan))] to-[hsl(var(--cyan)/0.4)]",
  magenta: "from-[hsl(var(--magenta))] to-[hsl(var(--magenta)/0.4)]",
  amber: "from-[hsl(38_92%_60%)] to-[hsl(38_92%_60%/0.4)]",
};

const accentDot: Record<SkillGroup["accent"], string> = {
  violet: "bg-[hsl(var(--violet))]",
  cyan: "bg-[hsl(var(--cyan))]",
  magenta: "bg-[hsl(var(--magenta))]",
  amber: "bg-[hsl(38_92%_60%)]",
};

const accentGlow: Record<SkillGroup["accent"], string> = {
  violet: "shadow-[0_0_32px_-4px_hsl(var(--violet)/0.6)]",
  cyan: "shadow-[0_0_32px_-4px_hsl(var(--cyan)/0.6)]",
  magenta: "shadow-[0_0_32px_-4px_hsl(var(--magenta)/0.6)]",
  amber: "shadow-[0_0_32px_-4px_hsl(38_92%_60%/0.6)]",
};

const icons = {
  python: Code2,
  ai: BrainCircuit,
  backend: Database,
  devops: Cloud,
} as const;

export function Skills() {
  const [active, setActive] = useState<string>(skillGroups[0].id);
  const current = skillGroups.find((g) => g.id === active) ?? skillGroups[0];

  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[40%] bg-[radial-gradient(ellipse_at_top,hsl(var(--cyan)/0.12),transparent_70%)]" />
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="Capabilities"
          title="A precise stack — earned over a decade in production."
          description="From idiomatic Python and async backends to agentic AI and the platform work that makes it all reliable."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-col gap-2">
            {skillGroups.map((group) => {
              const Icon = icons[group.id as keyof typeof icons] ?? Code2;
              const isActive = group.id === active;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActive(group.id)}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all",
                    isActive
                      ? "glass border-border"
                      : "border-border/40 bg-foreground/[0.01] hover:border-border/70 hover:bg-foreground/[0.03]",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-xl border border-border/60 bg-foreground/[0.04] text-foreground/80 transition-all",
                      isActive && cn("text-foreground", accentGlow[group.accent]),
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium tracking-tight text-foreground">
                      {group.title}
                    </span>
                    <span className="block text-[12px] text-muted-foreground">
                      {group.skills.length} tools
                    </span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="skill-active"
                      className={cn(
                        "h-2 w-2 rounded-full",
                        accentDot[group.accent],
                      )}
                      transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div
              className={cn(
                "pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gradient-to-br opacity-30 blur-3xl",
                accentClass[current.accent],
              )}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                      {current.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm text-muted-foreground">
                      {current.description}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border border-border/60 bg-foreground/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        accentDot[current.accent],
                      )}
                    />
                    {current.skills.length} primitives
                  </span>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {current.skills.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                      className="rounded-xl border border-border/60 bg-foreground/[0.02] p-4"
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium tracking-tight text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-[12px] text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-foreground/[0.06]">
                        <motion.span
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{
                            duration: 1,
                            delay: 0.1 + i * 0.04,
                            ease: [0.22, 1, 0.36, 1] as const,
                          }}
                          className={cn(
                            "block h-full rounded-full bg-gradient-to-r",
                            accentClass[current.accent],
                          )}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
