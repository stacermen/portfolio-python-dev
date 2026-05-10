"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TelegramIcon,
  TwitterIcon,
} from "@/components/ui/brand-icons";
import { site } from "@/lib/site";

const links = [
  { label: "GitHub", href: site.social.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
  { label: "Telegram", href: site.social.telegram, Icon: TelegramIcon },
  { label: "X / Twitter", href: site.social.twitter, Icon: TwitterIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/60 bg-background">
      <div className="mx-auto flex w-[min(1200px,calc(100%-2rem))] flex-col gap-10 px-1 py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-display text-[10vw] font-semibold leading-[0.95] tracking-tight md:text-[88px]">
              <span className="text-gradient-static">Let&apos;s build</span>
              <br />
              <span className="text-foreground/90">something great.</span>
            </p>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Available for senior Python, AI, and platform engagements. Drop a
              line — I respond within a day.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-foreground/[0.03] px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-foreground/[0.06] hover:text-foreground"
              >
                <Icon className="size-4 transition-transform group-hover:-translate-y-0.5" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold text-background">
              A
            </span>
            <span>
              © {new Date().getFullYear()} {site.name}. Crafted with care.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>{site.location}</span>
            <span aria-hidden>·</span>
            <a
              href="mailto:hello@alexkovac.dev"
              className="hover:text-foreground"
            >
              {site.email}
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 inline-flex size-8 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
