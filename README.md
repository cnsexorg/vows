# vows

Thin Astro shell for **vows.cnsex.org** (Vows door / 誓之门).

This repo intentionally contains no `src/pages/`, `src/components/`, or `src/styles/`. Pages, layouts, routing, schema, and styles come from `@shan-you-mu/core`; copy lives in `@shan-you-mu/content`; image records live in `@shan-you-mu/images`.

## Files

- `site.config.mjs` — domain, names, tagline, accent
- `astro.config.mjs` — Astro config; registers the shared integration
- `public/CNAME` — custom domain
- `.github/workflows/deploy.yml` — calls `shan-you-mu/core/.github/workflows/deploy-static.yml`

## Build

```bash
npm install
npm run build
```

Astro 7.4.x requires Node `>=22.23.4`.
