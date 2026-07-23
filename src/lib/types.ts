export type PriceQuality =
  | "live"
  | "indicative"
  | "dated-route-observation"
  | "dated-nearby-date-observation"
  | "planning-scenario"
  | "user-entered";

export interface FarePoint {
  departure: string;
  return: string;
  nights: number;
  pricePerPerson: number | null;
  currency: string;
  quality: PriceQuality;
  isRequestedDates?: boolean;
}

export type FareClass = "lower" | "typical" | "higher" | "insufficient";

export interface BudgetRange {
  low: number;
  high: number;
}

export interface CarAdvisorInput {
  island: "st-thomas" | "st-john" | "st-croix" | "water-island";
  area: string;
  totalTaxiRides: number;
  taxiCostPerRideForParty: number;
  rentalDays: number;
  dailyRentalRate: number;
  rentalFees: number;
  ferryAndParking: number;
  excursionDays: number;
  comfortableDrivingLeft: boolean;
}

export interface BundleInput {
  flightTotal: number;
  hotelCheckoutTotal: number;
  separateExtras: number;
  bundleQuote: number;
  bundleExcludedCosts: number;
}
