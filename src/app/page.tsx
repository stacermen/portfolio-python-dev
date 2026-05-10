import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Cursor } from "@/components/effects/cursor";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { site } from "@/lib/site";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.longBio,
    url: "https://alexkovac.dev",
    email: site.email,
    sameAs: [
      site.social.github,
      site.social.linkedin,
      site.social.twitter,
      site.social.telegram,
    ],
    knowsAbout: [
      "Python",
      "FastAPI",
      "AI Engineering",
      "LangGraph",
      "OpenAI",
      "Backend Development",
      "Telegram Bots",
      "Automation",
    ],
  };

  return (
    <main className="relative">
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </main>
  );
}
