import { Color } from "three";

type Triple = [string, string, string];

/** One palette per formation: vale, rain, garlands, orbits, bokeh, heart. */
const formationHex: Triple[] = [
  ["#f6d6d6", "#e7a3b3", "#e5c27c"],
  ["#f8dedd", "#e4a7b5", "#ecd59c"],
  ["#f2a531", "#e9741f", "#f7d046"],
  ["#d97a90", "#e7c47c", "#b8283f"],
  ["#f1d4d1", "#e3c69a", "#c96b82"],
  ["#e58aa0", "#f6e1de", "#e2bd6c"],
];

/** One palette per ritual, in the order of the rituals list. */
const ritualHex: Triple[] = [
  ["#f3c9cc", "#c96b82", "#e2bd6c"],
  ["#f6c12f", "#f09a1d", "#fbe27a"],
  ["#6f9a4a", "#ef8a2a", "#d4416b"],
  ["#e0457b", "#f2b134", "#ff7a59"],
  ["#d6342f", "#f29a26", "#e8c25a"],
  ["#b8283f", "#f2a531", "#e2bd6c"],
  ["#fff2ec", "#f3c9cc", "#c96b82"],
  ["#e8c47a", "#f6e1de", "#c96b82"],
];

const toColors = (set: Triple[]) => set.map((t) => t.map((h) => new Color(h)) as [Color, Color, Color]);

export const formationPalettes = toColors(formationHex);
export const ritualPalettes = toColors(ritualHex);

export const formationSize = [1, 0.9, 1.15, 0.85, 0.75, 0.95];
export const formationAlpha = [0.85, 0.75, 0.6, 0.8, 0.45, 0.92];
