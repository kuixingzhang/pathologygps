import type { Ki67Nucleus } from "./types";

export function calculateKi67(nuclei: Ki67Nucleus[]) {
  const included = nuclei.filter((nucleus) => !nucleus.excluded);

  const positive = included.filter(
    (nucleus) => nucleus.finalLabel === "positive",
  ).length;

  const negative = included.filter(
    (nucleus) => nucleus.finalLabel === "negative",
  ).length;

  const denominator = positive + negative;

  const index = denominator > 0 ? (positive / denominator) * 100 : null;

  return {
    positive,
    negative,
    numerator: positive,
    denominator,
    index,
    excluded: nuclei.length - included.length,
  };
}
