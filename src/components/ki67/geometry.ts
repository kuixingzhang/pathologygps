import type { Box, Nucleus, Pt } from "./types";

/** Area, centroid and bounding box of a polygon. */
export function measurePolygon(P: Pt[]): { A: number; cx: number; cy: number; box: Box } {
  let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < P.length; i++) {
    const [x0, y0] = P[i];
    const [x1, y1] = P[(i + 1) % P.length];
    minx = Math.min(minx, x0); maxx = Math.max(maxx, x0);
    miny = Math.min(miny, y0); maxy = Math.max(maxy, y0);
    const c = x0 * y1 - x1 * y0;
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c;
  }
  a /= 2;
  return {
    A: Math.abs(a) || 1,
    cx: a ? cx / (6 * a) : (minx + maxx) / 2,
    cy: a ? cy / (6 * a) : (miny + maxy) / 2,
    box: [minx, miny, maxx, maxy],
  };
}

export function circlePolygon(x: number, y: number, r: number, steps = 24): Pt[] {
  return Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2;
    return [x + r * Math.cos(t), y + r * Math.sin(t)] as Pt;
  });
}

export function pointInPolygon(x: number, y: number, P: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i];
    const [xj, yj] = P[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * The nucleus under a point. When outlines overlap the smallest wins; a click that misses every
 * outline by a little still picks the nearest centre, which makes small nuclei easier to hit.
 */
export function pickNucleus(nuclei: Nucleus[], x: number, y: number, medianRadius: number): Nucleus | null {
  let best: Nucleus | null = null;
  for (const n of nuclei) {
    const b = n.box;
    if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
    if (pointInPolygon(x, y, n.P) && (!best || n.A < best.A)) best = n;
  }
  if (best) return best;
  let bestDist = Math.max(8, medianRadius * 0.9);
  for (const n of nuclei) {
    const d = Math.hypot(n.cx - x, n.cy - y);
    if (d < bestDist) { bestDist = d; best = n; }
  }
  return best;
}
