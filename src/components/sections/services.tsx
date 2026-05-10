"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Compass,
  Server,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/effects/spotlight";
import { services, type Service } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  server: Server,
  sparkles: Sparkles,
  bot: Bot,
  code: Code2,
  workflow: Workflow,
  compass: Compass,
};

const accentBorder: Record<Service["accent"], string> = {
  violet: "before:bg-[hsl(var(--violet))]",
  cyan: "before:bg-[hsl(var(--cyan))]",
  magenta: "before:bg-[hsl(var(--magenta))]",
  amber: "before:bg-[hsl(38_92%_60%)]",
};

const accentText: Record<Service["accent"], string> = {
  violet: "text-[hsl(var(--violet))]",
  cyan: "text-[hsl(var(--cyan))]",
  magenta: "text-[hsl(var(--magenta))]",
  amber: "text-[hsl(38_92%_60%)]",
};

export function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[60%] bg-[radial-gradient(ellipse_at_top,hsl(var(--violet)/0.14),transparent_70%)]" />
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="Services"
          title="What I help teams ship."
          description="Engagements range from focused 2-week prototypes to embedded tech-lead roles. Always senior, always shipping."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className={cn(
                  "group glass relative overflow-hidden rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1",
                  "before:absolute before:inset-x-6 before:top-0 before:h-px before:opacity-60 before:transition-opacity before:duration-300 group-hover:before:opacity-100",
                  accentBorder[service.accent],
                )}
              >
                <Spotlight />
                <div
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl border border-border/60 bg-foreground/[0.04]",
                    accentText[service.accent],
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-foreground/80"
                    >
                      <span
                        className={cn(
                          "mt-1.5 size-1.5 shrink-0 rounded-full",
                          {
                            "bg-[hsl(var(--violet))]": service.accent === "violet",
                            "bg-[hsl(var(--cyan))]": service.accent === "cyan",
                            "bg-[hsl(var(--magenta))]": service.accent === "magenta",
                            "bg-[hsl(38_92%_60%)]": service.accent === "amber",
                          },
                        )}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
