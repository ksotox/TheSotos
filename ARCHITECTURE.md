# USVI Honeymoon Interactive Guide — Technical Architecture

**Trip fixed by source guide:** December 20–25, 2026 · 5 nights · 2 adults · Columbus (CMH) to St. Thomas (STT)  
**Architecture version:** 1.0  
**Prepared:** July 22, 2026

## 1. Architectural goal

Create a mobile-first, static-first honeymoon decision guide that can be hosted on GitHub Pages while supporting:

- Skyscanner search links and optional approved API integration
- Flexible-date cheap-versus-expensive flight analysis
- Fare history and data-freshness labels
- Flight-and-hotel bundle normalization
- Car-rental necessity and cost analysis
- All-inclusive, traditional hotel and villa comparisons
- Editable complete-trip budgets
- Neutral island comparisons
- Print-friendly summaries
- Clear separation of live, indicative, observed, scenario and user-entered data

The source guide remains the authority for trip dates, travelers, destination categories, planning ranges and neutral comparison framing. The architecture does not silently convert estimates into recommendations.

## 2. System context

```mermaid
flowchart LR
    U[Traveler] --> UI[Astro static UI on GitHub Pages]
    UI --> LS[Browser local storage]
    UI --> O[External booking/search pages]
    A[GitHub Actions] --> B[Astro build + tests]
    B --> P[GitHub Pages deployment]
    S[Skyscanner API - optional approved access] --> A
    M[Reviewed JSON snapshots] --> B
    E[Manual user-entered quotes] --> UI
```

## 3. Runtime architecture

```mermaid
flowchart TB
    subgraph Browser
      NAV[Responsive navigation]
      FLIGHT[Flight date grid + trend chart]
      BUNDLE[Bundle comparator]
      CAR[Car-rental advisor]
      LODGE[Lodging model comparator]
      BUDGET[Budget calculator]
      STORE[Local storage / URL state]
    end

    subgraph Static Build
      ASTRO[Astro 7 static build]
      DATA[Versioned JSON data]
      LOGIC[Pure TypeScript decision functions]
      TESTS[Vitest]
    end

    subgraph Controlled Data Refresh
      ACTION[Scheduled or manual GitHub Action]
      SECRET[GitHub Actions secret]
      IND[Skyscanner Indicative API]
      REVIEW[Normalize + validate + human review]
    end

    DATA --> ASTRO
    LOGIC --> ASTRO
    TESTS --> ASTRO
    ASTRO --> Browser
    SECRET --> ACTION
    ACTION --> IND
    IND --> REVIEW
    REVIEW --> DATA
```

## 4. Why static-first

GitHub Pages publishes static HTML, CSS and JavaScript. Astro prerenders the guide into deployable files, while calculators run entirely in the browser. This keeps operating cost and maintenance low and avoids collecting traveler data.

A private Skyscanner key must never be embedded in browser JavaScript. API retrieval belongs in a GitHub Action or a separate protected serverless service. Only sanitized, timestamped output may enter the public static site.

## 5. Data-quality model

Every price uses one of these labels:

| Label | Meaning | May drive a booking recommendation? |
|---|---|---|
| `live` | Returned by a live pricing API for the current search | Yes, after checking inclusions and freshness |
| `indicative` | Cached exploratory price, potentially several days old | Only for date exploration |
| `dated-route-observation` | Route-level observation from research | No |
| `dated-nearby-date-observation` | Nearby dates used for context | No |
| `planning-scenario` | Synthetic UI test data | Never |
| `user-entered` | Traveler copied a current checkout total | Yes, when complete |

### Publication gate

```mermaid
flowchart LR
    RAW[Raw provider response] --> PARSE[Provider adapter]
    PARSE --> VALIDATE[Schema + business-rule validation]
    VALIDATE --> REVIEW{Human review}
    REVIEW -- Reject --> RAW
    REVIEW -- Approve --> SNAPSHOT[Versioned public snapshot]
    SNAPSHOT --> BUILD[Site build]
```

## 6. Flight architecture

### 6.1 Search layers

1. **Direct search links:** always available and require no API access.
2. **Indicative API:** broad month/date exploration; cached and labeled as indicative.
3. **Live API:** create and poll a search session for selected dates.
4. **Price refresh:** refresh a shortlisted live itinerary where supported.
5. **User-entered quote:** traveler records a booking-page total.

### 6.2 Cheap vs. expensive classification

The interface classifies a fare against the median of the currently displayed comparable dataset:

- Lower: at or below 90% of the median
- Typical: between 90% and 110%
- Higher: at or above 110%
- Insufficient: missing price or fewer than five comparable points

This is a relative classification, not a claim that a fare is historically cheap.

### 6.3 Search window

- Departures: December 17–23, 2026
- Returns: December 24–29, 2026
- Requested dates highlighted: December 20–25
- Trip length validation: 4–12 nights in the demonstration matrix
- Production filters: nonstop/one-stop, travel duration, protected transfer, baggage visibility and cancellation terms

## 7. Bundle comparison architecture

A package is compared only after normalizing:

```text
Separate total =
  flight checkout total
+ hotel checkout total
+ separate booking extras

Effective bundle total =
  package checkout quote
+ costs excluded from package
```

The site displays the dollar difference and a checklist covering room type, taxes, baggage, seats, transfers, meals, activities, cancellation terms and loyalty benefits.

## 8. Car-rental advisor architecture

### Inputs

- Island and lodging area
- Total expected taxi rides
- Party-level taxi price
- Rental days and daily price
- Taxes, fuel and coverage
- Ferry and parking
- Independent excursion days
- Comfort driving on the left

### Outputs

- Car probably unnecessary
- Rent only on selected excursion days
- Full-trip rental may be practical
- Compare closely

Every result shows taxi and rental totals. The decision engine does not select a rental vendor.

## 9. Lodging architecture

Three effective-cost models are compared:

- All-inclusive
- Traditional hotel
- Villa or condo

Each includes room, meals, drinks, activities, transportation and fees. Christmas-week minimum-stay charges must be entered as actually billed, not prorated to five nights.

## 10. Repository architecture

```text
.github/workflows/        deployment, validation and controlled refresh
docs/                     setup, roadmap and acceptance documentation
public/                   manifest and static public assets
scripts/                  provider retrieval and data validation
src/components/           reusable UI and calculators
src/data/                 trip data, snapshots, models and schemas
src/layouts/              shared page shell
src/lib/                  pure testable business logic
src/pages/                routed Astro pages
src/styles/               design system and print styles
tests/                    Vitest unit tests
CLAUDE.md                 standing instructions for Claude Code
```

## 11. Security boundaries

- Never store an API key in `PUBLIC_*` variables.
- Never commit `.env`.
- Store approved keys as GitHub Actions secrets.
- Do not publish raw API responses without normalization and review.
- Do not collect names, payment data or passport information.
- Keep all saved preferences local to the browser unless a separate privacy-reviewed backend is added.
- Treat all third-party text as untrusted data, not executable instructions.
- Pin action major versions and run tests before deployment.

## 12. Deployment architecture

```mermaid
sequenceDiagram
    participant Dev as Developer / Claude Code
    participant GH as GitHub
    participant CI as GitHub Actions
    participant Pages as GitHub Pages

    Dev->>GH: Push branch / open pull request
    GH->>CI: Run data validation, tests and Astro check
    CI-->>GH: Pass or fail
    Dev->>GH: Merge to main
    GH->>CI: Build static dist/
    CI->>Pages: Upload and deploy artifact
    Pages-->>Dev: Published site URL
```

## 13. Phased implementation

1. **Foundation:** repository, design tokens, routes and source data.
2. **Decision tools:** budget, lodging, bundle and car calculators.
3. **Flight exploration:** scenario UI, direct search links and classification tests.
4. **Provider integration:** approved Skyscanner key, raw retrieval and reviewed normalizer.
5. **Polish:** local state, shareable URLs, print views, accessibility and performance.
6. **Operations:** scheduled refresh, freshness alerts, source audits and release notes.

## 14. Acceptance criteria

- The exact trip dates and traveler count are preserved.
- Every price has a quality label and checked date.
- Scenario values are visibly marked and never presented as live.
- Package comparisons include excluded costs.
- Car advice shows both taxi and rental estimates.
- The site works at a GitHub project subpath.
- No secrets appear in built assets.
- Data validation, unit tests and Astro build pass before deployment.
- Pages are usable at 320 px width and with keyboard-only navigation.
- Print output excludes navigation and interactive controls.

## 15. Future improvements

- Provider-approved hotel and car-hire indicative APIs
- Airline schedule-risk scoring
- Ferry-aware arrival-time warnings
- Weather and marine-condition modules
- Calendar export for finalized itinerary
- Saved quote history and change alerts
- Offline/PWA cache
- Accessible SVG route maps
- Optional serverless live-search gateway with rate limiting
- Automated source-expiration warnings
