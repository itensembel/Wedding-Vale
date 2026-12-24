import { ArrowIcon } from "@/components/ui/icons";
import styles from "./LinkCards.module.css";

export function LinkCards({ items }: { items: readonly { path: string; name: string; text: string }[] }) {
  return (
    <ul className={styles.cards}>
      {items.map((item) => (
        <li key={item.path}>
          <a href={`/${item.path}`}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <ArrowIcon width={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}
