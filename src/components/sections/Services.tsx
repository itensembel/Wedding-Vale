import { serviceTileLinks } from "@/content/pages";
import { services } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ServiceGlyph, WhatsAppIcon } from "@/components/ui/icons";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section id="services" className={`section ${styles.services}`} data-formation="4" data-tone="light" aria-labelledby="services-title">
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Everything, in one place</p>
            <h2 id="services-title" className="h-section">
              Every detail, <em>taken care of.</em>
            </h2>
          </div>
          <p className="lede">
            Twelve things families usually juggle with twelve different vendors. With WeddingVale, it is one team, one
            plan and one phone number.
          </p>
        </div>

        <ul className={styles.grid}>
          {services.map((s, i) => (
            <li key={s.title} className={styles.tile}>
              <span className={styles.icon}>
                <ServiceGlyph name={s.icon} />
              </span>
              <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
              <h3>
                <a href={serviceTileLinks[s.icon]}>{s.title}</a>
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.cta}>
          <p>
            Need only a few of these? <span className="script">That works too.</span>
          </p>
          <a className="btn" href={whatsappLink("Namaste WeddingVale! I'd like to ask about a few of your services.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Ask about a service
          </a>
        </div>
      </div>
    </section>
  );
}
