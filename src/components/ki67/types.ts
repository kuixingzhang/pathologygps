export interface Point {
  x: number;
  y: number;
}

export interface TumorROI {
  id: string;
  name: string;
  points: Point[];
  included: boolean;
}

export type NucleusLabel = "positive" | "negative";

export interface Ki67Nucleus {
  id: string;

  // Nucleus boundary
  polygon: Point[];

  // AI classification
  aiLabel: NucleusLabel;

  // Final pathologist-reviewed classification
  finalLabel: NucleusLabel;

  // Positive and negative staining evidence scores, 0-1
  positiveConfidence: number;
  negativeConfidence: number;

  // Whether the pathologist has manually reviewed this nucleus
  reviewed: boolean;

  // Normalized DAB score, 0-1
  dabScore: number;

  // Approximate hematoxylin signal, 0-1
  hematoxylinScore: number;

  // Candidate area in pixels
  area: number;

  // Tumor/background selection
  excluded: boolean;

  // ROI membership
  roiIds: string[];
}
