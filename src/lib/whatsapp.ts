import { site } from "./site";

export function whatsappLink(message: string = site.greeting): string {
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(message)}`;
}

/** Every number to call, the official one first. */
export const phones = [
  { display: site.phoneDisplay, href: `tel:+${site.phoneE164}` },
  { display: site.altPhoneDisplay, href: `tel:+${site.altPhoneE164}` },
] as const;
