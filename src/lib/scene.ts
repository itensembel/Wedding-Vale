/**
 * Shared, mutable state read every frame by the WebGL scene.
 * DOM code writes to it; nothing here triggers React renders.
 */
export const scene = {
  ritual: -1,
  heroProgress: 0,
  pointer: { x: 0, y: 0 },
  pointerActive: false,
  reduced: false,
};

export const FORMATION = {
  vale: 0,
  rain: 1,
  garlands: 2,
  orbits: 3,
  bokeh: 4,
  heart: 5,
} as const;

export type FormationName = keyof typeof FORMATION;
