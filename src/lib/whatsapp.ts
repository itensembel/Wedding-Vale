import { site } from "./site";

export function whatsappLink(message: string = site.greeting): string {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`;
}

/** Every number to call, the official one first. */
export const phones = [
  { display: site.phoneDisplay, href: `tel:+${site.phoneE164}` },
  { display: site.whatsappDisplay, href: `tel:+${site.whatsappE164}` },
] as const;
