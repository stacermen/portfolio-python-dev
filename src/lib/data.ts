export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export const stats: Stat[] = [
  { label: "Years in Python", value: 8, suffix: "+" },
  { label: "Production projects", value: 60, suffix: "+" },
  { label: "Students mentored", value: 1200, suffix: "+" },
  { label: "AI agents shipped", value: 25, suffix: "+" },
];

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  accent: "violet" | "cyan" | "magenta" | "amber";
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "python",
    title: "Python Ecosystem",
    description:
      "Idiomatic, typed, performance-aware Python — from web services to CLIs and data pipelines.",
    accent: "violet",
    skills: [
      { name: "Python 3.12", level: 98 },
      { name: "FastAPI", level: 96 },
      { name: "Django + DRF", level: 90 },
      { name: "Pydantic v2", level: 95 },
      { name: "AsyncIO", level: 92 },
      { name: "Pytest", level: 94 },
      { name: "Poetry / uv", level: 90 },
    ],
  },
  {
    id: "ai",
    title: "AI / ML Stack",
    description:
      "From RAG systems and agent frameworks to fine-tuning and evals on production traffic.",
    accent: "cyan",
    skills: [
      { name: "OpenAI / Anthropic", level: 96 },
      { name: "LangChain / LangGraph", level: 90 },
      { name: "LlamaIndex", level: 86 },
      { name: "PyTorch", level: 84 },
      { name: "Hugging Face", level: 88 },
      { name: "Vector DBs (pgvector, Qdrant)", level: 90 },
      { name: "Evals & guardrails", level: 84 },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    description:
      "Robust APIs, queues, schemas, and storage — designed for observability and scale.",
    accent: "magenta",
    skills: [
      { name: "PostgreSQL", level: 94 },
      { name: "Redis / Celery", level: 90 },
      { name: "Kafka / NATS", level: 80 },
      { name: "GraphQL", level: 78 },
      { name: "gRPC", level: 76 },
      { name: "OpenTelemetry", level: 82 },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    description:
      "Ship safely. Containers, IaC, CI/CD pipelines, and 99.9% uptime SLOs.",
    accent: "amber",
    skills: [
      { name: "Docker / Compose", level: 92 },
      { name: "Kubernetes", level: 80 },
      { name: "AWS (ECS, Lambda, RDS)", level: 86 },
      { name: "Terraform", level: 78 },
      { name: "GitHub Actions", level: 92 },
      { name: "Grafana / Loki", level: 84 },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  role: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  links: { label: string; href: string }[];
  accent: "violet" | "cyan" | "magenta" | "amber";
  preview: string;
};

export const projects: Project[] = [
  {
    slug: "atlas",
    title: "Atlas Agent",
    tagline: "Autonomous research agent for hedge funds",
    description:
      "A multi-agent research platform that ingests filings, news, and on-chain data, then composes investment memos with citations and structured signals. Built with LangGraph, Postgres + pgvector, and a streaming FastAPI gateway.",
    year: "2025",
    role: "Lead engineer",
    stack: ["Python", "FastAPI", "LangGraph", "pgvector", "Redis", "AWS"],
    metrics: [
      { label: "Memos / day", value: "2.4k" },
      { label: "Latency p95", value: "1.8s" },
      { label: "Hallucination rate", value: "0.6%" },
    ],
    links: [
      { label: "Case study", href: "#" },
      { label: "GitHub", href: "#" },
    ],
    accent: "violet",
    preview: "atlas",
  },
  {
    slug: "pulse",
    title: "Pulse Trading Bot",
    tagline: "On-chain market making + signal engine",
    description:
      "Low-latency market-making bot for DeFi venues. Reactive Python core, Rust hot-path for orderbook math, and a real-time risk dashboard. Survived 3 black-swan events without manual intervention.",
    year: "2024",
    role: "Founder / engineer",
    stack: ["Python", "Rust", "Redis", "Kafka", "Grafana", "Web3.py"],
    metrics: [
      { label: "Volume / mo", value: "$48M" },
      { label: "Sharpe", value: "3.1" },
      { label: "Uptime", value: "99.97%" },
    ],
    links: [
      { label: "Case study", href: "#" },
      { label: "Demo video", href: "#" },
    ],
    accent: "cyan",
    preview: "pulse",
  },
  {
    slug: "lumen",
    title: "Lumen Bot Suite",
    tagline: "Telegram bots powering 200k+ users",
    description:
      "Multi-tenant Telegram platform: support, payments, AI assistants, and CRM bridges. Built on aiogram + FastAPI, with Stripe and Tribute integrations and a no-code flow editor for ops.",
    year: "2024",
    role: "Tech lead",
    stack: ["aiogram", "FastAPI", "Postgres", "Stripe", "Docker", "GHA"],
    metrics: [
      { label: "Active users", value: "210k" },
      { label: "Msgs / day", value: "1.1M" },
      { label: "Conversion lift", value: "+38%" },
    ],
    links: [
      { label: "Live", href: "#" },
      { label: "Docs", href: "#" },
    ],
    accent: "magenta",
    preview: "lumen",
  },
  {
    slug: "forge",
    title: "Forge ETL",
    tagline: "Petabyte-scale data warehouse modernization",
    description:
      "Replaced a brittle Airflow + custom-Python stack with Dagster + dbt + Iceberg. Cut warehouse cost by 41% and brought freshness from hours to minutes for the company's revenue funnel.",
    year: "2023",
    role: "Staff consultant",
    stack: ["Dagster", "dbt", "Iceberg", "Snowflake", "Terraform", "AWS"],
    metrics: [
      { label: "Cost saved", value: "$640k/yr" },
      { label: "Freshness", value: "4 min" },
      { label: "Pipelines", value: "180+" },
    ],
    links: [{ label: "Case study", href: "#" }],
    accent: "amber",
    preview: "forge",
  },
  {
    slug: "kairos",
    title: "Kairos Tutor",
    tagline: "AI tutor used in 14 universities",
    description:
      "An adaptive AI tutor for CS courses I lectured. Personalized hints, code review, and Socratic dialogues. Built with OpenAI, vLLM fallbacks, and a custom evals harness tied to course outcomes.",
    year: "2023",
    role: "Creator",
    stack: ["Python", "Next.js", "OpenAI", "pgvector", "Posthog"],
    metrics: [
      { label: "Universities", value: "14" },
      { label: "Pass rate lift", value: "+22%" },
      { label: "NPS", value: "78" },
    ],
    links: [
      { label: "Talk", href: "#" },
      { label: "Paper", href: "#" },
    ],
    accent: "violet",
    preview: "kairos",
  },
  {
    slug: "echo",
    title: "Echo Voice API",
    tagline: "Realtime voice agents for SaaS",
    description:
      "Production wrapper around realtime LLM voice models with SIP, browser, and Twilio adapters. Handles barge-in, function calls, and structured outputs at sub-300ms first-token latency.",
    year: "2025",
    role: "Lead engineer",
    stack: ["Python", "FastAPI", "WebRTC", "OpenAI Realtime", "Twilio"],
    metrics: [
      { label: "First token", value: "280 ms" },
      { label: "Concurrency", value: "8k" },
      { label: "WER", value: "3.2%" },
    ],
    links: [
      { label: "Docs", href: "#" },
      { label: "Demo", href: "#" },
    ],
    accent: "cyan",
    preview: "echo",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    company: "Independent",
    role: "AI Engineer · Founder",
    period: "2024 — Present",
    location: "Remote",
    summary:
      "Building agentic products and elite backend systems for funds, SaaS, and B2C startups.",
    highlights: [
      "Shipped Atlas Agent — multi-agent research platform for hedge funds.",
      "Designed Pulse, an on-chain market-making engine processing $48M/mo in volume.",
      "Advised 6 startups on AI architecture and evals, with two acquisitions in the cohort.",
    ],
  },
  {
    company: "State Technical University",
    role: "Senior Lecturer — Software Engineering",
    period: "2021 — Present",
    location: "Hybrid",
    summary:
      "Designing and teaching practice-first curricula in Python, distributed systems, and applied AI.",
    highlights: [
      "Authored the AI Engineering track now taken by 600+ students per cohort.",
      "Mentored 1,200+ students, with grads at OpenAI, Stripe, JetBrains, and DeepMind.",
      "Built Kairos Tutor, an AI tutor adopted across 14 universities.",
    ],
  },
  {
    company: "Lumen Labs",
    role: "Tech Lead — Backend & Bots",
    period: "2022 — 2024",
    location: "Remote",
    summary:
      "Led the team that built a multi-tenant Telegram platform reaching 200k+ users.",
    highlights: [
      "Architected the aiogram + FastAPI core with Stripe and Tribute integrations.",
      "Drove a +38% conversion lift through funnel-aware AI flows.",
      "Owned hiring, mentoring, and on-call rotations for a team of 6 engineers.",
    ],
  },
  {
    company: "Northwind Data",
    role: "Senior Python Engineer",
    period: "2019 — 2022",
    location: "Hybrid",
    summary:
      "Backend, data platform, and ML infra for a B2B logistics analytics company.",
    highlights: [
      "Cut warehouse cost by 41% via a Dagster + dbt + Iceberg migration.",
      "Built the FastAPI gateway powering 12 client dashboards.",
      "Established the eng standards (typing, tests, code review) the team still uses.",
    ],
  },
  {
    company: "Freelance",
    role: "Python Developer",
    period: "2017 — 2019",
    location: "Remote",
    summary:
      "Custom Python backends, scrapers, and automation for SMBs across EU and US.",
    highlights: [
      "Delivered 30+ projects with a 100% on-time, on-budget record.",
      "Specialized in scraping, automation, and Telegram bots before they were cool.",
    ],
  },
];

export type Service = {
  title: string;
  description: string;
  bullets: string[];
  icon: string;
  accent: "violet" | "cyan" | "magenta" | "amber";
};

export const services: Service[] = [
  {
    title: "Backend Engineering",
    description:
      "Production-grade Python backends: FastAPI/Django, Postgres, Redis, queues, observability — built to last and scale.",
    bullets: [
      "API design (REST, GraphQL, gRPC)",
      "Auth, billing, multi-tenancy",
      "Performance, caching, queues",
    ],
    icon: "server",
    accent: "violet",
  },
  {
    title: "AI Integrations",
    description:
      "Practical AI features for real products: RAG, copilots, agents, evals, and guardrails — measured by business metrics.",
    bullets: [
      "RAG over your docs / data",
      "Agentic workflows with tools",
      "Evals, traces, and feedback loops",
    ],
    icon: "sparkles",
    accent: "cyan",
  },
  {
    title: "Telegram Bots",
    description:
      "Bots that drive real revenue: payments, support, AI assistants, CRM bridges, and no-code flows for ops teams.",
    bullets: [
      "aiogram + FastAPI architecture",
      "Stripe / Tribute payments",
      "Multi-tenant + analytics",
    ],
    icon: "bot",
    accent: "magenta",
  },
  {
    title: "APIs & SDKs",
    description:
      "Beautiful, well-typed APIs and SDKs that other devs love to use — with docs, examples, and CI you can trust.",
    bullets: [
      "OpenAPI-first design",
      "Typed Python / TS SDKs",
      "Versioning + deprecation strategy",
    ],
    icon: "code",
    accent: "amber",
  },
  {
    title: "Automation Systems",
    description:
      "Replace repetitive ops with reliable automation: scrapers, ETLs, workflow engines, and human-in-the-loop pipelines.",
    bullets: [
      "Web scraping at scale",
      "Workflow orchestration",
      "Human-in-the-loop review",
    ],
    icon: "workflow",
    accent: "violet",
  },
  {
    title: "AI Consulting",
    description:
      "From feasibility studies to architecture reviews to hands-on prototypes — bring in a senior set of eyes.",
    bullets: [
      "Architecture reviews",
      "Prototypes in 2–4 weeks",
      "Team upskilling + workshops",
    ],
    icon: "compass",
    accent: "cyan",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Alex shipped a production AI agent in three weeks that another vendor couldn't deliver in nine months. Calm, senior, and ridiculously good with Python.",
    author: "Marta Iversen",
    role: "CTO",
    company: "Northstar Capital",
  },
  {
    quote:
      "He doesn't just write code — he designs systems. Our Telegram platform went from a duct-taped MVP to 200k users with the same backend.",
    author: "Daniyar K.",
    role: "Founder",
    company: "Lumen Labs",
  },
  {
    quote:
      "The clearest technical communicator I've worked with. He turned our messy ML stack into a textbook example of what production AI should look like.",
    author: "Priya R.",
    role: "VP Engineering",
    company: "Forge Data",
  },
  {
    quote:
      "I took his AI Engineering course and got an offer at OpenAI a year later. The way he teaches is the way the field actually works.",
    author: "Jonas M.",
    role: "ML Engineer",
    company: "OpenAI",
  },
  {
    quote:
      "Atlas Agent paid for itself in the first month. Alex understands research workflows better than most quants I know.",
    author: "Erik Lindqvist",
    role: "PM",
    company: "Helios Fund",
  },
  {
    quote:
      "Senior in every dimension — code, architecture, product sense, and writing. I'd hire him for anything Python-shaped.",
    author: "Sara T.",
    role: "Head of Platform",
    company: "Tribute",
  },
];
