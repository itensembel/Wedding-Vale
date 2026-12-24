import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import { abs, breadcrumbs, graph, organization, pageMeta, publisher, website } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/blog/PostCard";
import styles from "@/components/blog/Blog.module.css";

export const revalidate = 60;

const title = "Wedding Planning Blog: Ideas, Décor & Budget | WeddingVale";
const description =
  "Wedding planning tips for Delhi families: venues, haldi and mehndi décor, sangeet, photography, budgets and destination weddings, from the WeddingVale team.";

export const metadata: Metadata = pageMeta({ title, description, path: "/blog" });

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
      <JsonLd
        data={graph(
          organization,
          website,
          {
            "@type": "Blog",
            "@id": `${abs("/blog")}#blog`,
            url: abs("/blog"),
            name: title,
            description,
            publisher,
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.publishedAt })),
          },
          breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
        )}
      />
    </>
  );
}
