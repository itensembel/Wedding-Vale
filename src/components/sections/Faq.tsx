import { homeFaqs } from "@/content/pages";
import { FaqList } from "@/components/seo/FaqList";
import styles from "./Faq.module.css";

const areas = [
  { href: "/wedding-planner-delhi-ncr", label: "Wedding planner in Delhi NCR" },
  { href: "/destination-weddings/palace", label: "Palace weddings" },
  { href: "/destination-weddings/beach", label: "Beach weddings" },
  { href: "/destination-weddings/hill-station", label: "Hill station weddings" },
  { href: "/packages", label: "Packages & cost" },
  { href: "/faq", label: "All questions" },
];

export function Faq() {
  return (
    <section id="faq" className="section" data-formation="4" data-tone="light" aria-labelledby="home-faq-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.head}>
          <p className="eyebrow">Good to know</p>
          <h2 id="home-faq-title" className="h-section">
            Wedding planning, <em>explained simply.</em>
          </h2>
          <ul className={styles.links}>
            {areas.map((a) => (
              <li key={a.href}>
                <a href={a.href} className="tag">
                  {a.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <FaqList faqs={homeFaqs} />
      </div>
    </section>
  );
}
