"use client";

import { useEffect, useRef, useState } from "react";
import { vows } from "@/lib/site";
import { ScrollTrigger, useGsap } from "@/lib/gsap";
import { Bride, Groom } from "@/components/art/Couple";
import styles from "./Pheras.module.css";

const CX = 400;
const CY = 340;
const RX = 250;
const RY = 72;
const GAP = 0.62;

function place(angle: number) {
  const front = Math.cos(angle);
  const scale = 0.78 + (front + 1) * 0.16;
  return {
    x: CX + RX * Math.sin(angle),
    y: CY + RY * front,
    scale,
    front: front > 0,
    facing: Math.cos(angle) >= 0 ? 1 : -1,
  };
}

export function Pheras() {
  const root = useRef<HTMLElement>(null);
  const groom = useRef<SVGGElement>(null);
  const bride = useRef<SVGGElement>(null);
  const knot = useRef<SVGPathElement>(null);
  const back = useRef<SVGGElement>(null);
  const front = useRef<SVGGElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [index, setIndex] = useState(0);
  const last = useRef(0);

  useEffect(() => {
    const f = front.current;
    const nodes = [knot.current, groom.current, bride.current];
    return () => {
      if (f && nodes.every(Boolean)) f.append(...(nodes as Element[]));
    };
  }, []);

  useGsap(() => {
    const render = (progress: number) => {
      const turns = progress * 7;
      const a = turns * Math.PI * 2;
      const g = place(a);
      const b = place(a - GAP);
      const bob = (t: number) => Math.abs(Math.sin(t * 9)) * 3;

      if (groom.current) {
        groom.current.setAttribute(
          "transform",
          `translate(${g.x} ${g.y - bob(a)}) scale(${g.scale * g.facing} ${g.scale})`,
        );
        (g.front ? front : back).current?.appendChild(groom.current);
      }
      if (bride.current) {
        bride.current.setAttribute(
          "transform",
          `translate(${b.x} ${b.y - bob(a + 0.5)}) scale(${b.scale * b.facing} ${b.scale})`,
        );
        (b.front ? front : back).current?.appendChild(bride.current);
      }
      if (knot.current) {
        const gx = g.x - 4 * g.facing * g.scale;
        const gy = g.y - 70 * g.scale;
        const bx = b.x + 6 * b.facing * b.scale;
        const by = b.y - 84 * b.scale;
        const mx = (gx + bx) / 2;
        const my = Math.max(gy, by) + 26;
        knot.current.setAttribute("d", `M${gx} ${gy} Q${mx} ${my} ${bx} ${by}`);
        const parent = g.front && b.front ? front.current : back.current;
        parent?.insertBefore(knot.current, parent.firstChild);
      }
      if (ring.current) {
        const c = 2 * Math.PI * 46;
        ring.current.style.strokeDashoffset = String(c * (1 - (turns % 1 || (progress >= 1 ? 1 : 0))));
      }
      const i = Math.min(6, Math.floor(turns));
      if (i !== last.current) {
        last.current = i;
        setIndex(i);
      }
    };

    render(0);
    ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => render(self.progress),
    });
  }, root);

  return (
    <section id="pheras" ref={root} className={`${styles.pheras} tone-dark`} data-formation="3" data-tone="dark" aria-labelledby="pheras-title">
      <div className={styles.sticky}>
        <div className={`${styles.layout} wrap`}>
          <header className={styles.head}>
            <p className="eyebrow">The seven pheras</p>
            <h2 id="pheras-title" className="h-section">
              Seven rounds, <em>seven promises.</em>
            </h2>
          </header>

          <div className={styles.stage}>
            <svg viewBox="0 0 800 470" className={styles.svg} role="img" aria-label="A bride and groom walking around the sacred fire">
              <defs>
                <radialGradient id="ph-glow">
                  <stop offset="0" stopColor="#f6b24a" stopOpacity="0.75" />
                  <stop offset="0.5" stopColor="#e2552b" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#e2552b" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ph-brass" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f3e2b0" />
                  <stop offset="1" stopColor="#9a7432" />
                </linearGradient>
              </defs>

              <g className={styles.mandap} stroke="#c9a04f" fill="none">
                <path d="M140 330V120M660 330V120M200 300V140M600 300V140" strokeWidth="3" />
                <path d="M120 122Q400 40 680 122" strokeWidth="3" />
                <path d="M180 140Q400 76 620 140" strokeWidth="1.5" opacity="0.6" />
                {Array.from({ length: 13 }).map((_, i) => {
                  const x = 160 + i * 40;
                  const t = (x - 120) / 560;
                  const y = 122 - Math.sin(t * Math.PI) * 58;
                  return (
                    <g key={i} className={styles.ladi} style={{ animationDelay: `${i * 0.2}s` }}>
                      <path d={`M${x} ${y}v${28 + (i % 3) * 12}`} stroke="#e9741f" strokeWidth="5" strokeDasharray="4 2" strokeLinecap="round" />
                    </g>
                  );
                })}
              </g>

              <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#c9a04f" strokeOpacity="0.45" strokeDasharray="2 9" strokeLinecap="round" />

              <g ref={back} />

              <g className={styles.fire}>
                <circle cx={CX} cy={CY - 40} r="120" fill="url(#ph-glow)" className={styles.glow} />
                <g className={styles.flames}>
                  <path className={styles.f1} d={`M${CX - 30} ${CY - 6}q-6-50 18-82 2 30 20 40 10-24 4-48 26 30 22 90Z`} fill="#e2552b" />
                  <path className={styles.f2} d={`M${CX - 20} ${CY - 6}q-2-36 16-58 2 20 12 28 6-14 4-30 18 22 14 60Z`} fill="#f29a26" />
                  <path className={styles.f3} d={`M${CX - 10} ${CY - 6}q0-22 10-36 4 14 10 18 2-8 2-16 10 14 6 34Z`} fill="#fbd46a" />
                </g>
                {Array.from({ length: 6 }).map((_, i) => (
                  <circle key={i} cx={CX - 20 + i * 8} cy={CY - 60} r="2" fill="#fbd46a" className={styles.spark} style={{ animationDelay: `${i * 0.35}s` }} />
                ))}
                <path d={`M${CX - 50} ${CY - 8}h100l-12 30H${CX - 38}Z`} fill="url(#ph-brass)" />
                <path d={`M${CX - 56} ${CY - 12}h112v6H${CX - 56}Z`} fill="#c9a04f" />
              </g>

              <g ref={front}>
                <path ref={knot} fill="none" stroke="#e7c47c" strokeWidth="3" strokeLinecap="round" />
                <g ref={groom}>
                  <Groom />
                </g>
                <g ref={bride}>
                  <Bride />
                </g>
              </g>
            </svg>
          </div>

          <div className={styles.vow} aria-live="polite">
            <div className={styles.counter}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="46" className={styles.track} />
                <circle ref={ring} cx="50" cy="50" r="46" className={styles.progress} />
              </svg>
              <span className={styles.num}>{index + 1}</span>
            </div>
            <div>
              <p className={styles.label}>Phera {index + 1} of 7</p>
              <p key={index} className={styles.text}>
                {vows[index]}
              </p>
              <ol className={styles.pips} aria-hidden="true">
                {vows.map((_, i) => (
                  <li key={i} data-on={i <= index} />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
