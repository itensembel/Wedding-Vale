export type FormationSet = Float32Array[];

type Rand = () => number;

function mulberry32(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds one target position per petal for each of the six formations.
 * `w` and `h` are the visible world width and height at z = 0.
 */
export function buildFormations(count: number, w: number, h: number, mobile: boolean): FormationSet {
  const rand = mulberry32(1987);
  const sets: FormationSet = Array.from({ length: 6 }, () => new Float32Array(count * 3));
  const [vale, rain, garlands, orbits, bokeh, heart] = sets;
  const span = Math.max(w, h);

  const strings = mobile ? 7 : 15;
  const perString = Math.floor(count / (strings + 2));
  const swagCount = count - perString * strings;

  const rings = 7;
  const ringScale = Math.min(1, w / 7.5) * 0.78;

  const heartScale = mobile ? 0.055 : 0.085;
  const heartX = mobile ? 0 : w * 0.24;
  const heartY = mobile ? h * 0.22 : h * 0.14;

  for (let i = 0; i < count; i++) {
    const o = i * 3;

    // Vale: a slow vortex of petals around the centre
    {
      const theta = rand() * Math.PI * 2;
      const r = 1.6 + Math.pow(rand(), 0.7) * span * 0.7;
      vale[o] = Math.cos(theta) * r;
      vale[o + 1] = (rand() - 0.5) * h * 1.3 + Math.sin(theta * 3) * 0.35;
      vale[o + 2] = Math.sin(theta) * r * 0.45 - 3.2;
    }

    // Rain: y holds a phase offset; the shader turns it into a falling loop
    {
      rain[o] = (rand() - 0.5) * w * 1.25;
      rain[o + 1] = rand() * h * 1.5;
      rain[o + 2] = -6 + rand() * 6.5;
    }

    // Garlands: vertical marigold ladis plus a draped swag across the top
    {
      if (i < perString * strings) {
        const s = Math.floor(i / perString);
        const k = (i % perString) / perString;
        const x = (-w * 0.5 + (s / (strings - 1)) * w) * 1.38;
        const len = h * (0.55 + 0.45 * Math.abs(Math.sin(s * 1.7 + 0.4)));
        garlands[o] = x + (rand() - 0.5) * 0.05;
        garlands[o + 1] = h * 0.7 - k * len;
        garlands[o + 2] = -3.4 - (s % 3) * 0.7 + (rand() - 0.5) * 0.06;
      } else {
        const j = i - perString * strings;
        const t = j / swagCount;
        const loops = mobile ? 3 : 6;
        const local = (t * loops) % 1;
        garlands[o] = (-w * 0.52 + t * w * 1.04) * 1.34;
        garlands[o + 1] = h * 0.66 - Math.sin(local * Math.PI) * h * 0.11 + (rand() - 0.5) * 0.05;
        garlands[o + 2] = -2.6 + (rand() - 0.5) * 0.1;
      }
    }

    // Orbits: seven flat rings, tilted and spun in the shader
    {
      const ring = i % rings;
      const r = (0.85 + ring * 0.42) * ringScale;
      const theta = rand() * Math.PI * 2;
      orbits[o] = Math.cos(theta) * r;
      orbits[o + 1] = (rand() - 0.5) * 0.05;
      orbits[o + 2] = Math.sin(theta) * r;
    }

    // Bokeh: a deep, sparse field
    {
      bokeh[o] = (rand() - 0.5) * w * 1.4;
      bokeh[o + 1] = (rand() - 0.5) * h * 1.4;
      bokeh[o + 2] = -7 + rand() * 7.5;
    }

    // Heart: filled parametric heart
    {
      const t = rand() * Math.PI * 2;
      const fill = Math.sqrt(rand());
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      heart[o] = heartX + hx * heartScale * fill;
      heart[o + 1] = heartY + hy * heartScale * fill;
      heart[o + 2] = (rand() - 0.5) * 0.5;
    }
  }

  return sets;
}

export function buildSeeds(count: number) {
  const rand = mulberry32(2024);
  const seeds = new Float32Array(count * 4);
  const axes = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    seeds[i * 4] = rand();
    seeds[i * 4 + 1] = rand();
    seeds[i * 4 + 2] = rand();
    seeds[i * 4 + 3] = rand();
    const u = rand() * 2 - 1;
    const a = rand() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    axes[i * 3] = s * Math.cos(a);
    axes[i * 3 + 1] = s * Math.sin(a);
    axes[i * 3 + 2] = u;
  }
  return { seeds, axes };
}
