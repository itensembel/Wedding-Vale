import Image from "next/image";
import { newYear } from "@/lib/site";
import styles from "./BrandLogo.module.css";

type Props = {
  width: number;
  height: number;
  alt?: string;
  priority?: boolean;
};

/** The gold monogram, with a sparkle while the New Year theme is on. */
export function BrandLogo({ width, height, alt = "", priority }: Props) {
  return (
    <span className={styles.logo} data-logo>
      <Image src="/brand/logo-gold.webp" alt={alt} width={width} height={height} priority={priority} />
      {newYear.show && <Sparkle />}
    </span>
  );
}

function Sparkle() {
  return (
    <svg className={styles.sparkle} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M44 8c3 27 9 33 36 36-27 3-33 9-36 36-3-27-9-33-36-36 27-3 33-9 36-36Z" fill="#d9a63c" />
      <path d="M44 24c2 14 6 18 20 20-14 2-18 6-20 20-2-14-6-18-20-20 14-2 18-6 20-20Z" fill="#fff0c2" />
      <path d="M82 66c1.500 11 4 13.500 15 15-11 1.500-13.500 4-15 15-1.500-11-4-13.500-15-15 11-1.500 13.500-4 15-15Z" fill="#d58a9c" />
    </svg>
  );
}
