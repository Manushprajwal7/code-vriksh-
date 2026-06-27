import {
  FileCheck2,
  Handshake,
  Layers,
  MessagesSquare,
  Microscope,
  Rocket,
  Sprout,
  UserCheck,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/Section";

const reasons = [
  { icon: Microscope, title: "Research-first methodology" },
  { icon: Rocket, title: "Implementation-focused delivery" },
  { icon: UserCheck, title: "Domain expert support" },
  { icon: FileCheck2, title: "Clean documentation" },
  { icon: Layers, title: "Modern technology stack" },
  { icon: Handshake, title: "End-to-end mentorship" },
  { icon: Sprout, title: "Academic & industry relevance" },
  { icon: MessagesSquare, title: "Professional communication" },
];

export function WhyChoose() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Why CodeVriksh"
          title="Built for credible, lasting outcomes"
          description="The principles behind every project we take on."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i % 4}>
              <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-beige bg-cream p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-green/12 text-green-dark transition-colors group-hover:bg-green-dark group-hover:text-cream">
                  <reason.icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="font-display text-base font-semibold leading-snug text-green-dark">
                  {reason.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
