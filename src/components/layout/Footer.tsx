import { BrandLogo } from "@/components/festive/BrandLogo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contentPages } from "@/content/pages";
import { nav, navHref, newYear, site } from "@/lib/site";
import { phones, whatsappLink } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

const servicesNav = contentPages.filter((p) => p.path.startsWith("services/"));
const companyNav = [
  ...["services", "wedding-planner-delhi-ncr", "destination-weddings", "destination-weddings/palace", "destination-weddings/beach", "destination-weddings/hill-station", "packages", "about", "faq"].flatMap(
    (path) => contentPages.find((p) => p.path === path) ?? [],
  ),
  { path: "contact", name: "Contact" },
];

export function Footer({ onHome = true }: { onHome?: boolean }) {
  return (
    <footer className={`${styles.footer} tone-dark`} data-tone="dark" data-petals-end>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <BrandLogo alt="WeddingVale monogram" width={96} height={101} />
            <p className="script">{site.tagline}</p>
            <SocialLinks />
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
            {phones.map((p) => (
              <a key={p.href} href={p.href} className="link-draw">
                {p.display}
              </a>
            ))}
            <a href={navHref("#contact", onHome)} className="link-draw">
              Plan your wedding
            </a>
          </div>
        </div>

        <div className={styles.directory}>
          <nav aria-label="Wedding services">
            <h3>Wedding services</h3>
            <ul>
              {servicesNav.map((p) => (
                <li key={p.path}>
                  <a href={`/${p.path}`}>{p.name}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Plan with us">
            <h3>Plan with us</h3>
            <ul>
              {companyNav.map((p) => (
                <li key={p.path}>
                  <a href={`/${p.path}`}>{p.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className={styles.word} aria-hidden="true">
          Wedding<em>Vale</em>
        </p>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          {newYear.show && <p className={`script ${styles.wish}`}>Happy New Year {newYear.year}</p>}
          <a href="#top" className="link-draw">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
