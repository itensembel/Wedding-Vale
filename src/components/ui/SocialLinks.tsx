import type { ReactNode } from "react";
import { site, socials, type SocialId } from "@/lib/site";
import styles from "./SocialLinks.module.css";

const glyphs: Record<SocialId, ReactNode> = {
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </g>
  ),
  facebook: (
    <path d="M13.6 21.5v-8.2h2.8l.5-3.3h-3.3V7.9c0-1 .5-1.8 1.9-1.8H17V3.2c-.3 0-1.3-.2-2.4-.2-2.6 0-4.3 1.6-4.3 4.5V10H7.4v3.3h2.9v8.2h3.3Z" />
  ),
  linkedin: (
    <path d="M4 9h3.6v11.5H4V9Zm1.8-5.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM9.9 9h3.4v1.6c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.9V9Z" />
  ),
};

export function SocialLinks({ tabIndex }: { tabIndex?: number }) {
  return (
    <ul className={styles.list}>
      {socials.map((s) => (
        <li key={s.id}>
          <a
            className={styles.link}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${s.label}`}
            tabIndex={tabIndex}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {glyphs[s.id]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
