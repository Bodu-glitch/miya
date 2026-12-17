import type React from "react";

export interface MenuPageTheme {
  baseRgb: [number, number, number];
  glowRgb: [number, number, number];
  isLight: boolean;
}

const themeCache = new Map<string, MenuPageTheme>();
const pendingCache = new Map<string, Promise<MenuPageTheme | null>>();

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function getLuminance([r, g, b]: [number, number, number]): number {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function analyzeImage(img: HTMLImageElement): MenuPageTheme | null {
  try {
    const size = 48;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    const edgePixels: [number, number, number][] = [];
    let accentR = 0;
    let accentG = 0;
    let accentB = 0;
    let accentWeight = 0;

    const ring = 6;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const a = data[idx + 3];
        if (a < 128) continue;

        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        const isEdge = x < ring || x >= size - ring || y < ring || y >= size - ring;
        if (isEdge) {
          edgePixels.push([r, g, b]);
        }

        // Sample colorful/accent pixels across the page for a subtle ambient glow
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const sat = maxC - minC;
        if (sat > 24) {
          const w = sat * sat;
          accentR += r * w;
          accentG += g * w;
          accentB += b * w;
          accentWeight += w;
        }
      }
    }

    if (edgePixels.length === 0) return null;

    // First pass: rough average of edge pixels
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    for (const [r, g, b] of edgePixels) {
      sumR += r;
      sumG += g;
      sumB += b;
    }
    const meanR = sumR / edgePixels.length;
    const meanG = sumG / edgePixels.length;
    const meanB = sumB / edgePixels.length;

    // Second pass: robust weighted average (down-weight outlier photos/text touching the edge)
    let wSumR = 0;
    let wSumG = 0;
    let wSumB = 0;
    let wTotal = 0;
    for (const [r, g, b] of edgePixels) {
      const dist = Math.hypot(r - meanR, g - meanG, b - meanB);
      const w = 1 / (1 + (dist / 48) ** 2);
      wSumR += r * w;
      wSumG += g * w;
      wSumB += b * w;
      wTotal += w;
    }

    const baseRgb: [number, number, number] = [
      clampByte(wSumR / wTotal),
      clampByte(wSumG / wTotal),
      clampByte(wSumB / wTotal),
    ];

    const glowRgb: [number, number, number] =
      accentWeight > 0
        ? [
            clampByte(accentR / accentWeight),
            clampByte(accentG / accentWeight),
            clampByte(accentB / accentWeight),
          ]
        : [
            clampByte(baseRgb[0] + 24),
            clampByte(baseRgb[1] + 18),
            clampByte(baseRgb[2] + 14),
          ];

    const isLight = getLuminance(baseRgb) > 152;
    return { baseRgb, glowRgb, isLight };
  } catch {
    return null;
  }
}

export function extractMenuPageTheme(url: string): Promise<MenuPageTheme | null> {
  if (typeof window === "undefined") return Promise.resolve(null);

  const cached = themeCache.get(url);
  if (cached) return Promise.resolve(cached);

  const pending = pendingCache.get(url);
  if (pending) return pending;

  const promise = new Promise<MenuPageTheme | null>((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const theme = analyzeImage(img);
      if (theme) themeCache.set(url, theme);
      pendingCache.delete(url);
      resolve(theme);
    };
    img.onerror = () => {
      pendingCache.delete(url);
      resolve(null);
    };
    img.src = url;
  });

  pendingCache.set(url, promise);
  return promise;
}

export function blendMenuPageThemes(themes: MenuPageTheme[]): MenuPageTheme | null {
  if (themes.length === 0) return null;
  if (themes.length === 1) return themes[0];

  const count = themes.length;
  const baseRgb: [number, number, number] = [
    clampByte(themes.reduce((s, t) => s + t.baseRgb[0], 0) / count),
    clampByte(themes.reduce((s, t) => s + t.baseRgb[1], 0) / count),
    clampByte(themes.reduce((s, t) => s + t.baseRgb[2], 0) / count),
  ];
  const glowRgb: [number, number, number] = [
    clampByte(themes.reduce((s, t) => s + t.glowRgb[0], 0) / count),
    clampByte(themes.reduce((s, t) => s + t.glowRgb[1], 0) / count),
    clampByte(themes.reduce((s, t) => s + t.glowRgb[2], 0) / count),
  ];

  return {
    baseRgb,
    glowRgb,
    isLight: getLuminance(baseRgb) > 152,
  };
}

export function getMenuStageStyle(
  theme: MenuPageTheme | null,
  variant: "section" | "stage" = "stage"
): React.CSSProperties | undefined {
  if (!theme) return undefined;
  const [r, g, b] = theme.baseRgb;
  const [gr, gg, gb] = theme.glowRgb;

  // Slightly deepen the outer section so the inner flipbook frame still has subtle depth
  const delta = variant === "section" ? (theme.isLight ? -10 : -8) : 0;
  const sr = clampByte(r + delta);
  const sg = clampByte(g + delta);
  const sb = clampByte(b + delta);

  const glowAlpha = theme.isLight ? 0.14 : 0.22;

  return {
    backgroundColor: `rgb(${sr}, ${sg}, ${sb})`,
    backgroundImage: `radial-gradient(ellipse at top, rgba(${gr}, ${gg}, ${gb}, ${glowAlpha}), transparent 68%)`,
  };
}
