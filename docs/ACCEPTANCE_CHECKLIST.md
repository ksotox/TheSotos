# Acceptance Checklist

## Trip integrity

- [ ] December 20–25, 2026 remains the default requested trip.
- [ ] The site states five lodging nights and two adults.
- [ ] CMH and STT remain the default route.
- [ ] All five source-guide destination areas remain available.

## Price integrity

- [ ] Every price has a quality label.
- [ ] Every dated price has a checked date.
- [ ] Scenario values are never described as current or live.
- [ ] Indicative values are described as cached estimates.
- [ ] Monthly averages are not treated as exact Christmas-week quotes.
- [ ] Bundle results include excluded costs.
- [ ] Minimum-stay charges are entered as actually billed.

## Functionality

- [ ] Fare grid classifies relative to the displayed dataset.
- [ ] Requested dates are highlighted.
- [ ] Chart has a textual data summary.
- [ ] Budget calculator updates without reloading.
- [ ] Bundle comparator updates without reloading.
- [ ] Car advisor shows taxi and rental totals.
- [ ] Lodging comparator shows category totals.
- [ ] Print layout hides navigation and controls.

## Accessibility

- [ ] Keyboard focus is visible.
- [ ] Forms have labels.
- [ ] Results announce changes with `aria-live`.
- [ ] Tables have headings.
- [ ] Color is not the only way price classes are explained.
- [ ] Pages work at 320 px width.

## Security

- [ ] No API key exists in source, history or `dist/`.
- [ ] `.env` is ignored.
- [ ] Raw provider responses are ignored.
- [ ] GitHub Actions uses secrets.
- [ ] External links use safe attributes.
- [ ] No personal or payment data is collected.

## Build

- [ ] `npm run validate:data`
- [ ] `npm run test`
- [ ] `npm run check`
- [ ] `npm run build`
- [ ] GitHub Pages deployment succeeds.
