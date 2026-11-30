"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gallery } from "@/lib/site";
import { ArrowIcon } from "@/components/ui/icons";
import styles from "./Gallery.module.css";

const formats = ["Candid photos", "Cinematic film", "Drone shots", "Same-day teaser"];

function useTimecode(active: boolean) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const f = Math.floor((t % 1) * 25);
      const s = Math.floor(t) % 60;
      const m = Math.floor(t / 60) % 60;
      if (ref.current) {
        ref.current.textContent = `00:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return ref;
}

export function Gallery() {
  const [index, setIndex] = useState(0);
  const [flash, setFlash] = useState(0);
  const [inView, setInView] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number } | null>(null);
  const timecode = useTimecode(inView);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (next: number) => {
    const n = (next + gallery.length) % gallery.length;
    if (n === index) return;
    setIndex(n);
    setFlash((f) => f + 1);
  };

  const shot = gallery[index];

  return (
    <section id="gallery" className={`section tone-dark ${styles.gallery}`} data-formation="4" data-tone="dark" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Photography &amp; films</p>
            <h2 id="gallery-title" className="h-section">
              Captured <em>forever.</em>
            </h2>
          </div>
          <ul className={styles.formats}>
            {formats.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <div
          ref={frame}
          className={styles.viewfinder}
          tabIndex={0}
          role="region"
          aria-roledescription="gallery"
          aria-label={`${shot.label}, photo ${index + 1} of ${gallery.length}. Use the arrow keys to browse.`}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1);
            if (e.key === "ArrowLeft") go(index - 1);
          }}
          onPointerDown={(e) => (drag.current = { x: e.clientX })}
          onPointerUp={(e) => {
            if (!drag.current) return;
            const dx = e.clientX - drag.current.x;
            drag.current = null;
            if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          }}
        >
          {gallery.map((g, i) => (
            <div key={g.src} className={styles.shot} data-on={i === index} aria-hidden={i !== index}>
              <Image src={g.src} alt="" fill sizes="40px" className={styles.backdrop} />
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 92vw, 1100px" className={styles.photo} />
            </div>
          ))}

          <div className={styles.hud} aria-hidden="true">
            <span className={`${styles.corner} ${styles.tl}`} />
            <span className={`${styles.corner} ${styles.tr}`} />
            <span className={`${styles.corner} ${styles.bl}`} />
            <span className={`${styles.corner} ${styles.br}`} />
            <span className={styles.rec}>
              <i /> REC
            </span>
            <span className={styles.time} ref={timecode}>
              00:00:00:00
            </span>
            <span key={`f-${flash}`} className={styles.focus} />
            <span className={styles.meta}>4K · 24 FPS · f/1.8</span>
            <span className={styles.label}>
              {String(index + 1).padStart(2, "0")} — {shot.label}
            </span>
          </div>
          {flash > 0 && <span key={flash} className={styles.flash} aria-hidden="true" />}
        </div>

        <div className={styles.controls}>
          <button className={styles.arrow} onClick={() => go(index - 1)} aria-label="Previous photo">
            <ArrowIcon style={{ transform: "scaleX(-1)" }} />
          </button>
          <div className={styles.strip} data-lenis-prevent>
            {gallery.map((g, i) => (
              <button
                key={g.src}
                className={styles.thumb}
                data-on={i === index}
                onClick={() => go(i)}
                aria-label={`Show ${g.label}`}
                aria-current={i === index}
              >
                <Image src={g.src} alt="" fill sizes="120px" />
              </button>
            ))}
          </div>
          <button className={styles.arrow} onClick={() => go(index + 1)} aria-label="Next photo">
            <ArrowIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
