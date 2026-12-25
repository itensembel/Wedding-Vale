"use client";

import { useEffect, useRef } from "react";
import styles from "./Fireworks.module.css";

type Ray = { angle: number; reach: number; delay: number; colour: string };
type Burst = { x: number; y: number; radius: number; age: number; rays: Ray[] };

const LIFE = 3.4;
const GAP = 1.15;

/** Gold leads; rose and wine are accents. */
const PALETTES = [
  ["#c9a04f", "#9a7432", "#e0b866"],
  ["#c9a04f", "#c96b82", "#dba0ae"],
  ["#b38b42", "#d9b566", "#7c3a4a"],
] as const;

/** Where bursts open, as fractions of the hero: around the rings, never over the headline. */
const SPOTS = {
  wide: [[0.86, 0.24], [0.58, 0.2], [0.72, 0.36], [0.92, 0.5], [0.56, 0.52]],
  narrow: [[0.8, 0.17], [0.2, 0.2], [0.52, 0.24], [0.86, 0.31], [0.14, 0.32]],
} as const;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function makeBurst(index: number, width: number, height: number): Burst {
  const narrow = width <= 900;
  const spots = narrow ? SPOTS.narrow : SPOTS.wide;
  const [sx, sy] = spots[index % spots.length];
  const palette = PALETTES[index % PALETTES.length];
  const rays: Ray[] = [];
  // Two rings of rays, the inner one shorter, give the round chrysanthemum shape.
  for (const [count, reach] of [[34, 1], [20, 0.58]] as const) {
    for (let i = 0; i < count; i++) {
      rays.push({
        angle: ((i + rand(-0.22, 0.22)) / count) * Math.PI * 2,
        reach: reach * rand(0.86, 1.06),
        delay: rand(0, 0.08),
        colour: palette[i % palette.length],
      });
    }
  }
  return {
    x: width * sx + rand(-14, 14),
    y: height * sy + rand(-12, 12),
    radius: (narrow ? Math.min(width * 0.24, 100) : Math.min(width * 0.12, height * 0.24)) * rand(0.8, 1.1),
    age: 0,
    rays,
  };
}

function drawBurst(c: CanvasRenderingContext2D, b: Burst) {
  const spread = (t: number) => 1 - Math.exp(-3.4 * Math.max(0, t));
  const fade = Math.min(1, Math.max(0, (LIFE - b.age) / (LIFE * 0.6)));

  c.lineCap = "round";
  for (const ray of b.rays) {
    const t = b.age - ray.delay;
    if (t <= 0) continue;
    const at = (time: number): [number, number] => {
      const r = b.radius * ray.reach * spread(time);
      return [b.x + Math.cos(ray.angle) * r, b.y + Math.sin(ray.angle) * r + b.radius * 0.045 * time * time];
    };
    const head = at(t);
    const middle = at(t - 0.16);
    const tail = at(t - 0.42);

    c.strokeStyle = c.fillStyle = ray.colour;
    c.globalAlpha = 0.28 * fade;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(...tail);
    c.lineTo(...middle);
    c.stroke();
    c.globalAlpha = 0.75 * fade;
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(...middle);
    c.lineTo(...head);
    c.stroke();
    c.globalAlpha = fade * (t > 1 ? 0.55 + 0.45 * Math.sin(t * 14 + ray.angle * 9) : 1);
    c.beginPath();
    c.arc(head[0], head[1], 1.8, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;
}

/** Fine gold fireworks opening one after another behind the hero rings. */
export function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let bursts: Burst[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let wait = 0;
    let index = 0;
    let inView = true;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (motion.matches) drawStill();
    };

    // One quiet, unmoving display for people who prefer less motion.
    const drawStill = () => {
      c.clearRect(0, 0, width, height);
      for (let i = 0; i < 3; i++) drawBurst(c, { ...makeBurst(i, width, height), age: 0.8 });
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      wait -= dt;
      if (wait <= 0) {
        bursts.push(makeBurst(index++, width, height));
        wait = GAP * rand(0.8, 1.3);
      }
      c.clearRect(0, 0, width, height);
      for (const b of bursts) {
        b.age += dt;
        drawBurst(c, b);
      }
      bursts = bursts.filter((b) => b.age < LIFE);
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      resize();
      if (motion.matches || document.hidden || !inView) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={ref} className={styles.sky} aria-hidden="true" />;
}
