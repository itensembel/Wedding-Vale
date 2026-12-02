import { formatDate, type BlogSummary } from "@/lib/blog";
import { ArrowIcon } from "@/components/ui/icons";
import { FramedImage } from "./FramedImage";
import styles from "./Blog.module.css";

export function PostCard({ post, featured = false }: { post: BlogSummary; featured?: boolean }) {
  return (
    <article className={styles.card} data-featured={featured}>
      <a href={`/blog/${post.slug}`} className={styles.cardLink}>
        <FramedImage
          cover={post.cover}
          priority={featured}
          sizes={featured ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"}
        />
        <div className={styles.cardBody}>
          <time dateTime={post.publishedAt} className={styles.date}>
            {formatDate(post.publishedAt)}
          </time>
          <h2 className={styles.cardTitle}>{post.title}</h2>
          <p className={styles.cardExcerpt}>{post.excerpt}</p>
          <span className={styles.readMore}>
            Read the story <ArrowIcon width={18} />
          </span>
        </div>
      </a>
    </article>
  );
}
