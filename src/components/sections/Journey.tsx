"use client";

import { useRef } from "react";
import { journey } from "@/lib/site";
import { ScrollTrigger, useGsap } from "@/lib/gsap";
import styles from "./Journey.module.css";

export function Journey() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useGsap(({ reduced }) => {
    const el = list.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const apply = (p: number) => {
      el.style.setProperty("--p", String(p));
      steps.forEach((s, i) => (s.dataset.on = String(p >= i / (steps.length - 1) - 0.02)));
    };
    if (reduced) return apply(1);
    apply(0);
    ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 55%",
      scrub: true,
      onUpdate: (self) => apply(self.progress),
    });
  }, root);

  return (
    <section ref={root} className={`section ${styles.journey}`} data-formation="4" data-tone="blush" aria-labelledby="journey-title">
      <div className="wrap">
        <p className="eyebrow">Your planning journey</p>
        <h2 id="journey-title" className="h-section">
          From hello <em>to happily ever after.</em>
        </h2>

        <div ref={list} className={styles.track}>
          <svg className={styles.thread} viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 20 Q 62 0 125 20 T 250 20 T 375 20 T 500 20 T 625 20 T 750 20 T 875 20 T 1000 20" className={styles.base} />
            <path d="M0 20 Q 62 0 125 20 T 250 20 T 375 20 T 500 20 T 625 20 T 750 20 T 875 20 T 1000 20" pathLength={1} className={styles.gold} />
          </svg>
          <ol className={styles.steps}>
          {journey.map((s, i) => (
            <li key={s.title} data-step data-on={false}>
              <span className={styles.node}>
                <span>{i + 1}</span>
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
