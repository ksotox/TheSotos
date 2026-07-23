import fs from "node:fs";
import path from "node:path";

const required = [
  "trip.json",
  "destinations.json",
  "budgets.json",
  "flight-snapshots.json",
  "lodging-model.json",
  "transport.json",
  "activities.json",
  "methodology.json"
];

const dataDir = path.resolve("src/data");
let failures = 0;

for (const filename of required) {
  const fullPath = path.join(dataDir, filename);
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing ${filename}`);
    failures++;
    continue;
  }
  try {
    JSON.parse(fs.readFileSync(fullPath, "utf8"));
    console.log(`Valid JSON: ${filename}`);
  } catch (error) {
    console.error(`Invalid JSON: ${filename}`, error);
    failures++;
  }
}

const flightData = JSON.parse(fs.readFileSync(path.join(dataDir, "flight-snapshots.json"), "utf8"));
for (const point of flightData.scenarioMatrix ?? []) {
  if (point.quality !== "planning-scenario") {
    console.error("Scenario matrix contains a point without the planning-scenario quality label.");
    failures++;
  }
}

if (failures > 0) process.exit(1);
console.log("Data validation passed.");
