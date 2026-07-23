# Data Sources and Integration Notes

## Source-guide basis

The repository's trip facts, destination categories, planning ranges and neutral framing come from:

- `docs/source/USVI_Honeymoon_Guide_Dec_20-25_2026_Updated.md`
- Original seven-page user-provided USVI honeymoon PDF

The checked-in source guide was researched on July 22, 2026. It explicitly states that exact December 20–25 airfare was not consistently exposed through indexed metasearch pages.

## Official technical sources

### GitHub Pages

- GitHub Pages is static hosting for HTML, CSS and JavaScript from a repository.
- A custom GitHub Actions workflow may build and deploy a static-site generator.
- Pages deployments use `configure-pages`, `upload-pages-artifact` and `deploy-pages`.
- The deployment job requires `pages: write` and `id-token: write`.

Documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Astro

Astro can generate a static, prerendered site and supports GitHub Pages project subpaths through the `site` and `base` configuration values.

Documentation:
- https://docs.astro.build/en/guides/deploy/github/
- https://docs.astro.build/en/reference/configuration-reference/

### Skyscanner

The Indicative Prices API is intended for exploratory date or location comparisons. Its lowest-seen prices are cached and may be up to four days old. It should not be described as live.

The Flights Live Prices API uses a create/poll workflow and returns current searchable/bookable itineraries. Session tokens expire, and shortlisted prices may require a refresh flow.

Documentation:
- https://developers.skyscanner.net/docs/flights-indicative-prices/overview
- https://developers.skyscanner.net/docs/flights-indicative-prices/quick-start
- https://developers.skyscanner.net/docs/flights-indicative-prices/use-cases
- https://developers.skyscanner.net/docs/flights-live-prices/overview
- https://developers.skyscanner.net/docs/flights-live-prices/quick-start
- https://developers.skyscanner.net/docs/flights-live-prices/refresh-prices
- https://developers.skyscanner.net/docs/flights-live-prices/booking-types

## Provider-access limitation

Skyscanner Travel API access is not assumed. The repository works without a key using:

- direct search links
- source-guide observations
- user-entered current quotes
- visibly labeled demonstration data for interface testing

Configure an approved key as a GitHub Actions secret named `SKYSCANNER_API_KEY`. Do not use a `PUBLIC_` prefix.

## Review policy

A provider response must not be copied directly to public JSON. It must be:

1. Saved as raw transient input.
2. Parsed by a provider-specific adapter.
3. Validated.
4. Labeled with source quality and checked time.
5. Reviewed.
6. Promoted into a versioned public snapshot.
