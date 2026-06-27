import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const siteUrl = "https://codevriksh.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CodeVriksh — Research & Technology Consulting",
    template: "%s | CodeVriksh",
  },
  description:
    "CodeVriksh Research & Technology Consulting provides end-to-end support for research publications, PhD implementation, thesis development, academic projects and custom software solutions. From Idea to Indexed Impact.",
  keywords: [
    "research consulting",
    "publication support",
    "PhD implementation",
    "thesis support",
    "manuscript preparation",
    "journal selection guidance",
    "academic projects",
    "technology consulting",
  ],
  authors: [{ name: "CodeVriksh" }],
  openGraph: {
    title: "CodeVriksh — Research & Technology Consulting",
    description:
      "End-to-end research, innovation and technology consulting for academic excellence.",
    url: siteUrl,
    siteName: "CodeVriksh",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeVriksh — Research & Technology Consulting",
    description:
      "End-to-end research, innovation and technology consulting for academic excellence.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
