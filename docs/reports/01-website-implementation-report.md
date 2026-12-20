# 1. Website Implementation Report

**Project:** `keepers-adventure-website`  
**Date:** 17 December 2026  
**Status:** Implemented locally — **not deployed**

## Summary

The public Keepers Adventures marketing site was built in the dedicated Next.js 16 repo. Brand tokens match Vision 2030 / mobile / admin (`#121212`, `#FF6B00`, Manrope + Cormorant). Official logos and curated Keepers media were copied into `public/`. Content that depends on the Express API uses new public read endpoints; when the API is offline, empty / error states render without inventing trips, sponsors, or reviews.

## What was built

| Area | Status |
|------|--------|
| Design system + global shell | Implemented |
| Homepage (10 art-directed sections) | Implemented |
| Adventures list + detail | Implemented |
| Community, Academy, Garage, Sponsors, About, Contact | Implemented |
| Privacy + Terms (API with static fallback) | Implemented |
| SEO (metadata, OG, sitemap, robots) | Implemented |
| Public Express API `/api/public/*` | Implemented in admin-portal backend |
| Production `npm run build` | **Passed** (local) |
| Live deployment | **Not done** |
| Verified against running backend | **Not verified** (API unreachable during build session) |

## Architecture

- **Frontend:** Next.js App Router, React 19, Tailwind 4, TypeScript  
- **Data:** Server-side `fetch` to Express `KEEPERS_API_URL` (default `http://localhost:4000/api`)  
- **CMS reuse:** Sponsors, gallery, documents, academy manuals, published trips via Admin-managed Postgres  
- **Auth:** No member JWT on the marketing site. Adventure registration CTA directs users to membership / Keepers App.

## Run locally

```bash
# Terminal A — API
cd keepers-admin-portal/backend && npm run dev

# Ensure CORS includes http://localhost:3001

# Terminal B — Website
cd keepers-adventure-website
cp .env.example .env.local
npm run dev   # http://localhost:3001
```
