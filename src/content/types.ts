export type Faq = { q: string; a: string };

export type ContentPage = {
  /** URL without the leading slash, e.g. "services/wedding-catering". */
  path: string;
  /** Short name for menus, breadcrumbs and link cards. */
  name: string;
  /** <title>, written in full, up to about 60 characters. */
  title: string;
  /** Meta description, up to about 155 characters. */
  description: string;
  eyebrow: string;
  /** The heading; the second part is set in gold italics. */
  h1: readonly [string, string];
  /** The direct answer to the search, in two or three sentences. */
  answer: string;
  image: { src: string; alt: string };
  includesTitle?: string;
  includes: readonly { title: string; text: string }[];
  sections: readonly { heading: string; body: readonly string[]; list?: readonly string[] }[];
  faqs: readonly Faq[];
  /** Paths of other content pages. */
  related: readonly string[];
  /** Blog slugs worth reading next; ones that are no longer published are skipped. */
  reading?: readonly string[];
  /** What the page sells, for Service structured data. */
  service?: string;
  /** Opening line of the WhatsApp message. */
  message: string;
};
