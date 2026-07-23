import type { BudgetRange } from "./types";

export function addRanges(ranges: BudgetRange[]): BudgetRange {
  return ranges.reduce(
    (total, range) => ({
      low: total.low + range.low,
      high: total.high + range.high
    }),
    { low: 0, high: 0 }
  );
}

export function midpoint(range: BudgetRange): number {
  return (range.low + range.high) / 2;
}

export function applyBuffer(total: number, percentage: number): number {
  if (percentage < 0) throw new Error("Buffer percentage cannot be negative.");
  return total * (1 + percentage / 100);
}

export function calculateInsurance(insuredTripCost: number, percentage = 7.5): number {
  if (insuredTripCost < 0) throw new Error("Insured trip cost cannot be negative.");
  return insuredTripCost * (percentage / 100);
}
