import { Leaf, Mail, MessageCircle } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Workflow", href: "#workflow" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Research Publication Support",
  "PhD & Thesis Support",
  "Academic Projects",
  "Software Development",
];

const domainLinks = [
  "Artificial Intelligence",
  "Machine Learning",
  "Cyber Security",
  "Cloud Computing",
  "Data Science",
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-8 border-t border-beige bg-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-dark text-cream">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold text-green-dark">
                CodeVriksh
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              CodeVriksh Research &amp; Technology Consulting — From Idea to
              Indexed Impact. Ethical research support, academic implementation
              and modern software development.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="mailto:hello@codevriksh.com"
                className="grid h-10 w-10 place-items-center rounded-xl border border-beige bg-background text-green-dark transition-colors hover:bg-green-dark hover:text-cream"
                aria-label="Email CodeVriksh"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-beige bg-background text-green-dark transition-colors hover:bg-green-dark hover:text-cream"
                aria-label="WhatsApp CodeVriksh"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <FooterCol title="Quick Links">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Services">
            {serviceLinks.map((label) => (
              <li key={label}>
                <a href="#services" className="footer-link">
                  {label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Domains">
            {domainLinks.map((label) => (
              <li key={label}>
                <a href="#domains" className="footer-link">
                  {label}
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-beige pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted">
            © {year} CodeVriksh Research &amp; Technology Consulting. All rights
            reserved.
          </p>
          <p className="text-xs text-muted">
            Ethical research consulting · No guaranteed publication · No paid
            authorship
          </p>
        </div>
      </div>

      <style>{`
        .footer-link {
          font-size: 0.875rem;
          color: var(--color-muted);
          transition: color 0.2s;
        }
        .footer-link:hover { color: var(--color-green-dark); }
      `}</style>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-green-dark">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
