import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import { cldImage, cldSrcSet, formatDate, getPost, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PostCard } from "@/components/blog/PostCard";
import styles from "@/components/blog/Blog.module.css";

export const revalidate = 60;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: `Post not found | ${site.name}` };
  const image = cldImage(post.cover.url, 1200);
  return {
    title: `${post.title} | ${site.name}`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: image, alt: post.cover.alt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [image] },
  };
}

/** Links to other sites open in a new tab; the blog never renders raw HTML. */
const markdown: Components = {
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href) && !href.includes("weddingvale.in");
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <a href={href}>{children}</a>
    );
  },
  img: ({ src, alt }) => (typeof src === "string" ? <img src={cldImage(src, 1400)} alt={alt ?? ""} loading="lazy" /> : null),
  h1: ({ children }) => <h2>{children}</h2>,
};

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const more = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: cldImage(post.cover.url, 1200),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <article className={styles.post}>
        <header className={`${styles.postHead} wrap`}>
          <a href="/blog" className={styles.back}>
            <ArrowIcon width={18} /> All posts
          </a>
          <time dateTime={post.publishedAt} className={styles.date}>
            {formatDate(post.publishedAt)}
          </time>
          <h1 className={styles.postTitle}>{post.title}</h1>
          <p className={styles.postExcerpt}>{post.excerpt}</p>
        </header>

        <figure className={`${styles.cover} wrap`}>
          <img
            src={cldImage(post.cover.url, 1600)}
            srcSet={cldSrcSet(post.cover.url, [640, 960, 1280, 1600, 2200], post.cover.width)}
            sizes="(max-width: 1240px) 92vw, 1240px"
            width={post.cover.width}
            height={post.cover.height}
            alt={post.cover.alt}
            fetchPriority="high"
            style={{ "--ar": post.cover.width / post.cover.height } as React.CSSProperties}
          />
        </figure>

        <div className={`${styles.prose} wrap`}>
          <ReactMarkdown components={markdown}>{post.content}</ReactMarkdown>
        </div>

        <aside className={`${styles.cta} wrap`}>
          <p className="script">Planning your wedding?</p>
          <p>Share your date and city, and we will reply with ideas today.</p>
          <a className="btn btn--gold" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </aside>
      </article>

      {more.length > 0 && (
        <section className={`${styles.more} wrap`} aria-labelledby="more-title">
          <h2 id="more-title" className={styles.moreTitle}>
            More from the <em>blog</em>
          </h2>
          <div className={styles.grid}>
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
    </>
  );
}
