import type { FluidSectionTone } from './fluidThemes';

export type FluidTextureMode =
  | 'ribbon'
  | 'silk-wave'
  | 'marble'
  | 'aurora-silk'
  | 'quartz-marble';

export type RGB = readonly [number, number, number];

export interface FluidTexturePreset {
  tone: FluidSectionTone;
  mode: FluidTextureMode;
  /** Four clean analogous luminous stops: deep shadow -> mid body -> luminous core -> pearl sheen */
  palette: readonly [RGB, RGB, RGB, RGB];
  /** Angular silk/marble orientation in radians */
  angle: number;
  /** Slow liquid drift speed */
  speed: number;
  /** Specular silk crest intensity (0..1) */
  sheen: number;
  /** Specular border highlight accent hex */
  rimHighlight: string;
}

/**
 * Original procedural Silk Ribbon & Liquid Marble presets.
 * Every palette stays strictly within a clean, pure analogous arc with high pearl luminance
 * so real-time animated gradients remain crystal-clear and never mix into muddy gray/brown.
 */
export const FLUID_TEXTURE_PRESETS: Record<FluidSectionTone, FluidTexturePreset> = {
  // Hero Showcase: Pearlescent Sky -> Azure -> Periwinkle -> Soft Orchid Silk Ribbons
  hero: {
    tone: 'hero',
    mode: 'ribbon',
    palette: [
      [22, 42, 92],     // Deep Sapphire Velvet
      [56, 189, 248],   // Luminous Glacier Sky
      [165, 180, 252],  // Crystal Periwinkle
      [245, 208, 254],  // Pearl Orchid Sheen
    ],
    angle: 0.42,
    speed: 0.34,
    sheen: 0.56,
    rimHighlight: '#BAE6FD',
  },
  // 01 核心战役: Glacial Silk Drapery (Arctic Cyan, Azure, Sapphire, Frost Pearl)
  azure: {
    tone: 'azure',
    mode: 'silk-wave',
    palette: [
      [12, 52, 118],    // Clean Deep Cobalt
      [14, 165, 233],   // Pure Ocean Sky
      [103, 232, 249],  // Crystal Glacier Cyan
      [224, 242, 254],  // Pearl Ice Crest
    ],
    angle: 0.55,
    speed: 0.32,
    sheen: 0.58,
    rimHighlight: '#7DD3FC',
  },
  // 02 三端转译: Prism Liquid Marble (Deep Iris, Periwinkle, Crystal Violet, Lavender Pearl)
  iris: {
    tone: 'iris',
    mode: 'marble',
    palette: [
      [42, 28, 108],    // Royal Indigo Base
      [109, 98, 246],   // Electric Periwinkle
      [192, 132, 252],  // Clear Prism Orchid
      [243, 232, 255],  // Soft Pearl Mist
    ],
    angle: -0.35,
    speed: 0.28,
    sheen: 0.54,
    rimHighlight: '#DDD6FE',
  },
  // 03 职业履历: Aurora Jade Silk (Deep Teal, Pure Mint, Ice Sky, Frost Aqua)
  mint: {
    tone: 'mint',
    mode: 'aurora-silk',
    palette: [
      [11, 68, 78],     // Deep Glacier Teal
      [20, 184, 166],   // Pure Aurora Teal
      [94, 234, 212],   // Luminous Seafoam Mint
      [207, 250, 254],  // Crystal Frost Aqua
    ],
    angle: 0.32,
    speed: 0.30,
    sheen: 0.55,
    rimHighlight: '#99F6E4',
  },
  // 04 操盘体系: Rose Quartz Marble (Deep Berry Rose, Coral Blossom, Clear Rose, Pearl Blush)
  peach: {
    tone: 'peach',
    mode: 'quartz-marble',
    palette: [
      [88, 22, 64],     // Clean Velvet Berry
      [236, 72, 153],   // Pure Luminous Rose
      [251, 113, 133],  // Clear Coral Blossom
      [255, 228, 236],  // Champagne Rose Pearl
    ],
    angle: -0.45,
    speed: 0.29,
    sheen: 0.54,
    rimHighlight: '#FECDD3',
  },
  // Footer Horizon: Prismatic Aurora Ribbon
  footer: {
    tone: 'footer',
    mode: 'ribbon',
    palette: [
      [30, 34, 88],     // Twilight Indigo
      [96, 165, 250],   // Crystal Sky
      [192, 132, 252],  // Luminous Lavender
      [253, 164, 175],  // Rose Pearl Highlight
    ],
    angle: 0.28,
    speed: 0.26,
    sheen: 0.52,
    rimHighlight: '#E9D5FF',
  },
};

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Evaluates a smooth 4-stop color ramp from [0..1] + additive pearl specular gloss.
 */
function samplePalette(
  palette: readonly [RGB, RGB, RGB, RGB],
  value: number,
  gloss: number
): [number, number, number] {
  const v = clamp01(value) * 3;
  const idx = v >= 3 ? 2 : Math.floor(v);
  const f = v - idx;
  // Smoothstep interpolation avoids banding between silk folds
  const s = f * f * (3 - 2 * f);
  const c0 = palette[idx];
  const c1 = palette[idx + 1];

  const r = lerp(c0[0], c1[0], s);
  const g = lerp(c0[1], c1[1], s);
  const b = lerp(c0[2], c1[2], s);

  const pearl = clamp01(gloss);
  return [
    Math.round(lerp(r, 255, pearl * 0.42)),
    Math.round(lerp(g, 255, pearl * 0.42)),
    Math.round(lerp(b, 255, pearl * 0.44)),
  ];
}

/**
 * Original procedural pixel shader for Silk Ribbons, Liquid Marble, and Aurora Silk folds.
 * Pure, deterministic, zero-dependency, and designed for smooth real-time slow flow.
 */
export function sampleFluidColor(
  preset: FluidTexturePreset,
  u: number,
  v: number,
  time: number
): [number, number, number] {
  const t = time * preset.speed;
  const cosA = Math.cos(preset.angle);
  const sinA = Math.sin(preset.angle);

  // Centered, rotated normalized coordinates
  const cx = u - 0.5;
  const cy = v - 0.5;
  const x = cx * cosA - cy * sinA;
  const y = cx * sinA + cy * cosA;

  let field = 0.5;
  let gloss = 0;

  if (preset.mode === 'ribbon') {
    // Sweeping iridescent silk ribbons with luminous specular folds
    const wave1 = Math.sin(x * 4.4 + Math.sin(y * 3.1 + t * 0.9) * 1.15 - t * 0.7);
    const wave2 = Math.cos(y * 5.2 - x * 2.1 + Math.sin(x * 3.6 - t * 0.6) * 0.95 + t * 0.5);
    const fold = Math.sin((x * 2.8 + y * 3.4) + wave1 * 0.85 + wave2 * 0.55);
    field = 0.5 + 0.34 * fold + 0.16 * wave1;
    // Narrow specular ribbon ridge along silk crest
    const ridge = Math.pow(Math.max(0, 1 - Math.abs(fold)), 3.2);
    gloss = ridge * preset.sheen;
  } else if (preset.mode === 'silk-wave') {
    // Glacial layered silk drapery with sweeping diagonal satin creases
    const drift = Math.sin(x * 3.2 - t * 0.8) * 0.75 + Math.cos(y * 2.8 + t * 0.55) * 0.55;
    const pleat1 = Math.sin(y * 6.4 + x * 2.2 + drift * 1.45 - t * 0.65);
    const pleat2 = Math.cos(x * 4.8 - y * 3.2 + pleat1 * 0.65 + t * 0.45);
    field = 0.52 + 0.30 * pleat1 + 0.18 * pleat2;
    const crest = Math.pow(Math.max(0, (pleat1 + 1) * 0.5), 4.0);
    gloss = crest * preset.sheen * 0.85;
  } else if (preset.mode === 'marble' || preset.mode === 'quartz-marble') {
    // 2-pass organic domain-warped liquid marble veins (inspired by MeltKit Marble look)
    const freq = preset.mode === 'quartz-marble' ? 3.5 : 3.1;
    const qx = Math.sin(x * freq + t * 0.7) + Math.cos(y * (freq * 1.15) - t * 0.55);
    const qy = Math.cos(x * (freq * 1.05) - t * 0.5) + Math.sin(y * freq + t * 0.65);

    const rx = Math.sin((x + 0.28 * qx) * 4.3 - t * 0.45) + Math.cos((y + 0.28 * qy) * 3.7 + t * 0.4);
    const ry = Math.cos((x - 0.24 * qy) * 3.8 + t * 0.35) + Math.sin((y + 0.26 * qx) * 4.6 - t * 0.5);

    const veinSignal = Math.sin((x * 4.2 + y * 3.1) + rx * 1.05 + ry * 0.85);
    // Sharp bright marble veins with soft velvet body
    const softBody = (veinSignal + 1) * 0.5;
    const sharpVein = Math.pow(Math.max(0, 1 - Math.abs(veinSignal)), 3.6);

    field = clamp01(softBody * 0.76 + sharpVein * 0.38);
    gloss = sharpVein * preset.sheen;
  } else {
    // `aurora-silk`: Undulating fluid aurora curtains with pearlescent liquid folds
    const curtain = Math.sin(x * 4.6 + Math.sin(y * 2.6 + t * 0.75) * 1.3 - t * 0.6);
    const shimmer = Math.cos(x * 2.4 + y * 5.4 + curtain * 0.9 + t * 0.5);
    const veil = Math.sin(y * 3.8 - x * 3.1 + shimmer * 0.8 - t * 0.45);
    field = 0.5 + 0.28 * curtain + 0.14 * shimmer + 0.10 * veil;
    const ribbonCrest = Math.pow(Math.max(0, 1 - Math.abs(curtain - 0.2)), 3.0);
    gloss = ribbonCrest * preset.sheen;
  }

  return samplePalette(preset.palette, field, gloss);
}
