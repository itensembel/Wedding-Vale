"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { BrandLogo } from "@/components/festive/BrandLogo";
import { newYear } from "@/lib/site";
import styles from "./Curtain.module.css";

declare global {
  interface Window {
    __wvReady?: boolean;
  }
}

function announceReady() {
  window.__wvReady = true;
  window.dispatchEvent(new Event("wv:ready"));
}

export function Curtain() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("wv-curtain") === "1";
    document.documentElement.style.overflow = "hidden";

    const finish = () => {
      document.documentElement.style.overflow = "";
      sessionStorage.setItem("wv-curtain", "1");
      setDone(true);
    };

    if (reduced) {
      announceReady();
      finish();
      return;
    }

    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ onComplete: finish });
    if (!seen) {
      tl.fromTo(q("[data-logo]"), { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 1, ease: "power3.out" })
        .fromTo(q("[data-word]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
        .to(q("[data-centre]"), { opacity: 0, y: -10, duration: 0.5, ease: "power2.in" }, "+=0.35");
    } else {
      tl.set(q("[data-centre]"), { opacity: 0 });
    }
    tl.add(announceReady)
      .to(q("[data-left]"), { xPercent: -102, duration: 1.4, ease: "expo.inOut" }, "<")
      .to(q("[data-right]"), { xPercent: 102, duration: 1.4, ease: "expo.inOut" }, "<");

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className={styles.curtain} aria-hidden="true">
      <div className={`${styles.panel} ${styles.left}`} data-left />
      <div className={`${styles.panel} ${styles.right}`} data-right />
      <div className={styles.centre} data-centre>
        <BrandLogo width={150} height={158} priority />
        <p className={`${styles.word} script`} data-word>
          WeddingVale
        </p>
        {newYear.show && (
          <p className={styles.wish} data-word>
            Happy New Year {newYear.year}
          </p>
        )}
      </div>
    </div>
  );
}
