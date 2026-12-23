"use client";

import { useEffect, useRef } from "react";
import styles from "./Snowfall.module.css";

type Kind = "dot" | "flake" | "star";

type Piece = {
  kind: Kind;
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  swayRate: number;
  phase: number;
  angle: number;
  spin: number;
  alpha: number;
};

const SPRITE = 64;

/** Repeated to choose what each falling piece is. */
const MIX: readonly Kind[] = ["star", "flake", "dot", "star", "flake"];

/** Snow is white on the wine sections and a soft icy blue on the cream ones, where white would vanish. */
const COLOURS = {
  dark: { snow: "#ffffff", star: "#f3d98e" },
  light: { snow: "#86a5c6", star: "#c8942f" },
} as const;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function drawSprite(kind: Kind, colour: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SPRITE;
  const c = canvas.getContext("2d");
  if (!c) return canvas;
  c.translate(SPRITE / 2, SPRITE / 2);
  c.fillStyle = c.strokeStyle = colour;
  c.lineCap = c.lineJoin = "round";

  if (kind === "dot") {
    c.shadowColor = colour;
    c.shadowBlur = 8;
    c.beginPath();
    c.arc(0, 0, 20, 0, Math.PI * 2);
    c.fill();
  } else if (kind === "flake") {
    c.lineWidth = 3.5;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -28);
      c.moveTo(-7, -25);
      c.lineTo(0, -18);
      c.lineTo(7, -25);
      c.moveTo(-6, -15);
      c.lineTo(0, -9);
      c.lineTo(6, -15);
      c.stroke();
      c.rotate(Math.PI / 3);
    }
  } else {
    c.shadowColor = colour;
    c.shadowBlur = 6;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 11 : 25;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath();
    c.fill();
  }
  return canvas;
}

function drawSprites(tone: keyof typeof COLOURS): Record<Kind, HTMLCanvasElement> {
  const { snow, star } = COLOURS[tone];
  return { dot: drawSprite("dot", snow), flake: drawSprite("flake", snow), star: drawSprite("star", star) };
}

function makePiece(index: number, width: number, height: number): Piece {
  const kind = MIX[index % MIX.length];
  const size = kind === "dot" ? rand(4, 8) : kind === "star" ? rand(10, 19) : rand(11, 22);
  return {
    kind,
    size,
    x: rand(0, width),
    // Some already in view near the top, the rest waiting above to drift in.
    y: rand(-height * 0.6, height * 0.4),
    speed: rand(20, 34) + size * 0.7,
    sway: rand(8, 26),
    swayRate: rand(0.25, 0.7),
    phase: rand(0, Math.PI * 2),
    angle: rand(0, Math.PI * 2),
    spin: rand(-0.4, 0.4),
    alpha: rand(0.55, 0.95),
  };
}

/** Snowflakes and gold stars drifting slowly down over the page. */
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sprites = { dark: drawSprites("dark"), light: drawSprites("light") };
    let pieces: Piece[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    let darkness = document.documentElement.dataset.tone === "dark" ? 1 : 0;

    const resize = () => {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(nextWidth * ratio);
      canvas.height = Math.round(nextHeight * ratio);
      c.setTransform(ratio, 0, 0, ratio, 0, 0);

      if (width) for (const p of pieces) p.x *= nextWidth / width;
      width = nextWidth;
      height = nextHeight;
      const count = Math.round(Math.min(150, Math.max(54, width / 9.5)));
      pieces = pieces.slice(0, count);
      while (pieces.length < count) pieces.push(makePiece(pieces.length, width, height));
    };

    const tick = (now: number) => {
      // Clamped, so nothing jumps after a slow frame.
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      time += dt;
      const target = document.documentElement.dataset.tone === "dark" ? 1 : 0;
      darkness += (target - darkness) * Math.min(1, dt * 3);

      c.clearRect(0, 0, width, height);
      for (const p of pieces) {
        p.y += p.speed * dt;
        p.angle += p.spin * dt;
        if (p.y > height + p.size) {
          p.y = -p.size;
          p.x = rand(0, width);
        }
        if (p.y < -p.size) continue;

        c.save();
        c.translate(p.x + Math.sin(time * p.swayRate + p.phase) * p.sway, p.y);
        c.rotate(p.angle);
        for (const [tone, weight] of [["light", 1 - darkness], ["dark", darkness]] as const) {
          if (weight < 0.02) continue;
          c.globalAlpha = p.alpha * weight;
          c.drawImage(sprites[tone][p.kind], -p.size / 2, -p.size / 2, p.size, p.size);
        }
        c.restore();
      }
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (motion.matches || document.hidden) return;
      resize();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    sync();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={ref} className={styles.snow} aria-hidden="true" />;
}
