"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Mail,
  Sparkles,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TelegramIcon,
} from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Magnetic } from "@/components/effects/magnetic";
import { Spotlight } from "@/components/effects/spotlight";
import { site } from "@/lib/site";

const channels = [
  {
    title: "Email",
    detail: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
  },
  {
    title: "Telegram",
    detail: "@alexkovac",
    href: site.social.telegram,
    icon: TelegramIcon,
  },
  {
    title: "Calendly",
    detail: "Book a 30-min intro",
    href: site.social.calendly,
    icon: Calendar,
  },
  {
    title: "GitHub",
    detail: "@alexkovac",
    href: site.social.github,
    icon: GithubIcon,
  },
  {
    title: "LinkedIn",
    detail: "in/alexkovac",
    href: site.social.linkedin,
    icon: LinkedinIcon,
  },
];

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });

  const onChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((f) => ({ ...f, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[60%] bg-[radial-gradient(ellipse_at_top,hsl(var(--violet)/0.18),transparent_70%)]" />
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading
          eyebrow="Contact"
          title="Have an ambitious idea?"
          description="Tell me what you're building. I reply within a day — and I'll tell you upfront if I'm not the right fit."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            onSubmit={onSubmit}
            className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <Spotlight />
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <div className="grid size-16 place-items-center rounded-full bg-[linear-gradient(120deg,hsl(var(--violet)),hsl(var(--cyan)))] text-background">
                  <CheckCircle2 className="size-7" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                  Message received.
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Thanks {form.name.split(" ")[0]}. I&apos;ll be in touch within
                  24 hours — usually a lot sooner.
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  className="mt-6"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      company: "",
                      budget: "",
                      message: "",
                    });
                  }}
                >
                  Send another
                </Button>
              </motion.div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name" required>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Ada Lovelace"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={onChange}
                    />
                  </Field>
                  <Field label="Email" htmlFor="email" required>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="ada@analytical.engine"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={onChange}
                    />
                  </Field>
                  <Field label="Company" htmlFor="company">
                    <Input
                      id="company"
                      name="company"
                      placeholder="Optional"
                      autoComplete="organization"
                      value={form.company}
                      onChange={onChange}
                    />
                  </Field>
                  <Field label="Budget" htmlFor="budget">
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={onChange}
                      className="flex h-11 w-full rounded-xl border border-border/70 bg-input/40 px-4 py-2 text-sm text-foreground shadow-[inset_0_1px_0_0_hsl(var(--foreground)/0.04)] transition-[border,box-shadow] focus:border-ring/60 focus:outline-none focus:ring-2 focus:ring-ring/30"
                    >
                      <option value="">Select a range</option>
                      <option>Under $5k</option>
                      <option>$5k – $20k</option>
                      <option>$20k – $50k</option>
                      <option>$50k+</option>
                      <option>Retainer</option>
                    </select>
                  </Field>
                </div>
                <Field
                  label="What are we building?"
                  htmlFor="message"
                  required
                  className="mt-4"
                >
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="A quick paragraph is plenty — links to docs/repos welcome."
                    required
                    value={form.message}
                    onChange={onChange}
                    rows={6}
                  />
                </Field>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">
                    By submitting you agree to be contacted by email.
                  </p>
                  <Magnetic>
                    <Button
                      type="submit"
                      variant="gradient"
                      size="lg"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Sparkles className="size-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <ArrowUpRight className="size-4" />
                        </>
                      )}
                    </Button>
                  </Magnetic>
                </div>
              </>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="flex flex-col gap-4"
          >
            <div className="glass overflow-hidden rounded-3xl p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Direct channels
              </p>
              <div className="mt-4 flex flex-col gap-1">
                {channels.map(({ title, detail, href, icon: Icon }) => (
                  <a
                    key={title}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center justify-between rounded-2xl px-3 py-3 transition-colors hover:bg-foreground/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-xl border border-border/60 bg-foreground/[0.03] text-foreground/80">
                        <Icon className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium tracking-tight text-foreground">
                          {title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {detail}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-[hsl(var(--violet)/0.18)] blur-3xl" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Working hours
              </p>
              <p className="mt-2 font-display text-xl font-semibold tracking-tight">
                Mon — Fri · CET
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                I work async-first with one or two deep-work blocks per day.
                Pings outside hours are fine — I just batch them in the morning.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-flex size-2 items-center justify-center">
                  <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-emerald-400/60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Online — typically replies within hours
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
        {required ? (
          <span className="ml-1 text-[hsl(var(--violet))]">*</span>
        ) : null}
      </label>
      {children}
    </div>
  );
}
