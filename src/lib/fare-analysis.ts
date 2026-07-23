import type { FareClass, FarePoint } from "./types";

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1]! + sorted[middle]!) / 2
    : sorted[middle]!;
}

export function classifyFare(
  price: number | null,
  comparablePrices: Array<number | null>,
  lowerRatio = 0.9,
  higherRatio = 1.1
): FareClass {
  if (price === null || !Number.isFinite(price)) return "insufficient";
  const valid = comparablePrices.filter(
    (value): value is number => typeof value === "number" && Number.isFinite(value)
  );
  const midpoint = median(valid);
  if (midpoint === null || valid.length < 5) return "insufficient";
  if (price <= midpoint * lowerRatio) return "lower";
  if (price >= midpoint * higherRatio) return "higher";
  return "typical";
}

export function classifyFarePoints(points: FarePoint[]): Array<FarePoint & { classification: FareClass }> {
  const prices = points.map((point) => point.pricePerPerson);
  return points.map((point) => ({
    ...point,
    classification: classifyFare(point.pricePerPerson, prices)
  }));
}

export function findExtremes(points: FarePoint[]) {
  const valid = points.filter(
    (point): point is FarePoint & { pricePerPerson: number } =>
      typeof point.pricePerPerson === "number" && Number.isFinite(point.pricePerPerson)
  );
  if (valid.length === 0) return { cheapest: null, mostExpensive: null };
  const sorted = [...valid].sort((a, b) => a.pricePerPerson - b.pricePerPerson);
  return { cheapest: sorted[0]!, mostExpensive: sorted.at(-1)! };
}
