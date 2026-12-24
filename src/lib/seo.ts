import type { Metadata } from "next";
import type { ContentPage, Faq } from "@/content/types";
import { site, socials } from "./site";

export const abs = (path = "") => `${site.url}${path && !path.startsWith("/") ? "/" : ""}${path}`;

export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "WeddingVale, wedding planners in Delhi NCR and across India" };

/** Title, description, canonical and share cards for one page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_IN", type: "website", images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

const areaServed = [
  ...["Delhi", "Noida", "Greater Noida", "Gurgaon", "Ghaziabad", "Faridabad"].map((name) => ({ "@type": "City", name })),
  { "@type": "Country", name: "India" },
];

/**
 * No postal address, prices or ratings here: none are published by the business yet.
 * Once there is a public office address, make this a LocalBusiness with `address`.
 */
export const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  alternateName: ["Wedding Vale", "WeddingVale Delhi"],
  url: abs("/"),
  logo: { "@type": "ImageObject", url: abs("/brand/logo-gold-256.png") },
  image: abs(ogImage.url),
  description: site.description,
  slogan: site.tagline,
  telephone: `+${site.phoneE164}`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${site.phoneE164}`,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
  parentOrganization: { "@type": "Organization", name: "Ensembel Events" },
  areaServed,
  knowsAbout: [
    "Indian weddings", "Destination weddings", "Wedding decoration", "Haldi and mehndi decoration",
    "Sangeet planning", "Wedding catering", "Wedding photography", "Baraat", "Wedding guest hospitality",
  ],
  sameAs: socials.map((s) => s.href),
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: abs("/"),
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

export const publisher = { "@id": ORG_ID };

export type Crumb = { name: string; path: string };

export const breadcrumbs = (crumbs: readonly Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});

export const faqSchema = (faqs: readonly Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export function contentPageSchema(page: ContentPage, crumbs: readonly Crumb[]) {
  const url = abs(page.path);
  return graph(
    organization,
    website,
    {
      "@type": page.path === "about" ? "AboutPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      about: page.service ? { "@id": `${url}#service` } : { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: abs(page.image.src) },
    },
    ...(page.service
      ? [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: page.service,
            serviceType: page.service,
            description: page.answer,
            url,
            image: abs(page.image.src),
            provider: { "@id": ORG_ID },
            areaServed,
          },
        ]
      : []),
    breadcrumbs(crumbs),
    faqSchema(page.faqs),
  );
}
