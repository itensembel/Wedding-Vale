"use client";

import dynamic from "next/dynamic";
import { SmoothScroll } from "./SmoothScroll";
import { ToneSync } from "./ToneSync";

const PetalWorld = dynamic(() => import("@/components/three/PetalWorld"), { ssr: false });

export function Experience() {
  return (
    <>
      <SmoothScroll />
      <ToneSync />
      <PetalWorld />
    </>
  );
}
