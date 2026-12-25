# Digital Frog

Website for **Digital Frog**, an AI-first product studio: AI & automation, mobile and web apps,
product design and growth marketing. Live at [digitalfrog.io](https://digitalfrog.io).

## Stack

- Next.js (App Router), exported as a static site (`output: "export"`)
- React, Bootstrap 5, CSS Modules, react-icons
- Light and dark themes (`data-theme` on `<html>`)
- Google Tag Manager with Consent Mode v2
- Served by nginx in Docker; deployed to EC2 by GitHub Actions on push to `main`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Configuration

Build-time environment variables (all optional):

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://digitalfrog.io` | Canonical URLs, sitemap, structured data |
| `NEXT_PUBLIC_GTM_ID` | `GTM-NKQ4Z7DZ` | Tag Manager container; `off` disables tracking |
| `NEXT_PUBLIC_LEAD_API_URL` | `https://api.digitalfrog.io/api` | Lead form endpoint (`POST /form/submit`, multipart) |

## Project layout

```
src/
  app/                 routes (one folder per page), shared components in app/components
  app/<service>/data.js  content for each service page, rendered by components/ServicePage
  config/              site settings and per-page SEO (seo.js)
  lib/                 helpers (lead form submission)
  styles/              CSS Modules
public/                images, fonts, video
```

## Deployment

`docker build` runs `npm ci && npm run build` and copies `out/` into an nginx image using
`nginx.conf`. Pushing to `main` triggers `.github/workflows/deploy.yml`.
