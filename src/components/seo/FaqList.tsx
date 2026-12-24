import type { Faq } from "@/content/types";
import styles from "./FaqList.module.css";

/** Answers stay in the HTML while closed, so search engines and AI tools can read them. */
export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <div className={styles.list}>
      {faqs.map((f, i) => (
        <details key={f.q} className={styles.item} open={i === 0}>
          <summary>
            <h3>{f.q}</h3>
            <span aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
