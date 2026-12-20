# Website Section Control Matrix

**Audit date:** 20 December 2026  
**Scope:** current website source in `keepers-adventure-website`, with live Vercel differences noted in the audit report.  
**Verified column:** `Read-only` means current public output was compared with APIs/pages. `Unverified` means a write test was not performed. `No` means the control does not exist.

| Website Section | Admin Module | Backend API | Database Source | Control Level | Verified | Missing Functionality |
|---|---|---|---|---|---|---|
| Header / primary nav | None | None | Website `lib/site.ts` `NAV_PRIMARY` | D | Read-only | Admin cannot edit nav labels or destinations. |
| Header CTA Become a Keeper | None | None | `lib/site.ts` `CTA` | D | Read-only | CTA label/link hardcoded. |
| Header / footer Instagram | Settings does not expose this to the site | `/public/site` returns a hardcoded Instagram URL; website does not call it | `lib/site.ts` `CONTACTS` | D | Read-only | Website contact/social not admin-managed. |
| Footer tagline, closing, app blurb, copyright | None | None | `SiteFooter.tsx`, `lib/site.ts` | D | Read-only | Requires code change. |
| Footer emails | Settings `support_email` exists | `/public/site` unused by website | Website `CONTACTS`; API reads `app_settings.support_email` | D | Read-only | Site ignores `/public/site`. Hello email and Instagram are hardcoded even in the public API. |
| Footer Privacy / Terms links | None | None | Hardcoded `/privacy`, `/terms` | D | Read-only | Labels/routes hardcoded. |
| Brand logo / favicon | Media upload only | `/content/media/upload` | Local `/brand/*` | D | Read-only | No website brand-asset manager. |
| Homepage hero image | Carousel manages app slides only | `/public/hero-slides` unused | `/media/heroes/home.jpg` | D | Read-only | Website hero not wired to `hero_slides`. |
| Homepage hero heading, support, CTAs | None | None | `data/site-copy.ts` `homeCopy.hero` | D | Read-only | Cannot edit from Admin. |
| Homepage hero video | None | None | `hero-reel.mp4` unused | E | Read-only | Video file exists; Hero renders a still image. |
| Philosophy heading, copy, image | None | None | `Philosophy.tsx`, `site-copy.ts`, `/media/gallery/03-hatta.jpg` | D | Read-only | Hardcoded. |
| Past Adventures section chrome | None | None | `homeCopy.pastAdventures` | D | Read-only | Headlines/empty/error copy hardcoded. |
| Past Adventures trip cards | Trips | `GET /public/adventures?scope=past` | `trips`, optional `trip_media` | B | Read-only: local source showed the two published Dec trips. Live site has no Past section. Writes unverified. | Date/time/capacity not editable after create. Production API currently ignores `scope`. Placeholders used if archive empty. |
| Past Adventures placeholders | None | None | `data/past-adventures.ts` | D | Read-only | Shown only when past API returns zero items. |
| Upcoming Adventures chrome | None | None | `homeCopy.adventures` | D | Read-only | Hardcoded. |
| Upcoming trip cards | Trips | `GET /public/adventures?scope=upcoming` | `trips` | B | Read-only: local source showed empty upcoming on 20 Dec 2026. Live still lists Dec trips as current. Writes unverified. | Same trip-edit gaps. Production scope filter not active. |
| Upcoming Join CTA | Trips provide ID only | Public trip ID | Website `/join/[tripId]` | B | Read-only on local source. Live `/join` 404. | Join page copy/deep link/store URLs hardcoded. |
| Adventures listing filters | None | Query params `q`, `difficulty` | Website `AdventureFilters.tsx` | D | Read-only | Filter labels hardcoded. Difficulty values are a fixed website list. |
| Adventure detail content | Trips | `GET /public/adventures/:id` | `trips`, `trip_media` images | B | Read-only: local and live detail rendered Friday Night Meetup. Gallery empty. | Videos not public. Cover fallback hardcoded. Route/requirements may be unset because create UI omits them. |
| Adventure detail SEO | None, except API title | Same detail API | Trip title/description | B | Read-only | No admin SEO fields. |
| Join page trip lookup | Trips | `GET /public/adventures/:id` | `trips` | C | Read-only: past trip kept ID and blocked join. | Live route missing. |
| Join deep link | None | None | `lib/app-links.ts` `keepers://trips/:tripId` | D | Read-only code path. Device open unverified. | Not admin-managed. |
| App Store fallback | None | None | `IOS_APP_STORE_ID=6836265968` | D | Read-only: store URL HTTP 200 | Not admin-managed. |
| Play Store fallback | None | None | package `com.keepers.adventures` | D | Read-only: Play URL HTTP 404 | Listing missing; URL hardcoded. |
| Community homepage + page | Gallery unused; Community admin is moderation | `/public/gallery` unused | Hardcoded copy and `/media/gallery/*` | D | Read-only | No public community CMS. |
| Experience list | None | None | `homeCopy.experience` | D | Read-only | Hardcoded. |
| Academy page chrome / image | None | None | `homeCopy.academy`, `/media/events/workshop.jpg` | D | Read-only | Hardcoded. |
| Academy manuals list | Academy | `GET /public/academy` | `academy_manuals` | C | Read-only: Off-Road Essentials visible | Cannot author manuals/lessons/PDF in Admin UI. Publish write test unverified. |
| Garage page + teaser | None | None | Hardcoded copy/images | D | Read-only | No public garage feed. |
| Sponsors homepage teaser | Sponsors | `GET /public/sponsors?placement=home` | `sponsors` | A for records; D for headings | Read-only: live/local sponsors page showed both current partners. Writes unverified. | Heading/empty copy hardcoded. Homepage shows max 8 logos, no descriptions. |
| Sponsors page records | Sponsors | `GET /public/sponsors` | `sponsors` | A | Read-only | Same as above. |
| Contact copy, form, membership block | None | None | `app/contact/page.tsx`, `ContactForm.tsx` | D | Read-only | Mailto only; no enquiry inbox. |
| About page | None | None | `aboutCopy`, `/media/heroes/about.jpg` | D | Read-only | Hardcoded. |
| Terms page body | Documents | `GET /public/documents/terms` | `documents` slug `terms` | B | Read-only: live shows CMS `demo-1.0`; local source ignores demo and uses fallback. Writes unverified. | Cannot create/unpublish in UI. Local source ignores `demo-1.0` even after content edits unless version changes. Page title forced in code. |
| Privacy page body | Documents | `GET /public/documents/privacy` | `documents` slug `privacy` | B | Read-only: live CMS lacks Sharing; local source shows 5 Dec 2026 fallback. Writes unverified. | Same as Terms. |
| Legal page titles / renderer | None | None | `lib/legal.ts`, `LegalDocument.tsx` | D | Read-only | Titles forced to Terms & Conditions / Privacy Policy. |
| Final CTA | None | None | `FinalCta.tsx` | D | Read-only | Store links still “when published”. |
| Default SEO / OG image | None | None | `lib/site.ts`, `layout.tsx` | D | Read-only | No SEO admin. |
| Sitemap adventure URLs | Trips | Public adventures APIs | `trips` IDs | C | Read-only code trace | Depends on public trip API. |
| Robots | None | None | `app/robots.ts` | D | Read-only | Hardcoded allow. |
| Admin gallery library | Gallery | `/content/gallery`, `/public/gallery` | `gallery_items` | E on website | Read-only: API has 14 items; website unused | Website does not render gallery CMS. No UI toggle for `isActive`. |
| Admin carousel | Carousel | `/content/hero-slides`, `/public/hero-slides` | `hero_slides` | E on website | Read-only: API has 7 slides; website unused | App carousel does not drive website hero. No reactivate UI. |
| Events | Events | No `/public/events` | `events` | E | No | Not on website. |
| Announcements | Announcements | No public website endpoint | `announcements` | E | No | Not on website. |
| Trip categories catalog | Categories | Admin `/trips/categories` | `trip_categories` | C for trip.category label only | Read-only | Catalog itself is not a website page. |
| Brochure / protocols / safety briefing | Documents | `/public/documents/:slug` | `documents` | E on website | No | Public API exists; website has no pages. |
| Website cache refresh after admin save | Admin revalidate targets Admin app | `NEXT_REVALIDATE_URL` | n/a | E for website | Read-only code trace | Website has no revalidate route. Freshness is 60s ISR. |
