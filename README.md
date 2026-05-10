# Alex Kovac — Portfolio

A modern, ultra-premium portfolio for a Python Developer / AI Engineer — built
to feel like a top-tier Silicon Valley engineering portfolio from 2026.

> **Stack:** Next.js 15 · React 19 · TypeScript · Tailwind v4 · Framer Motion ·
> Three.js / React Three Fiber · GSAP-quality micro-interactions ·
> shadcn-style primitives · lucide-react · Edge OG images.

![Hero](public/preview.png)

## Highlights

- **Cinematic hero** — fullscreen 3D scene (R3F + drei) with starfield, glass
  meshes, mouse parallax and a layered aurora/particle backdrop.
- **Animated typing intro** with Framer Motion stagger reveals.
- **Glassmorphism + neon accents** — subtle conic gradients, blurred glow,
  noise overlays, and a tasteful violet/cyan/magenta palette.
- **Custom cursor** with hover-state morph, **magnetic buttons**, and a
  **scroll progress bar**.
- **Mouse-follow spotlights** on all interactive cards.
- **Interactive skills** with a category sidebar, animated bars, and per-tab
  accent gradients.
- **Project case studies** with hover lift, inline mock previews, and a
  full-screen modal with metrics, stack, and CTAs.
- **Animated vertical timeline** with a scroll-driven progress line.
- **Services grid**, **testimonial carousel**, and an **advanced contact form**
  with budget select, success state, and direct-channel cards.
- **SEO** — Metadata API, JSON-LD `Person` schema, dynamic OG image, sitemap,
  robots.
- **Accessibility** — semantic landmarks, focus rings, `prefers-reduced-motion`
  support across all animations.
- **Mobile-first** responsive layout, dark by default.

## Tech stack

| Area              | Choice                                                       |
| ----------------- | ------------------------------------------------------------ |
| Framework         | Next.js 15 (App Router, Turbopack)                           |
| UI                | React 19, TypeScript                                         |
| Styling           | Tailwind v4 (with `@theme inline` tokens), custom utilities  |
| Animation         | Framer Motion (variants, scroll-driven, springs)             |
| 3D                | Three.js + `@react-three/fiber` + `@react-three/drei`        |
| Icons             | lucide-react + custom inline brand SVGs                      |
| Components        | shadcn-style primitives (Button, Card, Input, Textarea, …)   |
| Fonts             | Inter (sans) + Space Grotesk (display) + JetBrains Mono      |
| OG / SEO          | Next `ImageResponse` (edge), `MetadataRoute.Sitemap`/`Robots`|

## Project structure

```
portfolio/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx          # fonts, metadata, viewport, dark scheme
│  │  ├─ page.tsx            # composes all sections + JSON-LD
│  │  ├─ globals.css         # tokens, glass, gradients, keyframes
│  │  ├─ icon.svg            # favicon
│  │  ├─ opengraph-image.tsx # dynamic OG image (edge)
│  │  ├─ robots.ts
│  │  └─ sitemap.ts
│  ├─ components/
│  │  ├─ effects/            # cursor, particles, R3F canvas, magnetic, …
│  │  ├─ layout/             # navbar, footer
│  │  ├─ sections/           # hero, about, skills, projects, experience,
│  │  │                      # services, testimonials, contact
│  │  └─ ui/                 # button, card, badge, input, textarea, …
│  └─ lib/
│     ├─ data.ts             # projects, experience, services, testimonials
│     ├─ site.ts             # site config + nav
│     ├─ motion.ts           # shared easings + variants
│     ├─ utils.ts            # cn / clamp / lerp
│     └─ hooks/              # useMounted, useMouse, usePrefersReducedMotion
├─ public/                   # static assets
├─ next.config.ts
├─ tsconfig.json
└─ package.json
```

All editable content lives in [`src/lib/data.ts`](src/lib/data.ts) and
[`src/lib/site.ts`](src/lib/site.ts).

## Getting started

### Requirements

- Node.js **18.18+** (Node 20+ recommended)
- npm / pnpm / yarn / bun

### Install

```bash
git clone <this-repo>
cd portfolio
npm install
```

### Develop

```bash
npm run dev
```

Open <http://localhost:3000>.

### Lint & type-check

```bash
npm run lint
npx tsc --noEmit
```

### Production build

```bash
npm run build
npm run start
```

## Editing content

| What you want to change          | File                                        |
| -------------------------------- | ------------------------------------------- |
| Name, role, bio, social, nav     | `src/lib/site.ts`                           |
| Hero headline / typewriter words | `src/components/sections/hero.tsx`          |
| Stats counters                   | `src/lib/data.ts` → `stats`                 |
| Skills (groups + bars)           | `src/lib/data.ts` → `skillGroups`           |
| Projects (cards + modal)         | `src/lib/data.ts` → `projects`              |
| Experience timeline              | `src/lib/data.ts` → `experiences`           |
| Services grid                    | `src/lib/data.ts` → `services`              |
| Testimonials carousel            | `src/lib/data.ts` → `testimonials`          |
| Theme tokens / palette           | `src/app/globals.css` (CSS vars + `@theme`) |
| OG image design                  | `src/app/opengraph-image.tsx`               |

The `accent` field on projects and services accepts
`"violet" | "cyan" | "magenta" | "amber"` and drives the gradient + glow.

## Deploy on Vercel

This portfolio is optimized for Vercel.

1. Push the repo to GitHub.
2. Go to <https://vercel.com/new> and import the repo.
3. Framework preset: **Next.js**. No env vars required.
4. Click **Deploy**.

Or via the Vercel CLI:

```bash
npm i -g vercel
vercel        # follow the prompts
vercel --prod
```

The dynamic OG image route (`/opengraph-image`) uses the **edge runtime** —
this works out of the box on Vercel.

### Custom domain

In the Vercel dashboard → **Settings → Domains**, add your domain (e.g.
`alexkovac.dev`). Then update the `siteUrl` constant in
[`src/app/layout.tsx`](src/app/layout.tsx) and the `base` constants in
[`src/app/sitemap.ts`](src/app/sitemap.ts) and
[`src/app/robots.ts`](src/app/robots.ts).

## Performance

- Fonts loaded with `next/font` (`display: swap`) — zero CLS.
- The 3D canvas is loaded with `next/dynamic` and `ssr: false` so the rest of
  the page is fully static.
- All decorative animations honour `prefers-reduced-motion`.
- The R3F frameloop switches to `demand` when reduced motion is requested.

## License

MIT — make it yours.
