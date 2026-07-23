import fs from "node:fs/promises";
import path from "node:path";

const API_URL = "https://partners.api.skyscanner.net/apiservices/v3/flights/indicative/search";
const apiKey = process.env.SKYSCANNER_API_KEY;

if (!apiKey) {
  console.log("SKYSCANNER_API_KEY is not configured. Keeping checked-in snapshots unchanged.");
  process.exit(0);
}

const market = process.env.SKYSCANNER_MARKET ?? "US";
const locale = process.env.SKYSCANNER_LOCALE ?? "en-US";
const currency = process.env.SKYSCANNER_CURRENCY ?? "USD";

const body = {
  query: {
    market,
    locale,
    currency,
    dateTimeGroupingType: "DATE_TIME_GROUPING_TYPE_BY_DATE",
    queryLegs: [
      {
        originPlace: { queryPlace: { iata: "CMH" } },
        destinationPlace: { queryPlace: { iata: "STT" } },
        dateRange: {
          startDate: { year: 2026, month: 12, day: 1 },
          endDate: { year: 2026, month: 12, day: 1 }
        }
      },
      {
        originPlace: { queryPlace: { iata: "STT" } },
        destinationPlace: { queryPlace: { iata: "CMH" } },
        dateRange: {
          startDate: { year: 2026, month: 12, day: 1 },
          endDate: { year: 2026, month: 12, day: 1 }
        }
      }
    ]
  }
};

const response = await fetch(API_URL, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-api-key": apiKey
  },
  body: JSON.stringify(body)
});

if (!response.ok) {
  const text = await response.text();
  throw new Error(`Skyscanner indicative request failed (${response.status}): ${text.slice(0, 500)}`);
}

const raw = await response.json();
const rawDir = path.resolve("src/data/raw");
await fs.mkdir(rawDir, { recursive: true });
const timestamp = new Date().toISOString().replaceAll(":", "-");
const output = path.join(rawDir, `skyscanner-indicative-${timestamp}.json`);
await fs.writeFile(output, JSON.stringify(raw, null, 2));

console.log(`Saved raw indicative response to ${output}.`);
console.log("Next: implement and review a provider-specific normalizer before publishing values to flight-snapshots.json.");
