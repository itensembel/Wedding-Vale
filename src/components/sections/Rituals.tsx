"use client";

import { useRef } from "react";
import Image from "next/image";
import { rituals } from "@/lib/site";
import { scene } from "@/lib/scene";
import { gsap, ScrollTrigger, useGsap } from "@/lib/gsap";
import { RitualArt } from "@/components/art/RitualArt";
import styles from "./Rituals.module.css";

export function Rituals() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGsap(({ mm }) => {
    const setActive = (i: number) => {
      scene.ritual = i;
      if (counter.current) counter.current.textContent = String(i + 1).padStart(2, "0");
      root.current?.querySelectorAll<HTMLElement>("[data-dot]").forEach((d, k) => (d.dataset.on = String(k === i)));
    };
    const clear = () => (scene.ritual = -1);

    mm.add("(min-width: 901px)", () => {
      const el = track.current;
      if (!el) return;
      const distance = () => el.scrollWidth - window.innerWidth;
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(rituals.length - 1, Math.round(self.progress * (rituals.length - 1)));
            setActive(i);
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
          onLeave: clear,
          onLeaveBack: clear,
          onEnter: () => setActive(0),
          onEnterBack: () => setActive(rituals.length - 1),
        },
      });
    });

    mm.add("(max-width: 900px)", () => {
      root.current?.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      ScrollTrigger.create({ trigger: root.current, start: "top 60%", end: "bottom 40%", onLeave: clear, onLeaveBack: clear });
    });
  }, root);

  return (
    <section id="rituals" ref={root} className={styles.rituals} data-formation="2" data-tone="blush" aria-labelledby="rituals-title">
      <div className={`${styles.head} wrap`}>
        <div>
          <p className="eyebrow">The wedding week</p>
          <h2 id="rituals-title" className={`h-section ${styles.title}`}>
            Eight rituals, <em>one story.</em>
          </h2>
        </div>
        <div className={styles.meter} aria-hidden="true">
          <span className={styles.count}>
            <span ref={counter}>01</span> / {String(rituals.length).padStart(2, "0")}
          </span>
          <span className={styles.bar}>
            <span ref={bar} />
          </span>
          <span className={styles.dots}>
            {rituals.map((r, i) => (
              <i key={r.id} data-dot data-on={i === 0} title={r.title} />
            ))}
          </span>
        </div>
      </div>

      <div className={styles.viewport}>
        <div ref={track} className={styles.track}>
          {rituals.map((r, i) => (
            <article key={r.id} className={styles.panel} data-panel aria-labelledby={`ritual-${r.id}`}>
              <div className={styles.visual}>
                {r.image ? (
                  <div className={styles.photo}>
                    <Image src={r.image.src} alt={r.image.alt} fill sizes="(max-width: 900px) 90vw, 40vw" />
                    {r.id === "sangeet" && (
                      <span className={styles.eq} aria-hidden="true">
                        {Array.from({ length: 7 }).map((_, k) => (
                          <i key={k} style={{ animationDelay: `${k * 0.13}s` }} />
                        ))}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className={styles.art}>{r.art && <RitualArt kind={r.art} />}</div>
                )}
              </div>
              <div className={styles.text}>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                <p className={styles.time}>{r.time}</p>
                <h3 id={`ritual-${r.id}`} className={styles.name}>
                  {r.title}
                </h3>
                <p className={styles.line}>{r.line}</p>
                <ul className={styles.tags}>
                  {r.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
