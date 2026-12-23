import Image from "next/image";
import { christmas } from "@/lib/site";
import styles from "./BrandLogo.module.css";

type Props = {
  width: number;
  height: number;
  alt?: string;
  priority?: boolean;
};

/** The gold monogram, wearing a Santa cap while the Christmas theme is on. */
export function BrandLogo({ width, height, alt = "", priority }: Props) {
  return (
    <span className={styles.logo} data-logo>
      <Image src="/brand/logo-gold.webp" alt={alt} width={width} height={height} priority={priority} />
      {christmas.show && <SantaCap />}
    </span>
  );
}

function SantaCap() {
  return (
    <svg className={styles.cap} viewBox="0 0 100 76" aria-hidden="true">
      <path d="M14 56C18 28 36 7 58 7c19 0 31 14 33 36-7-9-13-13-19-13 5 8 8 17 8 26Z" fill="#d3202f" />
      <path d="M58 7c19 0 31 14 33 36-7-9-13-13-19-13C69 20 65 12 58 7Z" fill="#a51222" />
      <path d="M27 48c4-15 13-27 26-33" fill="none" stroke="#f0606b" strokeWidth="4" strokeLinecap="round" />
      <rect x="6" y="51" width="82" height="19" rx="9.5" fill="#fff" stroke="#e3d6d3" strokeWidth="1.5" />
      <circle cx="90" cy="47" r="8.5" fill="#fff" stroke="#e3d6d3" strokeWidth="1.5" />
    </svg>
  );
}
