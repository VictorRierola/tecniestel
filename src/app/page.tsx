import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { Compare } from "@/components/home/Compare";
import { Contact } from "@/components/home/Contact";
import { Custom } from "@/components/home/Custom";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Sectors } from "@/components/home/Sectors";
import { Solutions } from "@/components/home/Solutions";
import { Technology } from "@/components/home/Technology";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  ...(site.contact.email && { email: site.contact.email }),
  ...(site.contact.phone && { telephone: site.contact.phone }),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <Technology />
      <Solutions />
      <Compare />
      <Sectors />
      <Process />
      <Custom />
      <About />
      <Contact />
    </>
  );
}
