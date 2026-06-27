import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Domains } from "@/components/Domains";
import { Workflow } from "@/components/Workflow";
import { Packages } from "@/components/Packages";
import { WhyChoose } from "@/components/WhyChoose";
import { CtaBanner } from "@/components/CtaBanner";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollUtils } from "@/components/ScrollUtils";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CodeVriksh Research & Technology Consulting",
  description:
    "End-to-end research, innovation and technology consulting — research publication support, PhD implementation, thesis development, academic projects and custom software solutions.",
  slogan: "From Idea to Indexed Impact",
  url: "https://codevriksh.com",
  email: "hello@codevriksh.com",
  areaServed: "Worldwide",
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Cyber Security",
    "Cloud Computing",
    "Blockchain",
    "Data Science",
    "Computer Vision",
    "Natural Language Processing",
    "Internet of Things",
  ],
  openingHours: "Mo-Sa 09:00-17:00",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollUtils />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Domains />
        <Workflow />
        <Packages />
        <WhyChoose />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
