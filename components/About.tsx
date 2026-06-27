import { Compass, FileText, Microscope, Rocket, Users } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/Section";

const pillars = [
  {
    icon: Microscope,
    title: "Research-oriented approach",
    text: "Every engagement begins with rigorous problem framing and a clear research direction.",
  },
  {
    icon: Compass,
    title: "Domain-specific mentoring",
    text: "Guidance from mentors who understand your field, its methods and its standards.",
  },
  {
    icon: Rocket,
    title: "Implementation-first methodology",
    text: "We prioritise working, reproducible implementations over theory alone.",
  },
  {
    icon: FileText,
    title: "Documentation & publication support",
    text: "Clear reports, manuscripts and presentation material that communicate your work.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Who We Are"
              title={<>A research &amp; technology consulting initiative</>}
              description="CodeVriksh helps students, scholars, faculty members and professionals transform ideas into technically strong academic and software outcomes."
            />

            <Reveal className="mt-8" delay={1}>
              <div className="flex flex-col gap-4 rounded-2xl border border-beige bg-cream p-6 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-dark text-cream">
                  <Users className="h-5 w-5" />
                </span>
                <p className="text-sm leading-relaxed text-muted">
                  We pair a research-first mindset with modern software
                  development expertise — so the work is not only well
                  documented, but genuinely built, tested and ready to present.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i}>
                <div className="group h-full rounded-2xl border border-beige bg-cream p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-green/12 text-green-dark transition-colors group-hover:bg-green group-hover:text-cream">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-green-dark">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
