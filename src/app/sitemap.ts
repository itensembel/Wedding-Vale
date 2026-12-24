import type { MetadataRoute } from "next";
import { contentPages } from "@/content/pages";
import { cldImage, getPosts } from "@/lib/blog";
import { abs } from "@/lib/seo";

export const revalidate = 3600;

/** Change this when the text in src/content or the home page changes. */
const CONTENT_UPDATED = "2026-12-24";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const latestPost = posts.map((p) => p.updatedAt).sort().at(-1);
  return [
    { url: abs("/"), lastModified: CONTENT_UPDATED, images: [abs("/images/stage-florals.webp")] },
    ...contentPages.map((p) => ({ url: abs(p.path), lastModified: CONTENT_UPDATED, images: [abs(p.image.src)] })),
    { url: abs("/contact"), lastModified: CONTENT_UPDATED },
    { url: abs("/blog"), lastModified: latestPost ?? CONTENT_UPDATED },
    ...posts.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: p.updatedAt, images: [cldImage(p.cover.url, 1200)] })),
  ];
}
