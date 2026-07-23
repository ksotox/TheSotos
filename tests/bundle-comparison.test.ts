import { describe, expect, it } from "vitest";
import { compareBundle } from "../src/lib/bundle-comparison";

describe("bundle comparison", () => {
  it("includes excluded bundle costs", () => {
    const result = compareBundle({
      flightTotal: 1800,
      hotelCheckoutTotal: 4200,
      separateExtras: 200,
      bundleQuote: 5600,
      bundleExcludedCosts: 300
    });
    expect(result.separateTotal).toBe(6200);
    expect(result.bundleEffectiveTotal).toBe(5900);
    expect(result.result).toBe("bundle-lower");
  });
});
