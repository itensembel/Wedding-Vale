import { contentPages, homeFaqs } from "@/content/pages";
import { getPosts } from "@/lib/blog";
import { abs } from "@/lib/seo";
import { packages, site, socials } from "@/lib/site";

export const revalidate = 3600;

/** A plain-text summary of the business and site for AI assistants. */
export async function GET() {
  const posts = await getPosts();
  const text = [
    `# ${site.name}`,
    `> ${site.description}`,
    `- Phone and WhatsApp: ${site.phoneDisplay}\n- Areas: Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad, Faridabad, and destination weddings across India\n- Experience: 500+ weddings; a unit of Ensembel Events (1,000+ events)\n${socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}`,
    `## Packages\n${packages.map((p) => `- ${p.title}: ${p.guests}. ${p.points.join(", ")}.`).join("\n")}`,
    `## Pages\n${contentPages.map((p) => `- [${p.name}](${abs(p.path)}): ${p.description}`).join("\n")}\n- [Contact](${abs("/contact")}): Phone, WhatsApp and enquiry form.`,
    `## Common questions\n${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`,
    posts.length > 0 && `## Blog\n${posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)})`).join("\n")}`,
  ].filter(Boolean);
  return new Response(`${text.join("\n\n")}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
