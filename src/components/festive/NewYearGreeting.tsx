import { newYear } from "@/lib/site";
import styles from "./NewYearGreeting.module.css";

/** Gold lettering under the hero rings. */
export function NewYearGreeting() {
  return (
    <p className={styles.greeting} data-fade data-greeting>
      <span className={`script ${styles.wish}`}>Happy New Year</span>{" "}
      <span className={styles.year}>{newYear.year}</span>
    </p>
  );
}
