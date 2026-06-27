"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_55%_at_50%_30%,black,transparent)]" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-green-soft/30 blur-3xl animate-float" />
        <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-beige/60 blur-3xl animate-float-slow" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <motion.span
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 rounded-full border border-beige bg-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-green"
        >
          <Sparkles className="h-3.5 w-3.5" />
          CodeVriksh Research &amp; Technology Consulting
        </motion.span>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-green-dark sm:text-5xl lg:text-6xl"
        >
          Research, Innovation &amp; <span className="text-gradient">Technology Consulting</span> for Academic Excellence
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          End-to-end support for research publications, PhD implementations,
          final-year projects, thesis development, and custom software
          solutions.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#services"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-green-dark px-6 py-3.5 text-sm font-semibold text-cream shadow-soft transition-all hover:-translate-y-0.5 hover:bg-green"
          >
            Explore Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-green-dark/20 bg-cream px-6 py-3.5 text-sm font-semibold text-green-dark transition-all hover:-translate-y-0.5 hover:border-green-dark/40"
          >
            Book Consultation
          </a>
        </motion.div>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-7 font-display text-sm italic text-brown"
        >
          &ldquo;From Idea to Indexed Impact&rdquo;
        </motion.p>
      </div>
    </section>
  );
}
