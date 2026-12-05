# SnapID Content Site (`snapid.ldtiger.com`)

Standalone Astro static content site for **SnapID — Passport & ID Photo Studio** (iOS), modeled on the multi-language SEO architecture of `sublive.ldtiger.com`.

## Architecture

- **Framework**: Astro 5 + `@astrojs/sitemap` (zero client framework bloat, static HTML output)
- **Languages (9)**: `en` (`/`), `ja`, `ko`, `es`, `de`, `fr`, `pt-br`, `zh-tw`, `zh-cn` with full `hreflang` alternates, `canonical` links, and `og:locale` metadata
- **SEO Guides (15 × 9 locales = 135 guide pages + 9 homepages = 144 static pages)**:
  - Structured `SoftwareApplication`, `HowTo`, and `FAQPage` JSON-LD on every page
  - Interactive 4-step workflow preview & category filter on homepage
  - Auto light/dark theme (`prefers-color-scheme`)
- **Privacy & Deployment**: Static output (`dist/`) ready for Cloudflare Pages with security/caching `_headers` and `robots.txt`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Cloudflare Pages Settings

- **Framework preset**: Astro
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node version**: `20` (set `NODE_VERSION=20` in Environment Variables if needed)
- **Custom domain**: `snapid.ldtiger.com`
