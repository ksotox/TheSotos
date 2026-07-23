import type { BundleInput } from "./types";

export function compareBundle(input: BundleInput) {
  const separateTotal = input.flightTotal + input.hotelCheckoutTotal + input.separateExtras;
  const bundleEffectiveTotal = input.bundleQuote + input.bundleExcludedCosts;
  const difference = separateTotal - bundleEffectiveTotal;

  let result: "bundle-lower" | "separate-lower" | "tie";
  if (Math.abs(difference) < 1) result = "tie";
  else result = difference > 0 ? "bundle-lower" : "separate-lower";

  return {
    separateTotal,
    bundleEffectiveTotal,
    difference: Math.abs(difference),
    result
  };
}
