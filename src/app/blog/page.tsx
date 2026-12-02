import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import { PostCard } from "@/components/blog/PostCard";
import styles from "@/components/blog/Blog.module.css";

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Blog | ${site.name}`,
  description: "Wedding ideas, real celebrations, décor and planning advice from the WeddingVale team.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${site.name}`,
    description: "Wedding ideas, real celebrations, décor and planning advice from the WeddingVale team.",
    url: "/blog",
    type: "website",
  },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <header className={`${styles.intro} wrap`}>
        <p className="eyebrow">The WeddingVale Blog</p>
        <h1 className={styles.introTitle}>
          Stories, ideas &amp; <em>real weddings</em>
        </h1>
        <p className="lede">
          Décor we love, rituals explained, budgets made simple and celebrations we have had the joy of planning.
        </p>
      </header>

      <section className={`${styles.listing} wrap`} aria-label="Blog posts">
        {posts.length === 0 ? (
          <div className={styles.empty}>
            <p className="script">Coming soon</p>
            <p>Our first stories are on their way. Until then, tell us about your wedding.</p>
            <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        ) : (
          <>
            <PostCard post={featured} featured />
            {rest.length > 0 && (
              <div className={styles.grid}>
                {rest.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
