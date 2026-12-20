# Keepers Adventures — Website & Admin Portal Content Control Audit

**Audit date:** 20 December 2026  
**Audit type:** Read-only. No website code, Admin Portal code, migrations, database records, or deployments were changed.  
**Live website inspected:** https://keepers-adventure-website.vercel.app/  
**Local website inspected:** http://localhost:3001 (current source)  
**Public API inspected:** https://keepers-admin-portal.onrender.com/api and http://localhost:4000/api  
**Admin Portal source:** `D:\Mobie-Apps\keepers-admin-portal`  
**Website source:** `D:\Mobie-Apps\keepers-adventure-website`

## How to read this audit

Two website states exist and must not be mixed:

| Surface | What it is | What this audit found |
|---|---|---|
| Live Vercel site | Currently public | Older deployment. No Past Adventures section, no `/join/[tripId]`, legal pages still render CMS `demo-1.0` copy, Dec 2026 trips still appear as current adventures. |
| Local website source | Current implementation, not deployed | Past/Upcoming split, Join Adventure flow, and legal fallback renderer exist. Local `.env` points at the production Onrender API. |

Classifications below describe the **current website source**, with live-site differences called out where they change what a visitor currently sees.

Write tests (edit title, replace image, publish, unpublish, delete) were **not executed**. The brief forbade changing database records. Those behaviours are **unverified**.

## Classification key

| Code | Meaning |
|---|---|
| A | Fully admin-controlled: admin can create, edit, publish, unpublish, and manage the website content. |
| B | Partially admin-controlled: some content is dynamic, other fields or actions need a developer. |
| C | API-driven: content comes from an existing backend module, website-specific management is limited. |
| D | Hardcoded: embedded in website code; requires a code change or deployment. |
| E | Not implemented: no working admin control or website integration. |

## End-to-end flow that actually exists

```
Admin Portal UI
  → Admin API (`/api/trips`, `/api/content/*`, `/api/academy/*`)
  → Postgres tables + Supabase Storage
  → Public API (`/api/public/*`)
  → Website server fetch (`lib/api.ts`, ISR 60s)
  → Public pages
```

What does **not** exist:

- The website has no `/api/revalidate` route.
- Backend cache invalidation posts to `NEXT_REVALIDATE_URL`, documented as the **Admin** frontend `/api/revalidate` (`backend/.env.example`, `backend/src/services/cacheInvalidationService.js`).
- Admin content changes therefore do **not** push-refresh the marketing website. API-driven pages can update after the 60-second fetch cache (`lib/api.ts`).

## Public website structure discovered

Routes in `app/`:

- `/` homepage
- `/adventures`, `/adventures/[id]`
- `/join/[tripId]` (local source only; live returns 404)
- `/community`, `/academy`, `/garage`, `/sponsors`, `/about`, `/contact`
- `/privacy`, `/terms`
- Redirects: `/privacy-policy`, `/terms-and-conditions`, `/terms-of-service`
- `/sitemap.xml`, `/robots.txt`

Homepage sections in `app/page.tsx`: Hero, Philosophy, Past Adventures, Upcoming Adventures, Community, Experience, Academy teaser, Garage teaser, Sponsors teaser, Final CTA.

Public APIs that exist but the website **does not call**:

- `GET /api/public/site` (`getPublicSite` is defined, never imported by a page)
- `GET /api/public/gallery`
- `GET /api/public/hero-slides`

## Live vs local evidence (read-only)

Observed 20 December 2026.

### Production public API

`GET /public/adventures`, `?scope=upcoming`, and `?scope=past` all returned the **same two published trips**:

- `217ab621-80fd-47df-86bb-369bba19fcd3` — Friday Night Meetup, 2026-12-11, published
- `b7c40e3a-45d2-4fca-a877-dd8f32f6448f` — Sunday Desert Drive, 2026-12-13, published

On 20 December 2026 those dates are already past. Production therefore does **not** currently apply upcoming/past date scopes. Local API `scope=upcoming` returned 0 items and `scope=past` returned those two trips, matching current local `publicContentService.js`.

Other production public reads:

- Sponsors: Success Barbershop; On Road Auto Maintenance Sharjah. Both `placement=home`, logos present. Same names appeared on live and local `/sponsors`.
- Academy: 1 published manual, `Off-Road Essentials`. Present on live and local homepage/academy.
- Gallery: 14 items. Hero slides: 7 items. Neither is rendered by the website.
- Documents: `terms` and `privacy` are `demo-1.0`. Terms still contain `Junior`. Privacy has no `Sharing` section.
- `GET /public/site`: `supportEmail=support@keepers.ae`, `contactEmail=hello@keepersadventures.ae`, Instagram URL hardcoded in `publicContentService.getPublicSiteSettings`.

### Live website

- Homepage still shows both December trips under **YOUR NEXT ADVENTURE AWAITS.**
- Homepage does **not** contain `Past Adventures` or `/join/`.
- `/join/217ab621-80fd-47df-86bb-369bba19fcd3` returned 404.
- `/terms` still shows CMS Junior wording and an empty `Terms & Conditions` heading.
- `/privacy` still lacks Sharing / 5 December 2026 policy text.

### Local website source

- Homepage showed both trips under Past Adventures and **No upcoming adventures yet**. Client filters in `lib/adventures.ts` hid past-dated published trips from Upcoming even though production API returned them for `scope=upcoming`.
- `/adventures/217ab621-…` rendered the trip as archive; Join CTA was absent.
- `/join/217ab621-…` rendered **This adventure is no longer open to join** and kept the trip ID. Deep link was not offered because the trip is not joinable.
- Local `/terms` and `/privacy` used website fallbacks, not CMS `demo-1.0`.

## Section-by-section findings

### 1. Navigation, footer, brand chrome — D Hardcoded

- Files: `components/layout/SiteHeader.tsx`, `components/layout/SiteFooter.tsx`, `lib/site.ts`, `components/brand/BrandLogo.tsx`
- Nav labels, CTA, tagline, emails, Instagram, copyright, legal links, logo files are code constants.
- Admin Settings can change `support_email`, and `/public/site` returns it, but the website never reads that endpoint.
- Changing these requires a website code change and deployment.

### 2. Homepage hero and banners — D Hardcoded

- File: `components/home/Hero.tsx`
- Headline/support/CTAs from `data/site-copy.ts` `homeCopy.hero`
- Image: `/media/heroes/home.jpg`
- Admin Carousel (`frontend/app/(admin)/carousel/page.tsx`, table `hero_slides`, public `GET /public/hero-slides`) manages **mobile app** slides. The website does not consume them.
- `data/media.ts` `HERO_VIDEO_SRC` / `public/media/heroes/hero-reel.mp4` exist and are unused.

### 3. Philosophy / brand introduction — D Hardcoded

- `components/home/Philosophy.tsx`, copy in `data/site-copy.ts`, image `/media/gallery/03-hatta.jpg`
- About page is also hardcoded: `app/about/page.tsx`, `aboutCopy`, `/media/heroes/about.jpg`

### 4. Past Adventures — B Partially admin-controlled (local source)

Admin **can**:

- Create trips in `/trips` (`TripCreateDrawer`, `POST /trips`) including a past date
- Set cover image at create via MediaPicker
- Attach extra trip media by URL on `/trips/[id]`
- Edit title, destination, meeting point, location label, description, instructions, cover URL
- Publish, unpublish to draft, complete, cancel, soft delete, permanent delete

Admin **cannot** currently do in the UI:

- Edit date, time, or capacity after create (`trips/[id]/page.tsx` save payload has no date/time/maxParticipants; `TripQuickDrawer` neither)
- Set difficulty directly (backend derives it from required driving level)
- Delete attached trip media from the UI (`DELETE /trips/:id/media/:mediaId` exists, unused)
- Upload gallery images from the trip detail page except by pasting a URL

Website behaviour in current source:

- `HomeAdventures.tsx` fetches `GET /public/adventures?scope=past`
- Real trips take priority
- If the API succeeds with zero past trips, hardcoded placeholders from `data/past-adventures.ts` appear
- Local read check: the two published December trips appeared as Past Adventures

Live site: Past Adventures section is absent.

Create/edit/publish/unpublish write tests: **unverified**.

### 5. Upcoming Adventures — B Partially admin-controlled (local source)

- Fetch: `GET /public/adventures?scope=upcoming`
- Local website uses actual trip fields: title, date, time, difficulty, location, description, meeting point, category, capacity, availability, cover
- Join CTA: `/join/${trip.id}`
- Production API currently ignores scope, so website date filters are what keep past trips out of Upcoming on local source
- Live homepage still presents the December trips as current adventures and has no Join Adventure CTA

Newly created published upcoming trips appearing automatically: **unverified** (no write test). Existing published records are visible through the public API.

### 6. Adventure listing and detail — B Partially admin-controlled

- `/adventures` uses upcoming + past public APIs, plus hardcoded filters/copy
- `/adventures/[id]` uses `GET /public/adventures/:id`
- Public detail returns published or completed, non-deleted trips; unknown UUID returned 404
- Detail fields from API: cover, date, time, difficulty, title, location, description, route, requirements, instructions, gallery images, meeting point, capacity, category
- If no cover/gallery, detail falls back to hardcoded `/media/trips/liwa.jpg`
- List cards fall back to hashed local images in `lib/adventures.ts` / `data/media.ts`
- Trip videos in `trip_media` are not returned by the public detail API (`media_type = 'image'` only)
- Observed detail gallery count for Friday Night Meetup: 0

### 7. Join Adventure, deep links, store fallbacks — B / live E

Local source:

- `app/join/[tripId]/page.tsx`, `JoinAdventurePanel.tsx`, `lib/app-links.ts`
- Deep link format: `keepers://trips/:tripId`
- iOS store ID `6836265968` — `https://apps.apple.com/app/keepers-adventure/id6836265968` returned HTTP 200
- Play URL `https://play.google.com/store/apps/details?id=com.keepers.adventures` returned HTTP 404
- Copy correctly states deferred restore after fresh install is not available
- Store URLs and scheme are website constants, not Admin-managed

Live site: join route is not deployed.

Mobile auto-open / store redirect on a real device: **unverified** in this audit.

### 8. Community — D Hardcoded

- Homepage `components/home/Community.tsx` and `app/community/page.tsx`
- Local images under `/media/gallery/`
- Admin Community page is moderation only, not a public website CMS
- `GET /public/gallery` is unused

### 9. Keepers Academy — C API-driven for manuals; D for page chrome

- Manual list: `GET /public/academy` from `academy_manuals` where `is_published = TRUE`
- Admin `/academy` can publish/unpublish manuals and lessons and edit quizzes
- Admin cannot create manuals, edit lesson bodies, or replace PDF/cover in the current UI
- Academy headlines, workshop image, and “Lessons & certificates in the Keepers App” are hardcoded
- Observed published manual on site: Off-Road Essentials

Publish/unpublish effect on the website: **unverified**.

### 10. Garage — D Hardcoded

- `app/garage/page.tsx`, `GarageTeaser.tsx`
- Copy and images `/media/vehicles/primary.jpg`, `/media/gallery/logo-on-vehicle.jpg`
- No public garage/vehicle API is consumed

### 11. Sponsors and partners — A Fully admin-controlled for partner records; D for headings

- Admin `/sponsors`: create, edit, logo upload, placement, reorder, activate/deactivate, delete
- API: `GET/POST /content/sponsors`, `POST /content/sponsors/reorder`, `DELETE /content/sponsors/:id`
- Table: `sponsors`
- Website: homepage `getPublicSponsors("home")`, `/sponsors` `getPublicSponsors()`
- Observed: both current sponsor names and logos path rendered on live and local `/sponsors`
- Section titles and empty-state copy remain hardcoded
- Image replace / deactivate write tests: **unverified**

This is the closest current example of independent client control, with the caveat that heading copy and 60s cache still apply.

### 12. Contact — D Hardcoded

- `app/contact/page.tsx`, `ContactForm.tsx`, `lib/site.ts`
- Form opens `mailto:support@keepers.ae`; no backend submission
- Emails match current `/public/site` values, but the website does not fetch them

### 13. Images, videos, galleries — mostly D, with trip/sponsor exceptions

| Media | Website source | Admin control |
|---|---|---|
| Hero, philosophy, community, garage, academy, about | Local `/media/...` and `/brand/...` | None on website |
| Admin gallery / carousel | `gallery_items`, `hero_slides` | Exists for app/CMS, unused by website |
| Trip covers | `trips.cover_image_url` | Yes, with UI gaps after create |
| Trip gallery | `trip_media` images | Attach by URL; no UI delete |
| Sponsor logos | `sponsors.logo_url` | Yes |
| Hero video | File present, unused | None |

### 14. Buttons and CTAs — D Hardcoded destinations, except trip-specific links

- Become a Keeper → `/contact#membership`
- Explore Adventures → `/adventures`
- Join Adventure → `/join/:id` using API trip IDs (local source)
- App store links only on local join page

### 15. SEO titles, descriptions, metadata — D Hardcoded, except adventure detail titles

- Defaults: `lib/site.ts`, `app/layout.tsx`
- Per-page metadata is in page files
- Adventure detail `generateMetadata` uses API title/description
- Sitemap includes static routes plus adventure IDs from public APIs
- No Admin SEO module, no `app_settings` keys for website SEO

### 16. Terms and Privacy — B Partially admin-controlled

Admin Documents can edit title/content/file for existing slugs (`PATCH /content/documents/:slug`). UI cannot create, delete, or unpublish. `GET /content/documents` lists published rows only.

Current source `lib/legal.ts` **ignores** CMS documents whose `version === "demo-1.0"`. Production CMS is still `demo-1.0`, so local pages show `data/legal-copy.ts`. If admin later saves new content **without changing version**, the local website will continue ignoring it.

Live pages still render the demo CMS documents, including the empty-heading bug.

Admin edit of legal copy appearing on the website: **unverified**, and currently blocked on local source while version remains `demo-1.0`.

### 17. Events, announcements, community feed, categories catalog — E for the website

Admin modules exist. There is no public website page or public API consumption for them.

## Adventures special review

### Past Adventures

| Question | Finding |
|---|---|
| Can admins add previous trips? | Yes at create time by setting a past date. Editing the date later is not available in current trip UIs. |
| Multiple images? | Cover plus `trip_media`. Detail page can show image gallery. Observed current trip gallery was empty. |
| Edit descriptions, locations, dates? | Description and location yes. Date/time not editable after create in current UI. |
| Archive or remove? | Complete, unpublish, cancel, soft delete, permanent delete exist on trip detail. Write behaviour unverified. |
| Does the website display actual published historical trips? | Local source: yes, the two published December trips. Live: no Past Adventures section. |

### Upcoming Adventures

| Question | Finding |
|---|---|
| Do Admin trips automatically appear? | Public API returns published trips. Local source lists upcoming ones after date filters. Automatic appearance of a newly created trip was not write-tested. |
| Only published upcoming trips? | Local source filters `status=published` and date ≥ today Asia/Dubai. Production API currently returns the same published set for every scope. |
| Actual trip data? | Yes, titles/dates/locations/covers observed. |
| Join Adventure trip ID? | Local source uses `/join/:id` and the join page displayed the real UUID. Live has no join route. |
| Deep links and store fallbacks? | Implemented in local source. iOS listing 200. Play listing 404. Device open/fallback unverified. |

## What the client can manage today

Working or largely working, subject to unverified writes and 60s cache:

- Sponsor records, logos, links, placement, active state
- Trip records used as adventures, including publish/unpublish/complete, with the edit gaps above
- Academy manual publish/unpublish
- Existing legal document text in Admin, with the website/version caveats above

Requires developer intervention:

- Hero, philosophy, community, experience, garage, about, contact, nav, footer, SEO, CTA labels, local photography, legal page titles/renderer, join/store configuration
- Past Adventures placeholder cards
- Any unused Admin media (gallery/carousel) that the client might assume already drives the website

## Unverified items

- Editing a trip/sponsor/document title and seeing the website change
- Replacing a cover or sponsor logo and seeing the website change
- Publishing a new trip and seeing it appear
- Unpublishing/draft/cancel/delete hiding it
- Academy unpublish hiding a manual
- Instant vs 60s website freshness
- Real-device deep link and store fallback

## Deliverables

- `docs/reports/WEBSITE_SECTION_CONTROL_MATRIX.md`
- `docs/reports/WEBSITE_HARDCODED_CONTENT_REPORT.md`
- `docs/reports/MISSING_ADMIN_CONTROLS.md`
- `docs/reports/RECOMMENDED_IMPLEMENTATION_PLAN.md`
