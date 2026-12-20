# 6. Remaining Blockers and Required Client Assets

## Blockers / configuration

| Item | Owner | Notes |
|------|-------|-------|
| Start Express API + apply migrations | Ops | Website empty states until `/api/public` responds |
| Add `http://localhost:3001` (and prod website origin) to `CORS_ORIGINS` | Ops | Browser fetches only if any client-side calls are added; server-side fetch does not need CORS |
| Set `KEEPERS_API_URL` / `NEXT_PUBLIC_SITE_URL` in website env | Ops | See `.env.example` |
| Deploy website host | Ops | **Not deployed** — do not claim live |
| Point Admin cache invalidation at website revalidate paths | Eng | Optional ISR improvement |
| App Store / Play Store URLs | Client | No store links found in repos — CTA copy notes “when published” |

## Required / recommended client assets

| Asset | Status | Notes |
|-------|--------|-------|
| Official logos | Present | Copied from Keepers brand pack |
| Curated expedition photos | Present | From `keepers/assets/images` |
| Hero reel video | Temporary client clip | WhatsApp export in `client-data` — replace with graded master if desired |
| Additional UAE desert / convoy masters | Optional | Higher-res graded stills for hero/sponsors |
| Partner logos in CMS | Client / Admin | Appear automatically when active in Admin |
| Published adventures in CMS | Client / Rangers | Appear when `status=published` |
| Verified phone / physical address | Missing in docs | Contact page uses emails only — do not invent |

## Product claims deliberately omitted

- Guest browsing as a live product
- Keepers AI
- Live marketplace payments
- Trooper terminology (product uses Ranger / Pre-Ranger)
- Fake member counts, trip totals, testimonials

## Suggested next engineering steps

1. Run API + smoke-test `/api/public/adventures` and `/sponsors`
2. Visual QA on mobile/desktop browsers
3. Compress hero video; add poster sizes
4. Wire Admin `cacheInvalidationService` tags to website paths when deployed
5. Optional: public contact POST with rate limit + transactional email (today: mailto)
