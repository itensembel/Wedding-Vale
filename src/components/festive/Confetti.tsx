"use client";

import { useEffect, useRef } from "react";
import styles from "./Confetti.module.css";

type Kind = "slip" | "glint" | "star";

type Piece = {
  kind: Kind;
  colour: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  swayRate: number;
  phase: number;
  angle: number;
  spin: number;
  flip: number;
  flipRate: number;
  alpha: number;
};

/** Repeated to choose what each falling piece is. */
const MIX: readonly Kind[] = ["slip", "glint", "slip", "star", "slip", "glint"];

/** Foil colours as [front, back]: brighter on the wine sections, deeper on the cream ones so they stay visible. */
const FOIL = {
  dark: [["#f3d98e", "#b98d3c"], ["#fff1cc", "#d9b566"], ["#e9a3b4", "#a9566b"]],
  light: [["#d3a344", "#9a7432"], ["#e6c679", "#bf9447"], ["#d58a9c", "#b05c73"]],
} as const;

type Tone = keyof typeof FOIL;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function makePiece(index: number, width: number, height: number): Piece {
  const kind = MIX[index % MIX.length];
  return {
    kind,
    // Mostly gold, with a little rose from the logo's flowers.
    colour: index % 7 === 0 ? 2 : index % 2,
    size: kind === "slip" ? rand(7, 12) : kind === "star" ? rand(6, 10) : rand(1.4, 2.6),
    x: rand(0, width),
    // Some already in view near the top, the rest waiting above to drift in.
    y: rand(-height * 0.7, height * 0.4),
    speed: rand(24, 46),
    sway: rand(10, 30),
    swayRate: rand(0.3, 0.8),
    phase: rand(0, Math.PI * 2),
    angle: rand(0, Math.PI * 2),
    spin: rand(-0.6, 0.6),
    flip: rand(0, Math.PI * 2),
    flipRate: rand(1.2, 2.8),
    alpha: rand(0.6, 0.95),
  };
}

/** Draws one piece around (0, 0). */
function drawPiece(c: CanvasRenderingContext2D, p: Piece, tone: Tone, time: number, alpha: number) {
  const [front, back] = FOIL[tone][p.colour];
  const turn = Math.cos(p.flip);
  c.fillStyle = turn > 0 ? front : back;
  c.globalAlpha = alpha;

  if (p.kind === "slip") {
    // Turning over as it falls, so the foil catches the light.
    c.scale(1, Math.max(0.12, Math.abs(turn)));
    c.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
  } else if (p.kind === "glint") {
    c.globalAlpha = alpha * (0.45 + 0.55 * Math.abs(Math.sin(time * p.flipRate + p.phase)));
    c.beginPath();
    c.arc(0, 0, p.size, 0, Math.PI * 2);
    c.fill();
  } else {
    // A four-point sparkle, like the one on the logo.
    const r = p.size;
    const waist = r * 0.16;
    c.fillStyle = front;
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(waist, -waist, r, 0);
    c.quadraticCurveTo(waist, waist, 0, r);
    c.quadraticCurveTo(-waist, waist, -r, 0);
    c.quadraticCurveTo(-waist, -waist, 0, -r);
    c.fill();
  }
}

/** Gold foil confetti drifting slowly down over the page. */
export function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
      const count = Math.round(Math.min(110, Math.max(38, width / 13)));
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
        p.flip += p.flipRate * dt;
        if (p.y > height + p.size) {
          p.y = -p.size;
          p.x = rand(0, width);
        }
        if (p.y < -p.size) continue;

        for (const [tone, weight] of [["light", 1 - darkness], ["dark", darkness]] as const) {
          if (weight < 0.02) continue;
          c.save();
          c.translate(p.x + Math.sin(time * p.swayRate + p.phase) * p.sway, p.y);
          if (p.kind === "slip") c.rotate(p.angle);
          drawPiece(c, p, tone, time, p.alpha * weight);
          c.restore();
        }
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

  return <canvas ref={ref} className={styles.confetti} aria-hidden="true" />;
}
