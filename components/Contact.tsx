"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { SectionHeader } from "./ui/Section";

const requirementTypes = [
  "Research Paper",
  "Journal Support",
  "PhD Support",
  "Final Year Project",
  "Software Development",
  "Website Development",
];

const EMAIL = "hello@codevriksh.com";
const WHATSAPP = "https://wa.me/910000000000";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Enquiry: ${data.get("requirement") ?? "General"} — ${data.get("name") ?? ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nRequirement: ${data.get("requirement")}\n\n${data.get("message")}`,
    );
    // Open the user's mail client as a no-backend fallback.
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-40 [mask-image:radial-gradient(80%_60%_at_50%_40%,black,transparent)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's discuss your research"
          description="Tell us what you're working on. We'll get back to you with a tailored plan."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Info column */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-beige bg-cream p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-green-dark">
                Consultation details
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green/12 text-green-dark">
                    <Clock className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">Working Hours</span>
                    <span className="text-muted">9:00 AM – 5:00 PM</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green/12 text-green-dark">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">Consultation Mode</span>
                    <span className="text-muted">Online / Offline</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green/12 text-green-dark">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">Email</span>
                    <a href={`mailto:${EMAIL}`} className="text-muted hover:text-green-dark">
                      {EMAIL}
                    </a>
                  </span>
                </li>
              </ul>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-green px-5 py-3 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-green-dark"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Form column */}
          <div className="rounded-2xl border border-beige bg-cream p-6 shadow-card sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-green/15 text-green-dark">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="font-display text-xl font-semibold text-green-dark">
                  Thank you!
                </h3>
                <p className="max-w-sm text-sm text-muted">
                  Your email client should have opened with your enquiry. If it
                  didn&apos;t, please write to us directly at{" "}
                  <a href={`mailto:${EMAIL}`} className="font-semibold text-green-dark">
                    {EMAIL}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-full border border-green-dark/20 px-5 py-2.5 text-sm font-semibold text-green-dark hover:border-green-dark/40"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="input"
                  />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="input"
                  />
                </Field>
                <Field label="Phone" htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="input"
                  />
                </Field>
                <Field label="Requirement Type" htmlFor="requirement">
                  <select id="requirement" name="requirement" required className="input" defaultValue="">
                    <option value="" disabled>
                      Select a requirement
                    </option>
                    {requirementTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Message" htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Briefly describe your project, domain and timeline…"
                      className="input resize-none"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-green-dark px-6 py-3.5 text-sm font-semibold text-cream shadow-soft transition-all hover:-translate-y-0.5 hover:bg-green sm:w-auto"
                  >
                    Submit Enquiry
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid var(--color-beige);
          background: var(--color-background);
          padding: 0.7rem 0.95rem;
          font-size: 0.875rem;
          color: var(--color-ink);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input::placeholder { color: var(--color-muted); opacity: 0.7; }
        .input:focus {
          border-color: var(--color-green);
          box-shadow: 0 0 0 3px rgba(107, 142, 90, 0.18);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
