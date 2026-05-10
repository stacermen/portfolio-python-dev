export const site = {
  name: "Alex Kovac",
  role: "Python Developer · AI Engineer",
  shortBio:
    "Senior Python developer, university lecturer, and AI engineer building production-grade backends, intelligent agents, and automation systems.",
  longBio:
    "I design and ship reliable backend systems and AI products — from FastAPI services that scale to autonomous agents that ship work end-to-end. Eight years deep in Python, five teaching it at university, and a daily fascination with the edge of AI, automation, and crypto.",
  email: "hello@alexkovac.dev",
  location: "Remote · EU",
  available: true,
  social: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    telegram: "https://t.me/",
    twitter: "https://twitter.com/",
    calendly: "https://calendly.com/",
  },
  nav: [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof site;
