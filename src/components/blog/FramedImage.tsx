import { cldImage, cldSrcSet, type BlogCover } from "@/lib/blog";
import styles from "./Blog.module.css";

/**
 * Shows the whole picture inside a fixed frame: never cropped or zoomed.
 * Empty space around it is filled by a soft, blurred copy of the same image.
 */
export function FramedImage({ cover, sizes, priority = false }: { cover: BlogCover; sizes: string; priority?: boolean }) {
  return (
    <div className={styles.frame}>
      <img className={styles.frameBlur} src={cldImage(cover.url, 60)} alt="" aria-hidden="true" />
      <img
        className={styles.frameImg}
        src={cldImage(cover.url, 900)}
        srcSet={cldSrcSet(cover.url, [480, 720, 900, 1200, 1600], cover.width)}
        sizes={sizes}
        width={cover.width}
        height={cover.height}
        alt={cover.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </div>
  );
}
