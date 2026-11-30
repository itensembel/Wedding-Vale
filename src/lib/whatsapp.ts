import { site } from "./site";

export function whatsappLink(message: string = site.greeting): string {
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const phoneLink = `tel:+${site.phoneE164}`;
