import type { Metadata } from "next";
import { Experience } from "@/components/providers/Experience";
import { Fireworks } from "@/components/festive/Fireworks";
import { Curtain } from "@/components/layout/Curtain";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Rituals } from "@/components/sections/Rituals";
import { Pheras } from "@/components/sections/Pheras";
import { Services } from "@/components/sections/Services";
import { Invitation } from "@/components/sections/Invitation";
import { Destinations } from "@/components/sections/Destinations";
import { Gallery } from "@/components/sections/Gallery";
import { Packages } from "@/components/sections/Packages";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/content/pages";
import { abs, faqSchema, graph, organization, pageMeta, website } from "@/lib/seo";
import { newYear, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Wedding Planners in Delhi NCR & Destination | WeddingVale",
  description: site.description,
  path: "/",
});

const jsonLd = graph(
  organization,
  website,
  {
    "@type": "WebPage",
    "@id": `${abs("/")}#webpage`,
    url: abs("/"),
    name: "Wedding Planners in Delhi NCR & Destination | WeddingVale",
    description: site.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": website["@id"] },
    about: { "@id": organization["@id"] },
  },
  faqSchema(homeFaqs),
);

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Before the 3D world, so the fireworks open behind the rings. */}
      {newYear.show && <Fireworks />}
      <Experience />
      <Curtain />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Rituals />
        <Pheras />
        <Services />
        <Invitation />
        <Destinations />
        <Gallery />
        <Packages />
        <Journey />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <JsonLd data={jsonLd} />
    </>
  );
}
