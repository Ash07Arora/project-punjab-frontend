# Project Punjab — Frontend prototype

A dependency-free, static multipage frontend for a public research dashboard. The visual direction is a dark, editorial interface with Liquid Glass inspired navigation and controls. Glass effects stay on the functional layer; data panels use darker, clearer surfaces to keep long labels and caveats readable, following Apple's [materials guidance](https://developer.apple.com/design/human-interface-guidelines/materials).

## Pages

- `index.html` — overview, latest research links, interactive district guide and quick search.
- `research.html` — searchable indicator library with topic, district, year, geography and source-type filters.
- `detail.html?id=indicator-001` — source detail with expandable method, geography, period and provenance panels.
- `district.html?name=amritsar` — district profile and statewide context.
- `data/catalog.json` — static sample feed generated from `research/indicator-catalog.csv`.

## Preview locally

From this folder, run:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. The catalog is loaded with `fetch`, so use a local web server rather than opening the HTML file directly.

## Backend handoff

`app.js` currently reads `data/catalog.json`. A backend can serve the same JSON shape from an API endpoint and replace that fetch path. Each record includes an `id`, `topic`, `indicator`, `value`, `unit`, `reference_period`, `geography`, `geographyType`, `source_title`, `source_url`, `caveat`, and `verification_status`. Keep value, unit, definition, source and geography together. The prototype deliberately shows no district values unless a record's `geographyType` is `District` and the source actually supports that district.

The district marker map is an illustrative navigation schematic, not an authoritative boundary file. Replace it with a licensed, maintained Punjab district geometry before presenting it as a data map. Replace static latest-update cards with the backend release feed when available.

## Files

- `styles.css` — theme, responsive layout, accessibility and reduced-motion rules.
- `app.js` — map selection, query/filter state, source detail and district routing.
- `research/` — research dossier, the 100-source assessment/register, and indicator catalog.

All displayed numeric examples should be checked against their linked source before publication. Some catalog notes explicitly mark a primary-table check as pending.
