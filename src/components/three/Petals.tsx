"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Color,
  DoubleSide,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  ShaderMaterial,
  Vector2,
  Vector3,
} from "three";
import { scene } from "@/lib/scene";
import { buildFormations, buildSeeds } from "./formations";
import { createPetalGeometry } from "./petalGeometry";
import { formationAlpha, formationPalettes, formationSize, ritualPalettes } from "./palettes";
import { petalFragment, petalVertex } from "./petalShader";

type Props = { count: number; mobile: boolean };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const damp = (current: number, target: number, rate: number, dt: number) =>
  lerp(current, target, 1 - Math.exp(-rate * dt));

export function Petals({ count, mobile }: Props) {
  const { viewport } = useThree();
  const material = useRef<ShaderMaterial>(null);
  const markers = useRef<{ el: HTMLElement; value: number }[]>([]);
  const fadeAt = useRef<HTMLElement | null>(null);
  const state = useRef({ morph: 0, ritualWeight: 0, ritual: 0, time: 0 });
  const scratch = useMemo(() => ({ a: new Color(), b: new Color(), c: new Color(), r: new Color() }), []);

  const view = useMemo(
    () => ({ w: viewport.width, h: viewport.height }),
    // Formations are laid out once per breakpoint; resizing within it keeps the layout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mobile],
  );

  const geometry = useMemo(() => {
    const petal = createPetalGeometry();
    const geo = new InstancedBufferGeometry();
    geo.index = petal.index;
    geo.setAttribute("position", petal.attributes.position);
    geo.setAttribute("normal", petal.attributes.normal);
    geo.instanceCount = count;

    const sets = buildFormations(count, view.w, view.h, mobile);
    sets.forEach((data, i) => geo.setAttribute(`aP${i}`, new InstancedBufferAttribute(data, 3)));
    const { seeds, axes } = buildSeeds(count);
    geo.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 4));
    geo.setAttribute("aAxis", new InstancedBufferAttribute(axes, 3));
    return geo;
  }, [count, mobile, view]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: mobile ? 0.125 : 0.17 },
      uAlpha: { value: 1 },
      uView: { value: new Vector2(view.w, view.h) },
      uPointer: { value: new Vector2(99, 99) },
      uHeart: { value: new Vector3(mobile ? 0 : view.w * 0.24, mobile ? view.h * 0.22 : view.h * 0.14, 0) },
      uOrbit: { value: new Vector3(0.3, mobile ? 0 : view.w * 0.17, mobile ? -view.h * 0.02 : -view.h * 0.1) },
      uColA: { value: new Color() },
      uColB: { value: new Color() },
      uColC: { value: new Color() },
    }),
    [mobile, view],
  );

  useEffect(() => {
    const collect = () => {
      markers.current = Array.from(document.querySelectorAll<HTMLElement>("[data-formation]")).map((el) => ({
        el,
        value: Number(el.dataset.formation),
      }));
      fadeAt.current = document.querySelector<HTMLElement>("[data-petals-end]");
    };
    collect();
    const id = window.setTimeout(collect, 1200);
    return () => {
      window.clearTimeout(id);
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    const dt = Math.min(delta, 0.05);
    const s = state.current;
    if (!scene.reduced) s.time += dt;

    const vh = window.innerHeight;
    const mid = vh * 0.5;
    const list = markers.current;
    let target = 0;
    if (list.length) {
      let idx = 0;
      for (let i = 0; i < list.length; i++) {
        if (list[i].el.getBoundingClientRect().top <= mid) idx = i;
      }
      target = list[idx].value;
      const next = list[idx + 1];
      if (next) {
        const zone = vh * 0.45;
        const k = Math.min(Math.max((mid + zone - next.el.getBoundingClientRect().top) / zone, 0), 1);
        target = lerp(target, next.value, k);
      }
    }
    s.morph = damp(s.morph, target, 2.6, dt);

    const base = Math.min(Math.floor(s.morph), 4);
    const t = s.morph - base;
    const pa = formationPalettes[base];
    const pb = formationPalettes[base + 1];
    scratch.a.copy(pa[0]).lerp(pb[0], t);
    scratch.b.copy(pa[1]).lerp(pb[1], t);
    scratch.c.copy(pa[2]).lerp(pb[2], t);

    const ritualActive = scene.ritual >= 0;
    s.ritualWeight = damp(s.ritualWeight, ritualActive ? 1 : 0, 3, dt);
    if (ritualActive) s.ritual = scene.ritual;
    if (s.ritualWeight > 0.001) {
      const rp = ritualPalettes[s.ritual] ?? ritualPalettes[0];
      scratch.a.lerp(rp[0], s.ritualWeight);
      scratch.b.lerp(rp[1], s.ritualWeight);
      scratch.c.lerp(rp[2], s.ritualWeight);
    }

    const u = m.uniforms;
    u.uColA.value.lerp(scratch.a, 1 - Math.exp(-4 * dt));
    u.uColB.value.lerp(scratch.b, 1 - Math.exp(-4 * dt));
    u.uColC.value.lerp(scratch.c, 1 - Math.exp(-4 * dt));
    u.uTime.value = s.time;
    u.uMorph.value = s.morph;
    u.uSize.value = (mobile ? 0.125 : 0.17) * lerp(formationSize[base], formationSize[base + 1], t);
    const endTop = fadeAt.current?.getBoundingClientRect().top ?? vh;
    const fade = Math.min(Math.max(endTop / (vh * 0.8), 0), 1);
    u.uAlpha.value = lerp(formationAlpha[base], formationAlpha[base + 1], t) * fade;
    if (scene.pointerActive) {
      u.uPointer.value.set(
        damp(u.uPointer.value.x, scene.pointer.x * view.w * 0.5, 6, dt),
        damp(u.uPointer.value.y, scene.pointer.y * view.h * 0.5, 6, dt),
      );
    }
  });

  return (
    <mesh geometry={geometry} frustumCulled={false} renderOrder={1}>
      <shaderMaterial
        ref={material}
        vertexShader={petalVertex}
        fragmentShader={petalFragment}
        uniforms={uniforms}
        side={DoubleSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
