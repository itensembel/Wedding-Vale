import { packages } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import styles from "./Packages.module.css";

export function Packages() {
  return (
    <section id="packages" className={`section ${styles.packages}`} data-formation="4" data-tone="light" aria-labelledby="packages-title">
      <div className="wrap">
        <div className={styles.head}>
          <p className="eyebrow">For every family size &amp; budget</p>
          <h2 id="packages-title" className="h-section">
            Celebration <em>packages.</em>
          </h2>
          <p className="lede">Pick a starting point. Every package is shaped around your rituals, your guest list and one clear budget.</p>
        </div>

        <div className={styles.grid}>
          {packages.map((p) => (
            <article key={p.id} className={styles.card} data-featured={p.id === "royal"}>
              {p.id === "royal" && <span className={styles.badge}>Destination ready</span>}
              <h3>{p.title}</h3>
              <p className={styles.guests}>{p.guests}</p>
              <p className={styles.text}>{p.text}</p>
              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <a
                className={`btn ${p.id === "royal" ? "btn--gold" : "btn--ghost"}`}
                href={whatsappLink(`Namaste WeddingVale! Please share details of the ${p.title} package.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> Ask about {p.title}
              </a>
            </article>
          ))}
        </div>

        <div className={styles.promises}>
          <p>
            <strong>Clear budget, no hidden cost.</strong> One honest plan, shared before we begin.
          </p>
          <p>
            <strong>Every ritual, right on time.</strong> One team handles the full wedding, start to finish.
          </p>
        </div>
      </div>
    </section>
  );
}
