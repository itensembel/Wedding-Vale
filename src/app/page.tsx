import { Experience } from "@/components/providers/Experience";
import { Snowmen } from "@/components/festive/Snowmen";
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
import { christmas, site, socials } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  slogan: site.tagline,
  telephone: site.phoneDisplay,
  sameAs: socials.map((s) => s.href),
  url: site.url,
  image: `${site.url}/images/stage-florals.webp`,
  areaServed: "IN",
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Before the 3D world, so the snowmen stand behind the rings. */}
      {christmas.show && <Snowmen />}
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
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
