"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGsap } from "@/lib/gsap";
import styles from "./Invitation.module.css";

const features = [
  { title: "Gold-foil printed cards", text: "Rich textured paper, hand-finished foil and a wax seal." },
  { title: "Digital video invites", text: "Cinematic invites sized for WhatsApp and Instagram." },
  { title: "Your monogram & hashtag", text: "Designed once, then used on every card, sign and favour." },
];

export function Invitation() {
  const root = useRef<HTMLElement>(null);

  useGsap(({ reduced }) => {
    const q = gsap.utils.selector(root);
    const flap = q("[data-flap]");
    if (reduced) {
      gsap.set(flap, { rotateX: 180, zIndex: 1 });
      gsap.set(q("[data-card]"), { yPercent: -62 });
      gsap.set(q("[data-seal]"), { opacity: 0 });
      return;
    }
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
      })
      .to(q("[data-seal]"), { scale: 1.4, opacity: 0, duration: 0.12 })
      .to(flap, { rotateX: 180, duration: 0.3, ease: "power1.inOut" }, "<0.04")
      .set(flap, { zIndex: 1 }, ">-0.15")
      .to(q("[data-card]"), { yPercent: -62, duration: 0.35, ease: "power2.out" }, ">-0.05")
      .to(q("[data-card]"), { scale: 1.08, rotate: -2, duration: 0.2 }, ">-0.1")
      .to(q("[data-envelope]"), { y: 40, duration: 0.25 }, "<")
      .fromTo(q("[data-feature]"), { opacity: 0.25, x: -10 }, { opacity: 1, x: 0, stagger: 0.08, duration: 0.15 }, 0.1);
  }, root);

  return (
    <section ref={root} className={styles.invitation} data-formation="4" data-tone="blush" aria-labelledby="invite-title">
      <div className={styles.sticky}>
        <div className={`${styles.layout} wrap`}>
          <div className={styles.copy}>
            <p className="eyebrow">Invitations</p>
            <h2 id="invite-title" className="h-section">
              Cards your guests <em>keep forever.</em>
            </h2>
            <ul className={styles.features}>
              {features.map((f) => (
                <li key={f.title} data-feature>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.stage} aria-hidden="true">
            <div className={styles.envelope} data-envelope>
              <div className={styles.back} />
              <div className={styles.card} data-card>
                <Image src="/brand/logo-gold.webp" alt="" width={70} height={74} className={styles.mono} />
                <p className={styles.small}>Together with their families</p>
                <p className={`script ${styles.names}`}>Aanya &amp; Vihaan</p>
                <p className={styles.small}>invite you to their wedding</p>
                <span className={styles.rule} />
                <p className={styles.tag}>#AanyaWedsVihaan</p>
              </div>
              <div className={styles.pocket} />
              <div className={styles.flap} data-flap>
                <span className={styles.seal} data-seal>
                  WV
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
