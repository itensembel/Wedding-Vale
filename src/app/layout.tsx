import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";
import { Snowfall } from "@/components/festive/Snowfall";
import { christmas, launchEvent, site } from "@/lib/site";
import { LeadTracking } from "@/components/analytics/LeadTracking";
import { TagManagerBody, TagManagerHead } from "@/components/analytics/TagManager";
import { ogImage } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const vibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vibes",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Wedding Planners in Delhi NCR & Destination | WeddingVale",
  applicationName: site.name,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [ogImage],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#3e1520",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${vibes.variable} ${jost.variable}`}
      data-launch-banner={launchEvent.show ? "" : undefined}
    >
      <head>
        <TagManagerHead />
      </head>
      <body>
        <TagManagerBody />
        {children}
        <LeadTracking />
        {christmas.show && <Snowfall />}
      </body>
    </html>
  );
}
