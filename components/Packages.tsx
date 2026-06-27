import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/Section";

const packages = [
  {
    name: "Research Paper Support",
    tagline: "Take an idea to a complete, submission-ready paper.",
    includes: [
      "Topic selection",
      "Methodology design",
      "Implementation guidance",
      "Result analysis",
      "Manuscript preparation",
      "Presentation support",
    ],
    featured: false,
  },
  {
    name: "Journal Publication Support",
    tagline: "Refine and prepare your manuscript for journals.",
    includes: [
      "Journal selection guidance",
      "Manuscript formatting",
      "Technical refinement",
      "Reviewer response assistance",
      "Submission support",
    ],
    featured: true,
  },
  {
    name: "PhD Research Package",
    tagline: "Comprehensive support across the doctoral journey.",
    includes: [
      "SCI / SCIE guidance",
      "Scopus paper support",
      "Conference paper support",
      "Thesis support",
      "PPT & viva preparation",
      "Implementation assistance",
    ],
    featured: false,
  },
  {
    name: "Academic Project Package",
    tagline: "A standout final project, fully delivered.",
    includes: [
      "Project idea finalization",
      "Code implementation",
      "Report writing",
      "PPT preparation",
      "Demo support",
    ],
    featured: false,
  },
];

export function Packages() {
  return (
    <section id="packages" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Packages"
          title="Support tailored to your goal"
          description="Choose a starting point — every engagement is scoped to your specific requirement. Request details for a personalised plan."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i}>
              <div
                className={`group flex h-full flex-col rounded-2xl border p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft ${
                  pkg.featured
                    ? "border-green-dark/30 bg-green-dark text-cream"
                    : "border-beige bg-cream"
                }`}
              >
                {pkg.featured && (
                  <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-cream/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream">
                    <BadgeCheck className="h-3.5 w-3.5" /> Popular
                  </span>
                )}
                <h3
                  className={`font-display text-lg font-semibold ${
                    pkg.featured ? "text-cream" : "text-green-dark"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    pkg.featured ? "text-cream/80" : "text-muted"
                  }`}
                >
                  {pkg.tagline}
                </p>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-sm ${
                        pkg.featured ? "text-cream/90" : "text-ink/80"
                      }`}
                    >
                      <BadgeCheck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          pkg.featured ? "text-green-soft" : "text-green"
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-6 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    pkg.featured
                      ? "bg-cream text-green-dark hover:bg-background"
                      : "bg-green-dark text-cream hover:bg-green"
                  }`}
                >
                  Request Details
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8" delay={1}>
          <p className="text-center text-xs text-muted">
            CodeVriksh provides ethical research consulting and academic
            implementation support. We do not sell authorship or guarantee
            publication acceptance.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
