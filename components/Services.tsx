import { BookOpenCheck, Code2, GraduationCap, Microscope } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/Section";

const services = [
  {
    icon: BookOpenCheck,
    title: "Research Publication Support",
    summary: "Ethical, end-to-end help preparing your work for submission.",
    points: [
      "Conference paper preparation",
      "Scopus journal manuscript support",
      "SCI / SCIE journal guidance",
      "Literature review",
      "Research methodology",
      "Result analysis",
      "Formatting & submission guidance",
      "Reviewer response support",
    ],
  },
  {
    icon: GraduationCap,
    title: "PhD & Thesis Support",
    summary: "Structured guidance across the doctoral journey.",
    points: [
      "Topic refinement",
      "Problem formulation",
      "Research gap analysis",
      "Implementation support",
      "Thesis writing support",
      "Synopsis preparation",
      "PPT & viva preparation",
    ],
  },
  {
    icon: Microscope,
    title: "Academic Projects",
    summary: "Strong, well-documented projects that stand out.",
    points: [
      "Final-year projects",
      "M.Tech projects",
      "PhD implementation",
      "IEEE-style project implementation",
      "Documentation",
      "Presentation support",
    ],
  },
  {
    icon: Code2,
    title: "Software Development",
    summary: "Custom technology built to research-grade standards.",
    points: [
      "Website development",
      "Web application development",
      "Research dashboards",
      "Automation tools",
      "Custom portals",
      "Technical documentation",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-40 [mask-image:radial-gradient(80%_50%_at_50%_40%,black,transparent)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Services"
          title="What we help you build"
          description="Four core practice areas, each delivered with a research-first, implementation-focused mindset."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i % 2}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-beige bg-cream p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <div
                  aria-hidden
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-soft/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0"
                />
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-green-dark text-cream shadow-soft">
                    <service.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-green-dark">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">{service.summary}</p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-ink/80"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
