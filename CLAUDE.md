# CLAUDE.md — Standing Instructions for Claude Code

## Project mission

Build and maintain a trustworthy, mobile-first interactive guide for a two-adult U.S. Virgin Islands honeymoon from Columbus, Ohio, December 20–25, 2026.

## Immutable trip facts

- Check-in / outbound planning date: December 20, 2026
- Check-out / return planning date: December 25, 2026
- Five lodging nights
- Two adults
- Primary route: CMH to STT
- Five comparison areas: St. John, St. Thomas East End/Red Hook, St. Croix, Water Island and Charlotte Amalie

Do not change these defaults unless a new user request explicitly changes them. Flexible dates may be compared around the defaults, but the requested dates must remain highlighted.

## Trust rules

1. Never invent a current price.
2. Never label demonstration data as live, indicative or observed.
3. Every price must carry a source type, checked date, currency, unit and quality label.
4. Monthly hotel averages are not exact Christmas-week quotes.
5. A bundle recommendation requires complete comparable totals.
6. A transportation recommendation must show all assumptions and both compared totals.
7. Do not rank a destination as universally best.
8. Preserve neutral wording and explain tradeoffs.
9. Never expose API secrets in browser code or committed files.
10. Do not add affiliate tracking without a visible disclosure.

## Engineering rules

- Use Astro static output and TypeScript.
- Keep business logic in `src/lib/`; components must not contain duplicate formulas.
- Keep source data in JSON and validate it before building.
- Add or update tests for every calculation or classification change.
- Use semantic HTML, visible focus states and keyboard-operable controls.
- Support GitHub project-site base paths using `import.meta.env.BASE_URL`.
- Keep pages useful without JavaScript where practical.
- Avoid unnecessary dependencies.
- Keep the design refined, calm and honeymoon-appropriate rather than flashy.
- Do not commit generated `dist/`, raw API responses or `.env`.

## Workflow

For every implementation phase:

1. Read `ARCHITECTURE.md`, `DATA_SOURCES.md` and the relevant source JSON.
2. State the files that will change.
3. Implement the smallest coherent phase.
4. Run:
   - `npm run validate:data`
   - `npm run test`
   - `npm run check`
   - `npm run build`
5. Fix all failures before proceeding.
6. Summarize behavior changes, data changes and remaining limitations.

## Skyscanner integration

- Direct search links may be generated client-side.
- Indicative and live API calls require approved partner access.
- Store `SKYSCANNER_API_KEY` only in GitHub Actions secrets or a protected server-side runtime.
- The indicative API is for exploratory date comparison and may return cached prices.
- Live search requires create/poll behavior.
- Do not publish raw responses. Normalize, validate, timestamp and review them first.
- Preserve self-transfer/protected-transfer information when live results are added.

## Definition of done

A change is done only when it is tested, accessible, base-path safe, source-labeled and free of exposed secrets.
