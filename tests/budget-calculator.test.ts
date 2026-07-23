import { describe, expect, it } from "vitest";
import { addRanges, applyBuffer, calculateInsurance } from "../src/lib/budget-calculator";

describe("budget calculator", () => {
  it("adds category ranges", () => {
    expect(addRanges([{ low: 100, high: 200 }, { low: 50, high: 80 }]))
      .toEqual({ low: 150, high: 280 });
  });

  it("applies a percentage buffer", () => {
    expect(applyBuffer(1000, 10)).toBe(1100);
  });

  it("calculates percentage-based insurance", () => {
    expect(calculateInsurance(8000, 7.5)).toBe(600);
  });
});
