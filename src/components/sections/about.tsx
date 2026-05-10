"use client";

import { motion } from "framer-motion";
import { GraduationCap, Cpu, Server, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/effects/animated-counter";
import { Marquee } from "@/components/effects/marquee";
import { stats } from "@/lib/data";
import { site } from "@/lib/site";

const pillars = [
  {
    icon: Server,
    title: "Backend craft",
    body: "Async FastAPI, typed Postgres, queues, observability — built like a product, not a script.",
  },
  {
    icon: Cpu,
    title: "Production AI",
    body: "RAG, agents, evals, guardrails — measured by latency, cost, and the metric your CEO actually cares about.",
  },
  {
    icon: GraduationCap,
    title: "Senior lecturer",
    body: "Five years teaching the next generation of engineers. Clarity is a skill — and I bring it to every project.",
  },
  {
    icon: Sparkles,
    title: "Crypto & automation",
    body: "Daily-driver in DeFi tooling and ops automation. I write code that runs while I sleep.",
  },
];

const stack = [
  "Python",
  "FastAPI",
  "Django",
  "PostgreSQL",
  "Redis",
  "Celery",
  "Kafka",
  "LangGraph",
  "OpenAI",
  "Anthropic",
  "PyTorch",
  "pgvector",
  "Qdrant",
  "Docker",
  "Kubernetes",
  "AWS",
  "Terraform",
  "GitHub Actions",
  "Grafana",
  "Next.js",
  "TypeScript",
  "Rust",
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[60%] bg-[radial-gradient(ellipse_at_top,hsl(var(--violet)/0.18),transparent_70%)]" />
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="About"
          title="I build calm software for fast-moving teams."
          description={site.longBio}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="group glass relative overflow-hidden rounded-2xl p-6"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-[hsl(var(--violet)/0.12)] blur-2xl transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:opacity-60" />
              <div className="relative flex size-10 items-center justify-center rounded-xl border border-border/60 bg-foreground/[0.03] text-foreground/80">
                <pillar.icon className="size-4" />
              </div>
              <h3 className="relative mt-5 font-display text-lg font-semibold tracking-tight">
                {pillar.title}
              </h3>
              <p className="relative mt-2 text-sm text-muted-foreground">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className="rounded-2xl border border-border/60 bg-foreground/[0.02] p-6"
            >
              <div className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <AnimatedCounter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            The stack I reach for
          </p>
          <Marquee duration={42} pauseOnHover>
            {stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex select-none items-center gap-2 rounded-full border border-border/60 bg-foreground/[0.03] px-4 py-1.5 text-sm font-medium tracking-tight text-foreground/80"
              >
                <span className="size-1.5 rounded-full bg-[hsl(var(--violet))] [box-shadow:0_0_8px_hsl(var(--violet))]" />
                {tech}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
