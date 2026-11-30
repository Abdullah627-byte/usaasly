# Usaasly

Astro (static) + Tailwind v4 + local JSON data. Live at https://usaasly.com.

## Layout

```
usaasly/
├── public/                   robots.txt, _headers, _redirects, logos, OG images
├── scripts/check-seo.mjs     post-build SEO guard (runs as part of the build)
├── src/
│   ├── data/                 tools.json (catalog), pricing-pages.json (verified pricing pages)
│   ├── config/site.ts        site flags, indexed tools, related links
│   ├── lib/                  catalog, pricing page and SEO helpers
│   ├── layouts/Layout.astro  header, meta tags, canonical, OG, JSON-LD
│   ├── components/
│   ├── pages/                index, compare, stack-builder, tool/, alternatives/, sitemap.xml, llms.txt
│   └── scripts/              vanilla TS: search, quiz, dock, compare, stack
└── astro.config.mjs  tsconfig.json  package.json
```

## Setup

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # builds dist/ and fails if the SEO checks fail
```

## Deploy (Cloudflare Workers Builds)

Build command: `npm run build`; deploy command: `npx wrangler deploy` (settings in `wrangler.jsonc`); env `NODE_VERSION=22`. Pushes to `main` deploy automatically. Other branches upload a preview version.

There is no scheduled rebuild. Titles that include the current year are set at build time, so deploy once at the start of a new year.

Prices are checked by hand: update `pricing-data.md`, `tools.json` and `pricing-pages.json` together.

## Directory

`src/data/tools.json` holds the tool catalog (55 tools) with: `id, name, slug, logo, category, best_for_usecase, starting_price, price_per_user, hidden_limits, has_free_tier, is_open_source, rating, ai_model, pros, cons, website_url`.
Each tool gets a page at `/tool/<slug>/`. Other pages: `/` (search, ⌘K, quiz, category pills, compare dock), `/compare/` (up to 6 tools + team-size cost calculator, shareable via `?tools=a,b&team=10`), `/stack-builder/`.

The header toggle "Show Open-Source / Free Only" sets `<html data-free-only>`; CSS hides every element with `data-free="false"` (`is_open_source` is false and `starting_price` > 0). All interactivity is vanilla TypeScript with no framework.

`scripts/build-catalog.mjs <dir>` can regenerate `tools.json` and the monogram logos in `public/logos/` from JSON-Lines part files. It still expects exactly 50 tools, so update that count before using it.

Note: prices and limits are editorial snapshots and should be re-verified against vendor pricing pages before launch.
