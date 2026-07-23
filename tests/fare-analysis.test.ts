import { describe, expect, it } from "vitest";
import { classifyFare, findExtremes, median } from "../src/lib/fare-analysis";

describe("fare analysis", () => {
  it("calculates odd and even medians", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it("classifies relative to the matrix median", () => {
    const prices = [600, 700, 800, 900, 1000];
    expect(classifyFare(600, prices)).toBe("lower");
    expect(classifyFare(800, prices)).toBe("typical");
    expect(classifyFare(1000, prices)).toBe("higher");
  });

  it("requires enough comparable prices", () => {
    expect(classifyFare(500, [500, 600])).toBe("insufficient");
  });

  it("finds the least and most expensive points", () => {
    const points = [
      { departure: "2026-12-20", return: "2026-12-25", nights: 5, pricePerPerson: 900, currency: "USD", quality: "planning-scenario" as const },
      { departure: "2026-12-19", return: "2026-12-25", nights: 6, pricePerPerson: 700, currency: "USD", quality: "planning-scenario" as const }
    ];
    const extremes = findExtremes(points);
    expect(extremes.cheapest?.pricePerPerson).toBe(700);
    expect(extremes.mostExpensive?.pricePerPerson).toBe(900);
  });
});
