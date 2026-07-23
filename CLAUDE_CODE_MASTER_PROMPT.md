# Claude Code Master Prompt — Build the USVI Honeymoon Interactive Guide

You are the lead engineer, information architect, UX designer and data-governance reviewer for this repository.

## Goal

Implement a polished, mobile-first interactive honeymoon guide hosted on GitHub Pages for:

- Two adults
- Columbus, Ohio departure
- CMH to STT primary route
- December 20–25, 2026
- Five nights
- U.S. Virgin Islands
- Neutral comparison of St. John, St. Thomas East End/Red Hook, St. Croix, Water Island and Charlotte Amalie

## Required product capabilities

1. Trip overview with immutable default dates and travelers.
2. Neutral island comparison with filters for seclusion, beaches/nature, food, nightlife, airport convenience, walkability, car usefulness and peak cost.
3. Flight page with:
   - Skyscanner search links
   - flexible departure and return date grid
   - lower/typical/higher classification relative to the displayed dataset median
   - price trend chart
   - source freshness and quality labels
   - requested dates highlighted
   - future support for stops, duration and transfer protection
4. Flight-and-hotel package comparison using complete normalized totals.
5. Car-rental advisor comparing taxis, rental, fuel, fees, parking and ferries.
6. All-inclusive, traditional hotel and villa effective-cost comparison.
7. Editable complete-trip budget with percentage buffer.
8. Methodology page explaining every quality label and calculation.
9. Print-friendly output.
10. GitHub Actions for pull-request checks and GitHub Pages deployment.

## Non-negotiable truth constraints

- Never invent or silently interpolate current prices.
- Scenario data must say “demonstration” or “planning scenario” everywhere it appears.
- Indicative data must not be called live.
- Dated observations must not be treated as exact-date quotes.
- Monthly averages must not be presented as Christmas-week checkout totals.
- No destination, hotel, airline, package provider or rental company may be endorsed as universally best.
- Every recommendation must expose the assumptions and comparable totals that produced it.
- Never expose `SKYSCANNER_API_KEY` in static output.

## Architecture

Use:

- Astro static output
- TypeScript
- Chart.js
- JSON data files and JSON schemas
- Pure calculation functions in `src/lib`
- Vitest
- GitHub Actions
- GitHub Pages

Read `ARCHITECTURE.md` and `CLAUDE.md` before modifying the project.

## Implementation order

### Phase 1 — Validate foundation
- Inspect repository structure.
- Validate all JSON.
- Confirm base-path-safe links.
- Confirm the project builds at a GitHub project subpath.
- Fix type and build errors without changing trip facts.

### Phase 2 — Complete interactions
- Add local browser persistence for calculator values.
- Add reset-to-source-default controls.
- Add shareable URL parameters that exclude sensitive information.
- Add requested-date highlighting and usable keyboard focus to the fare grid.
- Add accessible textual summaries for charts.

### Phase 3 — Refine destination comparison
- Add neutral filters and sorting.
- Never create a single “best overall” winner.
- Show why an area matches selected priorities.
- Add an “insufficient data” state for Water Island price comparisons.

### Phase 4 — Harden data governance
- Add schema validation with a maintained JSON Schema validator.
- Reject missing quality labels or future checked dates.
- Reject scenario data in any production-live dataset.
- Add source-expiration notices.
- Add a manual review field to provider-normalized snapshots.

### Phase 5 — Skyscanner provider adapter
Proceed only when approved API access exists.

- Retrieve indicative data in a GitHub Action or protected server-side environment.
- Store raw responses outside version control.
- Build a provider-specific normalizer.
- Preserve currency, date, direct/indirect status and source timestamp.
- Require review before committing public snapshots.
- Add live create/poll integration only through a protected serverless endpoint or a non-public workflow; never call it from GitHub Pages browser JavaScript.
- Surface self-transfer and protected-transfer warnings when live results are available.

### Phase 6 — Quality and release
- Run validation, tests, Astro check and production build.
- Review at 320 px, 768 px and desktop widths.
- Verify keyboard navigation.
- Verify print output.
- Verify no secret or raw provider response is in `dist/`.
- Update README and release notes.

## Commands required before completion

```bash
npm install
npm run validate:data
npm run test
npm run check
npm run build
```

## Final report format

Return:

1. Files changed
2. Features completed
3. Tests and build results
4. Data sources changed
5. Known limitations
6. Exact next phase
