"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/effects/magnetic";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    site.nav.forEach((item) => {
      const id = item.href.replace("#", "");
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
        className={cn(
          "fixed inset-x-0 top-3 z-50 mx-auto flex w-[min(1100px,calc(100%-1.5rem))] items-center justify-between gap-4 rounded-full px-3 py-2 transition-all duration-300",
          scrolled ? "glass-strong" : "glass",
        )}
      >
        <a
          href="#top"
          className="group flex items-center gap-2 px-2 py-1 text-sm font-semibold tracking-tight"
        >
          <span className="relative flex size-7 items-center justify-center rounded-full bg-foreground text-background">
            <span className="font-display text-[13px] leading-none">A</span>
            <span className="absolute inset-0 rounded-full bg-[linear-gradient(120deg,hsl(var(--violet)),hsl(var(--cyan)))] opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground",
                  isActive && "text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06]"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden md:block" strength={0.3}>
            <Button asChild variant="gradient" size="sm">
              <a href="#contact" className="gap-1.5">
                Hire me
                <ArrowUpRight className="size-3.5" />
              </a>
            </Button>
          </Magnetic>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 text-foreground/80 transition-colors hover:bg-foreground/5 md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-3 top-[64px] z-50 md:hidden"
          >
            <div className="glass-strong rounded-2xl p-2">
              <nav className="flex flex-col">
                {site.nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                  >
                    {item.label}
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                ))}
                <Button
                  asChild
                  variant="gradient"
                  className="mt-2"
                  onClick={() => setOpen(false)}
                >
                  <a href="#contact">Hire me</a>
                </Button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
