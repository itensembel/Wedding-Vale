import Image from "next/image";
import { nav, navHref, site } from "@/lib/site";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

export function Footer({ onHome = true }: { onHome?: boolean }) {
  return (
    <footer className={`${styles.footer} tone-dark`} data-tone="dark" data-petals-end>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Image src="/brand/logo-gold.webp" alt="WeddingVale monogram" width={96} height={101} />
            <p className="script">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className={styles.col}>
            <h3>Explore</h3>
            {nav.map((n) => (
              <a key={n.href} href={navHref(n.href, onHome)} className="link-draw">
                {n.label}
              </a>
            ))}
          </nav>
          <div className={styles.col}>
            <h3>Talk to us</h3>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-draw">
              WhatsApp
            </a>
            <a href={phoneLink} className="link-draw">
              {site.phoneDisplay}
            </a>
            <a href={navHref("#contact", onHome)} className="link-draw">
              Plan your wedding
            </a>
          </div>
        </div>

        <p className={styles.word} aria-hidden="true">
          Wedding<em>Vale</em>
        </p>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="#top" className="link-draw">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
