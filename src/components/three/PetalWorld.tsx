"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { scene } from "@/lib/scene";
import { christmas } from "@/lib/site";
import { Petals } from "./Petals";
import { Rings } from "./Rings";
import styles from "./PetalWorld.module.css";

function usePetalBudget() {
  const [budget, setBudget] = useState<{ count: number; mobile: boolean } | null>(null);

  useEffect(() => {
    const decide = () => {
      const mobile = window.innerWidth < 900;
      const cores = navigator.hardwareConcurrency ?? 4;
      const base = mobile ? 520 : 1300;
      const count = Math.round(base * (cores <= 4 ? 0.6 : 1));
      setBudget((prev) => (prev && prev.mobile === mobile ? prev : { count, mobile }));
    };
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, []);

  return budget;
}

export default function PetalWorld() {
  const budget = usePetalBudget();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (scene.reduced = motion.matches);
    sync();
    motion.addEventListener("change", sync);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      scene.pointerActive = true;
      scene.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scene.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      motion.removeEventListener("change", sync);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  if (!budget) return null;

  return (
    <div className={styles.world} aria-hidden="true">
      <Canvas
        key={budget.mobile ? "m" : "d"}
        camera={{ position: [0, 0, 10], fov: 35, near: 0.1, far: 60 }}
        dpr={[1, budget.mobile ? 1.5 : 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        fallback={null}
      >
        <Rings mobile={budget.mobile} />
        {/* The petals sit out the Christmas theme, so they do not mix with the snow and stars. */}
        {!christmas.show && <Petals count={budget.count} mobile={budget.mobile} />}
      </Canvas>
    </div>
  );
}
