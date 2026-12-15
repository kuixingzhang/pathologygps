export type Pt = [number, number];
export type Box = [number, number, number, number]; // minX, minY, maxX, maxY

/** "pos" / "neg" / "exclude" is the final call; the AI only ever proposes pos or neg. */
export type Cls = "pos" | "neg" | "exclude";

/** One nucleus as returned by the Python back end (coordinates in the analysed image's pixels). */
export interface ApiNucleus {
  score: number;
  area: number;
  rescued: boolean;
  poly: number[][];
}

export interface ApiResult {
  engine: string;
  width: number;
  height: number;
  upscale: number;
  rescued: number;
  nuclei: ApiNucleus[];
  deepliif_scoring?: Record<string, number | string> | null;
}

/** A nucleus in the browser: polygon scaled to the displayed image, plus the user's edit. */
export interface Nucleus {
  id: number;
  score: number | null; // brown-pixel fraction from the AI; null for nuclei the user added
  rescued: boolean;
  manual: boolean;
  override: Cls | null; // null = use the AI call
  P: Pt[];
  A: number; // area, px^2
  cx: number;
  cy: number;
  box: Box;
}

export type Action =
  | { kind: "set"; id: number; from: Cls | null; to: Cls | null }
  | { kind: "add"; n: Nucleus };

export type Tool = "pos" | "neg" | "exclude" | "auto" | "addpos" | "addneg";
