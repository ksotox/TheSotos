import type { CarAdvisorInput } from "./types";

export function adviseCar(input: CarAdvisorInput) {
  const taxiTotal = input.totalTaxiRides * input.taxiCostPerRideForParty;
  const rentalTotal =
    input.rentalDays * input.dailyRentalRate +
    input.rentalFees +
    input.ferryAndParking;

  let practicalityScore = 0;
  if (input.island === "st-croix") practicalityScore += 3;
  if (input.island === "st-john") practicalityScore += 2;
  if (input.island === "st-thomas") practicalityScore += 1;
  if (input.island === "water-island") practicalityScore -= 2;
  if (input.area.toLowerCase().includes("cruz bay")) practicalityScore -= 1;
  if (input.area.toLowerCase().includes("charlotte amalie")) practicalityScore -= 1;
  if (input.excursionDays >= 3) practicalityScore += 2;
  if (!input.comfortableDrivingLeft) practicalityScore -= 3;

  const rentalSavings = taxiTotal - rentalTotal;
  let recommendation:
    | "car-unnecessary"
    | "partial-rental"
    | "full-rental"
    | "compare-closely";

  if (!input.comfortableDrivingLeft && taxiTotal <= rentalTotal * 1.25) {
    recommendation = "car-unnecessary";
  } else if (practicalityScore >= 4 && rentalSavings >= -150) {
    recommendation = input.rentalDays >= 4 ? "full-rental" : "partial-rental";
  } else if (rentalSavings > 150) {
    recommendation = "partial-rental";
  } else if (taxiTotal + 100 < rentalTotal) {
    recommendation = "car-unnecessary";
  } else {
    recommendation = "compare-closely";
  }

  return {
    taxiTotal,
    rentalTotal,
    rentalSavings,
    practicalityScore,
    recommendation
  };
}
