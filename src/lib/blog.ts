/**
 * Blog posts are written in the admin portal (admin.weddingvale.in) and stored on Cloudinary.
 * This site reads them from the admin's public API and caches them for a minute.
 */

export type BlogCover = { url: string; publicId: string; width: number; height: number; alt: string };

export type BlogSummary = {
  slug: string;
  title: string;
  excerpt: string;
  cover: BlogCover;
  publishedAt: string;
  updatedAt: string;
};

export type BlogPost = BlogSummary & { content: string };

const API = (process.env.BLOG_API_URL || "https://admin.weddingvale.in").replace(/\/+$/, "");
const cacheOpts = { next: { revalidate: 60, tags: ["blog"] } };

export async function getPosts(): Promise<BlogSummary[]> {
  try {
    const res = await fetch(`${API}/api/public/posts`, cacheOpts);
    if (!res.ok) return [];
    const data = (await res.json()) as { posts?: BlogSummary[] };
    return data.posts ?? [];
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const res = await fetch(`${API}/api/public/posts/${slug}`, cacheOpts);
    if (!res.ok) return null;
    const data = (await res.json()) as { post?: BlogPost };
    return data.post ?? null;
  } catch {
    return null;
  }
}

/** Resizes a Cloudinary image without cropping (c_limit keeps the whole picture). */
export function cldImage(url: string, width: number): string {
  if (!url.startsWith("https://res.cloudinary.com/")) return url;
  return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

/** srcset that never claims a width larger than the original upload. */
export function cldSrcSet(url: string, widths: number[], original: number): string {
  const list = widths.filter((w) => w < original);
  list.push(Math.min(original, Math.max(...widths)));
  return list.map((w) => `${cldImage(url, w)} ${w}w`).join(", ");
}

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
