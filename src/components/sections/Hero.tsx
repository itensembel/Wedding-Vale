"use client";

import { useRef } from "react";
import { ceremonies, newYear } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { scene } from "@/lib/scene";
import { gsap, ScrollTrigger, useGsap } from "@/lib/gsap";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";
import { NewYearGreeting } from "@/components/festive/NewYearGreeting";
import styles from "./Hero.module.css";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(({ reduced }) => {
    const q = gsap.utils.selector(root);

    ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => (scene.heroProgress = self.progress),
    });

    if (reduced) return;

    gsap.set(q("[data-line] > span"), { yPercent: 110 });
    gsap.set(q("[data-fade]"), { opacity: 0, y: 18 });

    const play = () => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(q("[data-line] > span"), { yPercent: 0, duration: 1.5, stagger: 0.12 })
        .to(q("[data-fade]"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, "-=1.1");
    };

    if (window.__wvReady) play();
    else window.addEventListener("wv:ready", play, { once: true });

    gsap.to(q("[data-copy]"), {
      yPercent: -18,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
  }, root);

  const loop = [...ceremonies, ...ceremonies];

  return (
    <section id="top" ref={root} className={styles.hero} data-formation="0" data-tone="light" aria-labelledby="hero-title">
      <div className={`${styles.inner} wrap`}>
        <div className={styles.copy} data-copy>
          <p className="eyebrow" data-fade>
            Luxury wedding planners · Delhi NCR &amp; India
          </p>
          <h1 id="hero-title" className={styles.title}>
            <span className="mask" data-line>
              <span>Your dream wedding,</span>
            </span>
            <span className="mask" data-line>
              <span>
                <em>beautifully planned.</em>
              </span>
            </span>
          </h1>
          <p className={`lede ${styles.lede}`} data-fade>
            From the roka to the reception, one caring team plans the décor, food, photography, music and guests,
            so your family can simply celebrate.
          </p>
          <div className={styles.ctas} data-fade>
            <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Plan on WhatsApp
            </a>
            <a className="btn btn--ghost" href="#rituals">
              See the wedding week <ArrowIcon />
            </a>
          </div>
        </div>
      </div>

      {newYear.show && <NewYearGreeting />}

      <div className={styles.cue} data-fade aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>

      <div className={styles.marquee} data-fade aria-label="Ceremonies we plan">
        <div className={styles.track}>
          {loop.map((name, i) => (
            <span key={`${name}-${i}`} aria-hidden={i >= ceremonies.length}>
              {name}
              <b aria-hidden="true">◆</b>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
