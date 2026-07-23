# USVI Honeymoon Interactive Guide

A static-first Astro website and Claude Code architecture for a two-person U.S. Virgin Islands honeymoon from Columbus, Ohio, December 20–25, 2026.

## Included

- Neutral island comparison
- Skyscanner and Google Flights search links
- Flexible-date fare heatmap and trend-chart demonstration
- Clear live / indicative / observed / scenario labels
- Flight-and-hotel bundle comparator
- Car-rental decision engine
- All-inclusive vs. hotel vs. villa calculator
- Editable total honeymoon budget
- GitHub Pages deployment workflow
- Controlled optional Skyscanner indicative-data retrieval
- Unit tests and data validation
- Claude Code master prompt and standing instructions

## Important data warning

The checked-in flexible-date matrix is synthetic demonstration data. It exists to test interface behavior and is visibly labeled. It is not live, indicative or bookable airfare.

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Quality checks

```bash
npm run quality
```

This runs JSON validation, Vitest, Astro type checking and the production build.

## GitHub Pages deployment

1. Create a GitHub repository.
2. Upload this project and push to `main`.
3. Open **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.
5. The `deploy-pages.yml` workflow will build and deploy the site.
6. Open the workflow result or the Pages settings to obtain the public URL.

The Astro config automatically detects the repository name from `GITHUB_REPOSITORY` and sets the project-site base path.

## Optional Skyscanner setup

1. Obtain approved Skyscanner API access.
2. Add a repository Actions secret named `SKYSCANNER_API_KEY`.
3. Run the **Refresh flight-price source data** workflow manually.
4. Review the raw response locally.
5. Implement and test the provider normalizer before promoting any values to public JSON.

The current refresh script intentionally does not auto-publish raw API values.

## Claude Code

Start Claude Code in the repository and give it:

```text
Read CLAUDE.md, ARCHITECTURE.md and CLAUDE_CODE_MASTER_PROMPT.md. Complete Phase 1 only. Run all required quality commands and report the results.
```

## Primary documents

- `ARCHITECTURE.md`
- `CLAUDE.md`
- `CLAUDE_CODE_MASTER_PROMPT.md`
- `DATA_SOURCES.md`
- `docs/GITHUB_SETUP.md`
- `docs/IMPLEMENTATION_ROADMAP.md`
- `docs/ACCEPTANCE_CHECKLIST.md`
