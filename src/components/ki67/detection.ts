import type { Point, TumorROI, Ki67Nucleus, NucleusLabel } from "./types";

export interface DetectionParameters {
  nuclearThreshold: number;
  hematoxylinThreshold: number;
  dabThreshold: number;
  minArea: number;
  maxArea: number;
  positiveThreshold: number;
}

export const defaultDetectionParameters: DetectionParameters = {
  nuclearThreshold: 0.18,
  hematoxylinThreshold: 0.08,
  dabThreshold: 0.08,
  minArea: 20,
  maxArea: 3000,
  positiveThreshold: 0.18,
};

function pointInPolygon(point: Point, polygon: Point[]): boolean {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i];
    const b = polygon[j];

    const crosses =
      a.y > point.y !== b.y > point.y &&
      point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y + 1e-8) + a.x;

    if (crosses) inside = !inside;
  }

  return inside;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function getPixelScores(r: number, g: number, b: number) {
  const gray = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const darkness = 1 - gray;

  // RGB approximations only. This is not a calibrated H-DAB deconvolution.
  const hematoxylinScore = clamp01((b - r) / 255);
  const dabScore = clamp01((r - b) / 255);

  return { gray, darkness, hematoxylinScore, dabScore };
}

/**
 * Integral image allows fast local grayscale mean calculation.
 */
function createIntegralImage(
  gray: Float32Array,
  width: number,
  height: number,
): Float64Array {
  const stride = width + 1;
  const integral = new Float64Array((width + 1) * (height + 1));

  for (let y = 1; y <= height; y++) {
    let rowSum = 0;

    for (let x = 1; x <= width; x++) {
      rowSum += gray[(y - 1) * width + (x - 1)];
      integral[y * stride + x] = integral[(y - 1) * stride + x] + rowSum;
    }
  }

  return integral;
}

function localMean(
  integral: Float64Array,
  width: number,
  height: number,
  x: number,
  y: number,
  radius: number,
): number {
  const stride = width + 1;
  const x1 = Math.max(0, x - radius);
  const y1 = Math.max(0, y - radius);
  const x2 = Math.min(width - 1, x + radius);
  const y2 = Math.min(height - 1, y + radius);

  const sum =
    integral[(y2 + 1) * stride + (x2 + 1)] -
    integral[y1 * stride + (x2 + 1)] -
    integral[(y2 + 1) * stride + x1] +
    integral[y1 * stride + x1];

  return sum / ((x2 - x1 + 1) * (y2 - y1 + 1));
}

function convexHull(points: Point[]): Point[] {
  if (points.length <= 3) return points;

  const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);

  const cross = (o: Point, a: Point, b: Point) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower: Point[] = [];
  for (const p of sorted) {
    while (
      lower.length >= 2 &&
      cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0
    ) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper: Point[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (
      upper.length >= 2 &&
      cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0
    ) {
      upper.pop();
    }
    upper.push(p);
  }

  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

interface Component {
  pixels: number[];
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

/**
 * Find one connected mask component. 8-connectivity preserves diagonal
 * nuclear pixels; watershed-like splitting is applied afterward.
 */
function collectComponent(
  start: number,
  mask: Uint8Array,
  visited: Uint8Array,
  width: number,
  height: number,
): Component {
  const stack = [start];
  const pixels: number[] = [];
  visited[start] = 1;

  const startX = start % width;
  const startY = Math.floor(start / width);

  let minX = startX;
  let maxX = startX;
  let minY = startY;
  let maxY = startY;

  while (stack.length) {
    const index = stack.pop()!;
    pixels.push(index);

    const x = index % width;
    const y = Math.floor(index / width);

    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;

        const nx = x + dx;
        const ny = y + dy;

        if (nx < 1 || ny < 1 || nx >= width - 1 || ny >= height - 1) {
          continue;
        }

        const neighbor = ny * width + nx;
        if (!mask[neighbor] || visited[neighbor]) continue;

        visited[neighbor] = 1;
        stack.push(neighbor);
      }
    }
  }

  return { pixels, minX, minY, maxX, maxY };
}

/**
 * Approximate Euclidean distance-to-background inside a component using
 * repeated 8-neighbor relaxation. The result is used to find nuclear centers.
 */
function makeDistanceMap(
  component: Component,
  mask: Uint8Array,
  width: number,
  height: number,
): Map<number, number> {
  const distances = new Map<number, number>();
  const queue: number[] = [];

  for (const index of component.pixels) {
    const x = index % width;
    const y = Math.floor(index / width);

    let boundary = false;
    for (let dy = -1; dy <= 1 && !boundary; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const neighbor = (y + dy) * width + (x + dx);
        if (!mask[neighbor]) {
          boundary = true;
          break;
        }
      }
    }

    if (boundary) {
      distances.set(index, 1);
      queue.push(index);
    }
  }

  let head = 0;
  while (head < queue.length) {
    const index = queue[head++];
    const x = index % width;
    const y = Math.floor(index / width);
    const currentDistance = distances.get(index)!;

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 1 || ny < 1 || nx >= width - 1 || ny >= height - 1) {
          continue;
        }

        const neighbor = ny * width + nx;
        if (!mask[neighbor] || distances.has(neighbor)) continue;

        distances.set(
          neighbor,
          currentDistance + (dx !== 0 && dy !== 0 ? 1.414 : 1),
        );
        queue.push(neighbor);
      }
    }
  }

  return distances;
}

interface Seed {
  index: number;
  distance: number;
}

/**
 * Select distance-map peaks as candidate nucleus centers. Non-maximum
 * suppression prevents several nearby peaks within one nucleus.
 */
function findSeeds(
  component: Component,
  distanceMap: Map<number, number>,
  width: number,
  minArea: number,
): Seed[] {
  const candidates: Seed[] = [];

  for (const index of component.pixels) {
    const distance = distanceMap.get(index) ?? 0;
    if (distance < 2) continue;

    const x = index % width;
    const y = Math.floor(index / width);
    let isLocalMaximum = true;

    for (let dy = -1; dy <= 1 && isLocalMaximum; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const neighbor = (y + dy) * width + (x + dx);
        if ((distanceMap.get(neighbor) ?? 0) > distance) {
          isLocalMaximum = false;
          break;
        }
      }
    }

    if (isLocalMaximum) candidates.push({ index, distance });
  }

  candidates.sort((a, b) => b.distance - a.distance);

  const maxDistance = candidates[0]?.distance ?? 0;
  const minPeakDistance = Math.max(4, Math.sqrt(minArea) * 1.35);
  const seeds: Seed[] = [];

  for (const candidate of candidates) {
    // Ignore tiny peaks likely caused by staining texture or mask noise.
    if (candidate.distance < Math.max(2, maxDistance * 0.38)) continue;

    const x = candidate.index % width;
    const y = Math.floor(candidate.index / width);

    const tooClose = seeds.some((seed) => {
      const sx = seed.index % width;
      const sy = Math.floor(seed.index / width);
      return Math.hypot(x - sx, y - sy) < minPeakDistance;
    });

    if (!tooClose) seeds.push(candidate);
  }

  if (seeds.length === 0 && component.pixels.length > 0) {
    let best = component.pixels[0];
    let bestDistance = distanceMap.get(best) ?? 0;

    for (const index of component.pixels) {
      const distance = distanceMap.get(index) ?? 0;
      if (distance > bestDistance) {
        best = index;
        bestDistance = distance;
      }
    }

    seeds.push({ index: best, distance: bestDistance });
  }

  return seeds;
}

/**
 * Split a connected component into instances by multi-source distance
 * propagation. This is a lightweight watershed approximation, not a
 * full marker-controlled watershed implementation.
 */
function splitComponent(
  component: Component,
  seeds: Seed[],
  width: number,
): number[][] {
  if (seeds.length <= 1) return [component.pixels];

  const componentSet = new Set(component.pixels);
  const owner = new Map<number, number>();
  const queue: number[] = [];

  seeds.forEach((seed, seedIndex) => {
    owner.set(seed.index, seedIndex);
    queue.push(seed.index);
  });

  let head = 0;
  while (head < queue.length) {
    const index = queue[head++];
    const x = index % width;
    const y = Math.floor(index / width);
    const seedOwner = owner.get(index)!;

    const neighbors = [
      index - width,
      index - 1,
      index + 1,
      index + width,
      index - width - 1,
      index - width + 1,
      index + width - 1,
      index + width + 1,
    ];

    for (const neighbor of neighbors) {
      if (!componentSet.has(neighbor) || owner.has(neighbor)) continue;
      owner.set(neighbor, seedOwner);
      queue.push(neighbor);
    }
  }

  const parts = seeds.map(() => [] as number[]);
  for (const index of component.pixels) {
    const seedOwner = owner.get(index);
    if (seedOwner !== undefined) parts[seedOwner].push(index);
  }

  return parts.filter((part) => part.length > 0);
}

function makeBoundaryPolygon(pixels: number[], width: number): Point[] {
  const pixelSet = new Set(pixels);
  const boundary: Point[] = [];

  for (const index of pixels) {
    const x = index % width;
    const y = Math.floor(index / width);

    if (
      !pixelSet.has(index - 1) ||
      !pixelSet.has(index + 1) ||
      !pixelSet.has(index - width) ||
      !pixelSet.has(index + width)
    ) {
      boundary.push({ x, y });
    }
  }

  const hull = convexHull(boundary);
  if (hull.length >= 3) return hull;

  // Fallback for very small or degenerate candidates.
  const centerX =
    pixels.reduce((sum, i) => sum + (i % width), 0) / pixels.length;
  const centerY =
    pixels.reduce((sum, i) => sum + Math.floor(i / width), 0) / pixels.length;
  const radius = Math.max(2, Math.sqrt(pixels.length / Math.PI));

  return Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    return {
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius,
    };
  });
}

export function detectKi67Nuclei(
  image: HTMLImageElement,
  rois: TumorROI[],
  parameters: DetectionParameters = defaultDetectionParameters,
): Ki67Nucleus[] {
  if (
    !image.complete ||
    image.naturalWidth === 0 ||
    image.naturalHeight === 0
  ) {
    return [];
  }

  const width = image.naturalWidth;
  const height = image.naturalHeight;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  ctx.drawImage(image, 0, 0);

  let imageData: ImageData;
  try {
    imageData = ctx.getImageData(0, 0, width, height);
  } catch {
    return [];
  }

  const { data } = imageData;
  const includedROIs = rois.filter(
    (roi) => roi.included && roi.points.length >= 3,
  );
  if (!includedROIs.length) return [];

  const pixelCount = width * height;
  const gray = new Float32Array(pixelCount);
  const hScore = new Float32Array(pixelCount);
  const dabScoreMap = new Float32Array(pixelCount);

  for (let i = 0; i < pixelCount; i++) {
    const p = i * 4;
    const scores = getPixelScores(data[p], data[p + 1], data[p + 2]);
    gray[i] = scores.gray;
    hScore[i] = scores.hematoxylinScore;
    dabScoreMap[i] = scores.dabScore;
  }

  const integral = createIntegralImage(gray, width, height);
  const mask = new Uint8Array(pixelCount);
  const localRadius = Math.max(
    4,
    Math.min(12, Math.round(Math.min(width, height) / 250)),
  );
  const contrastThreshold = 0.075;

  // Stage 1: candidate nucleus mask. Color is evidence, not the final
  // positive/negative decision. Local contrast helps find pale nuclei.
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x;
      const darkness = 1 - gray[index];
      if (darkness < parameters.nuclearThreshold) continue;

      const contrast =
        localMean(integral, width, height, x, y, localRadius) - gray[index];
      const hasHematoxylin = hScore[index] >= parameters.hematoxylinThreshold;
      const hasDAB = dabScoreMap[index] >= parameters.dabThreshold;
      const hasLocalContrast = contrast >= contrastThreshold;

      if (!hasHematoxylin && !hasDAB && !hasLocalContrast) continue;

      const point = { x, y };
      if (!includedROIs.some((roi) => pointInPolygon(point, roi.points)))
        continue;

      mask[index] = 1;
    }
  }

  // Remove isolated one-pixel noise. Keep this conservative so pale nuclei
  // are not erased.
  const cleanedMask = new Uint8Array(mask);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x;
      if (!mask[index]) continue;

      let neighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          if (mask[(y + dy) * width + (x + dx)]) neighbors++;
        }
      }

      if (neighbors === 0) cleanedMask[index] = 0;
    }
  }

  const visited = new Uint8Array(pixelCount);
  const nuclei: Ki67Nucleus[] = [];

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const start = y * width + x;
      if (!cleanedMask[start] || visited[start]) continue;

      const component = collectComponent(
        start,
        cleanedMask,
        visited,
        width,
        height,
      );
      if (component.pixels.length < parameters.minArea) continue;

      const distanceMap = makeDistanceMap(
        component,
        cleanedMask,
        width,
        height,
      );
      const seeds = findSeeds(
        component,
        distanceMap,
        width,
        parameters.minArea,
      );
      const separatedParts = splitComponent(component, seeds, width);

      for (const part of separatedParts) {
        const area = part.length;
        if (area < parameters.minArea || area > parameters.maxArea) continue;

        let sumX = 0;
        let sumY = 0;
        let hSum = 0;
        let dabSum = 0;

        for (const index of part) {
          sumX += index % width;
          sumY += Math.floor(index / width);
          hSum += hScore[index];
          dabSum += dabScoreMap[index];
        }

        const centerX = sumX / area;
        const centerY = sumY / area;
        const hematoxylinScore = hSum / area;
        const dabScore = dabSum / area;

        const roiIds = includedROIs
          .filter((roi) =>
            pointInPolygon({ x: centerX, y: centerY }, roi.points),
          )
          .map((roi) => roi.id);

        // Stage 1 deliberately does not classify nuclei. These placeholder
        // values preserve the current Ki67Nucleus interface until Stage 2.
        const initialLabel: NucleusLabel = "negative";

        nuclei.push({
          id: `nucleus-${nuclei.length + 1}`,
          polygon: makeBoundaryPolygon(part, width),
          aiLabel: initialLabel,
          finalLabel: initialLabel,
          positiveConfidence: 0,
          negativeConfidence: 0,
          reviewed: false,
          dabScore,
          hematoxylinScore,
          area,
          excluded: false,
          roiIds,
        });
      }
    }
  }

  return nuclei;
}
