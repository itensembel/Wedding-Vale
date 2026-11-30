"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Group, MathUtils, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { scene as shared } from "@/lib/scene";

type Props = { mobile: boolean };

export function Rings({ mobile }: Props) {
  const { gl, scene, viewport } = useThree();
  const group = useRef<Group>(null);
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);
  const gem = useRef<Group>(null);
  const time = useRef(0);
  const intro = useRef(0);

  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  const segments = useMemo(() => (mobile ? [48, 120] : [64, 200]) as [number, number], [mobile]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    if (!shared.reduced) time.current += dt;
    const t = time.current;
    intro.current = MathUtils.damp(intro.current, 1, 1.4, dt);

    const p = shared.heroProgress;
    const baseX = mobile ? 0 : viewport.width * 0.2;
    const baseY = mobile ? viewport.height * 0.23 : 0.1;
    const baseScale = (mobile ? 0.5 : 1) * Math.min(1, viewport.width / 9 + 0.35);

    g.visible = p < 0.97;
    g.position.set(
      baseX + shared.pointer.x * 0.15,
      baseY + p * viewport.height * 0.55 + (1 - intro.current) * -1.2,
      p * -2,
    );
    const s = baseScale * (0.6 + intro.current * 0.4) * (1 - p * 0.75);
    g.scale.setScalar(s);
    g.rotation.y = Math.sin(t * 0.35) * 0.35 + shared.pointer.x * 0.25 + p * 1.6;
    g.rotation.x = Math.sin(t * 0.28) * 0.12 - shared.pointer.y * 0.15;

    if (left.current) left.current.rotation.z = Math.sin(t * 0.6) * 0.06;
    if (right.current) right.current.rotation.z = Math.cos(t * 0.5) * 0.06;
    if (gem.current) {
      gem.current.rotation.y = t * 0.9;
      gem.current.position.y = 1.55 + Math.sin(t * 1.4) * 0.06;
    }
  });

  return (
    <group ref={group}>
      <group ref={left} position={[-0.62, 0, 0]} rotation={[0, 0.5, 0]}>
        <mesh>
          <torusGeometry args={[1, 0.1, segments[0], segments[1]]} />
          <meshPhysicalMaterial color="#e0b866" metalness={1} roughness={0.16} clearcoat={0.7} clearcoatRoughness={0.1} envMapIntensity={1.35} />
        </mesh>
      </group>
      <group ref={right} position={[0.62, 0, 0]} rotation={[0, -0.5, 0]}>
        <mesh>
          <torusGeometry args={[1, 0.1, segments[0], segments[1]]} />
          <meshPhysicalMaterial color="#d9a94f" metalness={1} roughness={0.2} clearcoat={0.7} clearcoatRoughness={0.1} envMapIntensity={1.35} />
        </mesh>
      </group>
      <group ref={gem} position={[0, 1.55, 0]}>
        <mesh scale={[1, 1.25, 1]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshPhysicalMaterial
            color="#fff6f0"
            metalness={0.1}
            roughness={0.02}
            clearcoat={1}
            iridescence={1}
            iridescenceIOR={1.6}
            envMapIntensity={2.4}
            flatShading
          />
        </mesh>
      </group>
    </group>
  );
}
