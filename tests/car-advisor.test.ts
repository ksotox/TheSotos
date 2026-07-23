import { describe, expect, it } from "vitest";
import { adviseCar } from "../src/lib/car-advisor";

describe("car advisor", () => {
  it("can prefer taxis for a town-centered traveler uncomfortable driving left", () => {
    const result = adviseCar({
      island: "st-thomas",
      area: "Charlotte Amalie",
      totalTaxiRides: 6,
      taxiCostPerRideForParty: 30,
      rentalDays: 5,
      dailyRentalRate: 120,
      rentalFees: 150,
      ferryAndParking: 0,
      excursionDays: 1,
      comfortableDrivingLeft: false
    });
    expect(result.recommendation).toBe("car-unnecessary");
  });

  it("recognizes St. Croix vehicle practicality", () => {
    const result = adviseCar({
      island: "st-croix",
      area: "Beach area outside Christiansted",
      totalTaxiRides: 14,
      taxiCostPerRideForParty: 45,
      rentalDays: 5,
      dailyRentalRate: 80,
      rentalFees: 120,
      ferryAndParking: 0,
      excursionDays: 4,
      comfortableDrivingLeft: true
    });
    expect(["full-rental", "partial-rental"]).toContain(result.recommendation);
  });
});
