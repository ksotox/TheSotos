import type { FarePoint, PriceQuality } from "./types";
import flightSnapshots from "../data/flight-snapshots.json";
import budgets from "../data/budgets.json";
import lodgingModel from "../data/lodging-model.json";

/**
 * Typed views over the source JSON.
 *
 * A JSON import widens string literals to `string` and arrays to `T[]`, so the
 * raw data does not line up with the domain types the pages and `src/lib`
 * functions expect. This module is the single seam where that raw data is
 * narrowed to the intended shapes. The values themselves are validated by
 * `scripts/validate-data.ts` before the build, so the narrowing is safe.
 */

/** A `[low, high]` range as stored in the source JSON. */
export type Range = [number, number];

export interface BudgetProfile {
  id: string;
  label: string;
  categories: Record<string, number[]>;
  total: Range;
}

export interface LodgingBand {
  id: string;
  label: string;
  nightly: Range;
  fiveNightAllIn: Range;
}

export const scenarioMatrix: FarePoint[] = flightSnapshots.scenarioMatrix.map((point) => ({
  ...point,
  quality: point.quality as PriceQuality
}));

export const budgetProfiles: BudgetProfile[] = budgets.profiles.map((profile) => ({
  id: profile.id,
  label: profile.label,
  categories: profile.categories,
  total: profile.total as Range
}));

export const lodgingBands: LodgingBand[] = lodgingModel.planningBands.map((band) => ({
  id: band.id,
  label: band.label,
  nightly: band.nightly as Range,
  fiveNightAllIn: band.fiveNightAllIn as Range
}));
