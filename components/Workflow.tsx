"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./ui/Section";

const steps = [
  { title: "Consultation", text: "Understand your goals, timeline and expectations." },
  { title: "Requirement Analysis", text: "Define scope, deliverables and success criteria." },
  { title: "Topic Finalization", text: "Refine a focused, feasible research direction." },
  { title: "Literature Review", text: "Map prior work and identify the research gap." },
  { title: "Methodology Design", text: "Design a sound, defensible approach." },
  { title: "Implementation", text: "Build reproducible, well-structured code." },
  { title: "Result Analysis", text: "Evaluate, visualise and interpret outcomes." },
  { title: "Manuscript / Documentation", text: "Prepare clear reports and manuscripts." },
  { title: "Review & Refinement", text: "Iterate on feedback and strengthen the work." },
  { title: "Submission / Delivery Support", text: "Guidance through final submission or handover." },
];

export function Workflow() {
  return (
    <section id="workflow" className="relative py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Workflow"
          title="A clear, structured journey"
          description="A transparent ten-step process — so you always know exactly where your project stands."
        />

        <div className="relative mt-14">
          {/* vertical spine */}
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-green/40 via-green/30 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-6 md:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: [0.22, 1, 0.36, 1] as const }}
                  className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0 md:py-4"
                >
                  {/* node */}
                  <span
                    className="absolute left-4 top-1.5 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-beige bg-green-dark text-xs font-bold text-cream shadow-soft md:left-1/2"
                    aria-hidden
                  >
                    {i + 1}
                  </span>

                  <div
                    className={
                      isLeft
                        ? "md:col-start-1 md:pr-12 md:text-right"
                        : "md:col-start-2 md:pl-12"
                    }
                  >
                    <div className="group rounded-2xl border border-beige bg-cream p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                      <h3 className="font-display text-lg font-semibold text-green-dark">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
