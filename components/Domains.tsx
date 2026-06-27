import {
  Binary,
  BrainCircuit,
  Boxes,
  Cloud,
  Cpu,
  Eye,
  Layers3,
  Languages,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/Section";

const domains = [
  { icon: BrainCircuit, label: "Artificial Intelligence" },
  { icon: Sparkles, label: "Machine Learning" },
  { icon: Layers3, label: "Deep Learning" },
  { icon: ShieldCheck, label: "Cyber Security" },
  { icon: Cloud, label: "Cloud Computing" },
  { icon: Boxes, label: "Blockchain" },
  { icon: Binary, label: "Ensemble Learning" },
  { icon: Network, label: "Data Science" },
  { icon: Eye, label: "Computer Vision" },
  { icon: Languages, label: "Natural Language Processing" },
  { icon: Cpu, label: "Internet of Things (IoT)" },
];

export function Domains() {
  return (
    <section id="domains" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Domains"
          title="Research domains we cover"
          description="Deep, hands-on expertise across the areas shaping modern academic and industry research."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {domains.map((domain, i) => (
            <Reveal key={domain.label} delay={i % 4}>
              <div className="group flex h-full items-center gap-3.5 rounded-2xl border border-beige bg-cream p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-green/40 hover:shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green/12 text-green-dark transition-colors group-hover:bg-green-dark group-hover:text-cream">
                  <domain.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold leading-tight text-green-dark">
                  {domain.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
