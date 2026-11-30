"use client";

import { useRef } from "react";
import Image from "next/image";
import { promises } from "@/lib/site";
import { gsap, useGsap } from "@/lib/gsap";
import styles from "./About.module.css";

const STATEMENT =
  "From the first ritual to the last farewell, one caring team plans every detail of your wedding. You stay with your family. We take care of everything else.";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGsap(({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q("[data-word]"),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 80%", end: "bottom 45%", scrub: true },
      },
    );
    gsap.fromTo(
      q("[data-arch] img"),
      { yPercent: -8, scale: 1.12 },
      {
        yPercent: 8,
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: q("[data-arch]")[0], start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }, root);

  return (
    <section ref={root} className={`section ${styles.promise}`} data-formation="1" data-tone="light" aria-labelledby="promise-title">
      <div className="wrap">
        <p className="eyebrow">About WeddingVale</p>
        <h2 id="promise-title" className="visually-hidden">
          One team for your complete wedding
        </h2>
        <p className={styles.statement} data-statement>
          {STATEMENT.split(" ").map((word, i) => (
            <span key={i} data-word>
              {word}{" "}
            </span>
          ))}
        </p>

        <div className={styles.grid}>
          <figure className={styles.arch} data-arch>
            <Image
              src="/images/candle-table.webp"
              alt="Candlelit dinner table styled with flowers and glassware"
              fill
              sizes="(max-width: 900px) 90vw, 36vw"
            />
          </figure>

          <div className={styles.side}>
            <h3 className={styles.sideTitle}>
              Why families <em>choose us</em>
            </h3>
            <ol className={styles.list}>
              {promises.map((p, i) => (
                <li key={p.title}>
                  <span className={styles.num}>0{i + 1}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={`script ${styles.sign}`}>with love, from our team</p>
          </div>
        </div>
      </div>
    </section>
  );
}
