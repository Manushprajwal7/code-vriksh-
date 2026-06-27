import { GraduationCap, Layers, LifeBuoy, ScrollText } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const stats = [
  {
    icon: Layers,
    value: "11+",
    label: "Research Domains Covered",
    note: "AI, ML, Security, Cloud & more",
  },
  {
    icon: GraduationCap,
    value: "End-to-End",
    label: "Academic Project Support",
    note: "Idea to demo & documentation",
  },
  {
    icon: ScrollText,
    value: "Ethical",
    label: "Publication Guidance",
    note: "Preparation & submission support",
  },
  {
    icon: LifeBuoy,
    value: "1:1",
    label: "End-to-End Mentorship",
    note: "Domain experts at every step",
  },
];

export function Stats() {
  return (
    <section className="relative -mt-4 pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i}>
              <div className="group h-full rounded-2xl border border-beige bg-cream p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green/12 text-green-dark transition-colors group-hover:bg-green-dark group-hover:text-cream">
                  <stat.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-2xl font-semibold text-green-dark sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{stat.label}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{stat.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
