"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/effects/spotlight";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentMap: Record<Project["accent"], string> = {
  violet: "from-[hsl(var(--violet)/0.32)] to-transparent",
  cyan: "from-[hsl(var(--cyan)/0.32)] to-transparent",
  magenta: "from-[hsl(var(--magenta)/0.32)] to-transparent",
  amber: "from-[hsl(38_92%_60%/0.32)] to-transparent",
};

const accentLine: Record<Project["accent"], string> = {
  violet: "bg-[hsl(var(--violet))]",
  cyan: "bg-[hsl(var(--cyan))]",
  magenta: "bg-[hsl(var(--magenta))]",
  amber: "bg-[hsl(38_92%_60%)]",
};

function ProjectPreview({ slug }: { slug: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,hsl(var(--violet)/0.4),transparent_55%),radial-gradient(ellipse_at_bottom_right,hsl(var(--cyan)/0.35),transparent_55%)]" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative flex h-full w-full flex-col justify-between p-6">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-[hsl(var(--magenta))]" />
          <span className="size-3 rounded-full bg-[hsl(38_92%_60%)]" />
          <span className="size-3 rounded-full bg-[hsl(var(--cyan))]" />
          <div className="ml-3 flex-1 truncate font-mono text-[11px] text-muted-foreground/80">
            {slug}.alexkovac.dev
          </div>
        </div>
        <div className="grid gap-2">
          <div className="h-2 w-3/4 rounded-full bg-foreground/10" />
          <div className="h-2 w-1/2 rounded-full bg-foreground/10" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-12 rounded-lg border border-border/60 bg-foreground/[0.04]" />
            <div className="h-12 rounded-lg border border-border/60 bg-foreground/[0.04]" />
            <div className="h-12 rounded-lg border border-border/60 bg-foreground/[0.04]" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>v 2.4.0</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-400 [box-shadow:0_0_8px_rgb(74_222_128)]" />
            Live
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
  index,
}: {
  project: Project;
  onOpen: () => void;
  index: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor="hover"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className="group glass relative flex flex-col overflow-hidden rounded-3xl text-left transition-transform duration-300 will-change-transform hover:-translate-y-1"
    >
      <Spotlight />
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px",
          accentLine[project.accent],
        )}
      />
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            accentMap[project.accent],
          )}
        />
        <ProjectPreview slug={project.slug} />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {project.year} · {project.role}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
          </div>
          <span className="grid size-9 place-items-center rounded-full border border-border/60 bg-foreground/[0.04] text-foreground/70 transition-all group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{project.tagline}</p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((tech) => (
            <Badge key={tech} variant="outline" className="text-[11px]">
              {tech}
            </Badge>
          ))}
          {project.stack.length > 5 && (
            <Badge variant="outline" className="text-[11px]">
              +{project.stack.length - 5}
            </Badge>
          )}
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto bg-background/70 p-4 backdrop-blur-md sm:items-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 24, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 24, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
        onClick={(event) => event.stopPropagation()}
        className="glass-strong relative w-full max-w-3xl overflow-hidden rounded-3xl"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex size-9 items-center justify-center rounded-full border border-border/60 bg-foreground/[0.04] text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground"
        >
          <X className="size-4" />
        </button>
        <div className="relative aspect-[16/8] overflow-hidden">
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br",
              accentMap[project.accent],
            )}
          />
          <ProjectPreview slug={project.slug} />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {project.year} · {project.role}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-1 text-muted-foreground">{project.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.links.map((link) => (
                <Button
                  key={link.label}
                  variant={link.label === "GitHub" ? "ghost" : "primary"}
                  size="sm"
                  asChild
                >
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label === "GitHub" ? (
                      <GithubIcon className="size-3.5" />
                    ) : null}
                    {link.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-foreground/80">
            {project.description}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border/60 bg-foreground/[0.02] p-4"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="default" className="text-[11px]">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[40%] bg-[radial-gradient(ellipse_at_top,hsl(var(--magenta)/0.14),transparent_70%)]" />
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="Quietly ambitious projects."
            description="A handful of recent engagements — from agentic AI products to backends that quietly run in the background."
          />
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href="#contact" className="gap-1.5">
              Discuss a project
              <ArrowUpRight className="size-3.5" />
            </a>
          </Button>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              onOpen={() => setActive(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <ProjectModal project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
