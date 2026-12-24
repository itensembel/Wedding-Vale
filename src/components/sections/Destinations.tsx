"use client";

import { useRef } from "react";
import Image from "next/image";
import { destinations } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { gsap, useGsap } from "@/lib/gsap";
import { ArrowIcon } from "@/components/ui/icons";
import styles from "./Destinations.module.css";

export function Destinations() {
  const root = useRef<HTMLElement>(null);

  useGsap(({ reduced }) => {
    if (reduced) return;
    const q = gsap.utils.selector(root);
    q("[data-window]").forEach((win) => {
      gsap.fromTo(
        win.querySelector("img"),
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: win, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
  }, root);

  return (
    <section id="destinations" ref={root} className={`section ${styles.destinations}`} data-formation="4" data-tone="light" aria-labelledby="dest-title">
      <div className="wrap">
        <div className={styles.head}>
          <p className="eyebrow">Destination weddings</p>
          <h2 id="dest-title" className="h-section">
            Palaces, beaches <em>&amp; the hills.</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {destinations.map((d, i) => (
            <a
              key={d.id}
              className={styles.card}
              href={whatsappLink(`Namaste WeddingVale! We're dreaming of a ${d.title.toLowerCase()} wedding. Can we talk?`)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: i === 1 ? "clamp(0px, 6vw, 90px)" : undefined }}
            >
              <div className={styles.window} data-window>
                <Image src={d.image.src} alt={d.image.alt} fill sizes="(max-width: 900px) 92vw, 30vw" />
              </div>
              <div className={styles.body}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <ul>
                  {d.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className={styles.more}>
                  Plan this wedding <ArrowIcon width={18} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className={styles.guides}>
          Read our guides:{" "}
          <a href="/destination-weddings">destination weddings in India</a>, <a href="/destination-weddings/palace">palace weddings</a>,{" "}
          <a href="/destination-weddings/beach">beach weddings</a> and <a href="/destination-weddings/hill-station">hill station weddings</a>.
        </p>
      </div>
    </section>
  );
}
