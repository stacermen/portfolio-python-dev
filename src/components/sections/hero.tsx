"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TelegramIcon,
} from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic";
import { Typewriter } from "@/components/effects/typewriter";
import { Aurora } from "@/components/effects/aurora";
import { Particles } from "@/components/effects/particles";
import { site } from "@/lib/site";

const HeroCanvas = dynamic(
  () => import("@/components/effects/hero-canvas").then((m) => m.HeroCanvas),
  { ssr: false },
);

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden pt-28"
    >
      <Aurora />
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>
      <Particles className="absolute inset-0 h-full w-full opacity-70" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 mx-auto w-[min(1200px,calc(100%-2rem))] py-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-foreground/[0.04] px-3 py-1 text-[12px] tracking-tight text-muted-foreground backdrop-blur"
        >
          <span className="relative flex size-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {site.available
            ? "Available for new projects · Q3 2026"
            : "Booked through Q3 2026"}
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.02em]"
        >
          <span className="text-gradient block">Senior Python.</span>
          <span className="block text-foreground">
            Calm, modern{" "}
            <span className="relative">
              <span className="text-gradient-static">AI engineering.</span>
              <Sparkles
                aria-hidden
                className="absolute -right-7 -top-1 hidden size-5 text-[hsl(var(--cyan))] sm:inline"
              />
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          I&apos;m {site.name.split(" ")[0]} — a Python developer, university
          lecturer, and AI engineer. I help teams ship{" "}
          <Typewriter
            words={[
              "agentic AI products",
              "production backends",
              "Telegram automations",
              "data platforms",
              "developer-grade APIs",
            ]}
            className="font-medium text-foreground"
          />
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <Button asChild variant="gradient" size="lg">
              <a href="#contact" className="gap-2">
                Start a project
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild variant="ghost" size="lg">
              <a href="#projects" className="gap-2">
                <Download className="size-4" />
                View work
              </a>
            </Button>
          </Magnetic>
          <div className="ml-auto hidden items-center gap-1 sm:flex">
            <SocialIcon href={site.social.github} label="GitHub">
              <GithubIcon className="size-4" />
            </SocialIcon>
            <SocialIcon href={site.social.linkedin} label="LinkedIn">
              <LinkedinIcon className="size-4" />
            </SocialIcon>
            <SocialIcon href={site.social.telegram} label="Telegram">
              <TelegramIcon className="size-4" />
            </SocialIcon>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-16 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { k: "8+", v: "yrs Python" },
            { k: "60+", v: "projects" },
            { k: "1.2k+", v: "students" },
            { k: "99.9%", v: "uptime" },
          ].map((s) => (
            <div
              key={s.v}
              className="glass rounded-xl px-3 py-3"
            >
              <div className="font-display text-2xl font-semibold tracking-tight">
                {s.k}
              </div>
              <div className="text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground sm:flex"
      >
        <span>scroll</span>
        <span className="relative h-10 w-[2px] overflow-hidden bg-border">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[grid-drift_2s_ease-in-out_infinite] bg-gradient-to-b from-[hsl(var(--violet))] to-transparent" />
        </span>
      </motion.div>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-foreground/[0.03] text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-foreground/[0.06] hover:text-foreground"
    >
      {children}
    </a>
  );
}
